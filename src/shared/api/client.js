// Helper for every call to the Django API.

import {
  clearSession,
  expireSession,
  readSession,
  writeSession,
} from "@/shared/api/session";

const BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(
  /\/$/,
  ""
);

export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message);
    this.status = status;
    this.fields = fields || {};
  }
}

function firstFieldMessage(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "";
  for (const [key, value] of Object.entries(body)) {
    if (key === "detail" || key === "non_field_errors") continue;
    if (typeof value === "string" && value.trim()) return value;
    if (Array.isArray(value) && value.length) return String(value[0]);
  }
  return "";
}

function readError(status, body) {
  if (status === 429) return "Too many attempts. Please wait a while and try again.";
  if (body && typeof body.detail === "string") return body.detail;
  if (body && Array.isArray(body.non_field_errors)) return body.non_field_errors.join(" ");
  if (status >= 500) return "Something went wrong on our side. Please try again.";
  const fieldMessage = firstFieldMessage(body);
  if (fieldMessage) return fieldMessage;
  return "Please check the highlighted fields.";
}

async function send(url, { method = "GET", json, form, keepalive } = {}, session) {
  const headers = {};
  if (session) headers.Authorization = `${session.scheme} ${session.access}`;
  let body;
  if (json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(json);
  } else if (form) {
    body = form;
  }
  try {
    return await fetch(url, { method, headers, body, keepalive });
  } catch {
    throw new ApiError(
      "Could not reach the server. Check your connection and try again.",
      0
    );
  }
}

async function readReply(response) {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok) {
    const fields = data && typeof data === "object" && !Array.isArray(data) ? data : {};
    throw new ApiError(readError(response.status, data), response.status, fields);
  }
  return data;
}

function sessionEnded() {
  return new ApiError("Your session has ended. Please sign in again.", 401);
}

async function requestNewAccess(session) {
  const reply = await readReply(
    await send(`${BASE}/api/auth/token/refresh/`, {
      method: "POST",
      json: { refresh: session.refresh },
    })
  );
  if (!reply?.access) throw sessionEnded();
  return {
    ...session,
    access: reply.access,
    // The server may replace the refresh token as well.
    refresh: reply.refresh || session.refresh,
  };
}

// Requests that fail together share one refresh call.
const refreshing = {};

function refreshSession(key, session) {
  if (!refreshing[key]) {
    refreshing[key] = requestNewAccess(session)
      .then((next) => {
        // Skip saving if the user signed out while this was running.
        if (readSession(key)?.refresh === session.refresh) writeSession(key, next);
        return next;
      })
      .finally(() => {
        delete refreshing[key];
      });
  }
  return refreshing[key];
}

// Sends a signed-in request. An expired access token is renewed once and the
// request is repeated; if that is not possible the user is signed out.
async function sendSignedIn(url, options, key) {
  const session = readSession(key);
  if (!session) {
    expireSession(key);
    throw sessionEnded();
  }

  const response = await send(url, options, session);
  if (response.status !== 401) return response;

  const current = readSession(key);
  if (!current) throw sessionEnded();

  let next = current;
  if (current.access === session.access) {
    if (!current.refresh) {
      expireSession(key);
      throw sessionEnded();
    }
    try {
      next = await refreshSession(key, current);
    } catch (err) {
      // Only a rejected refresh token ends the session. A network or server
      // problem does not.
      if ([400, 401, 403].includes(err.status)) {
        if (readSession(key)?.refresh === current.refresh) expireSession(key);
        throw sessionEnded();
      }
      throw err;
    }
    if (!readSession(key)) throw sessionEnded();
  }

  const retried = await send(url, options, next);
  if (retried.status === 401) {
    if (readSession(key)?.access === next.access) expireSession(key);
    throw sessionEnded();
  }
  return retried;
}

// `token` is the session key from the portal or admin context.
export async function api(path, { token, ...options } = {}) {
  const url = `${BASE}/api/${path}`;
  return readReply(
    token ? await sendSignedIn(url, options, token) : await send(url, options)
  );
}

// Downloads a protected file. `path` starts with /api/.
export async function apiFile(path, { token }) {
  const response = await sendSignedIn(`${BASE}${path}`, {}, token);
  if (!response.ok) await readReply(response);
  return response.blob();
}

// Tells the server to cancel the refresh token.
export async function revokeSession(session) {
  if (!session?.refresh) return;
  const logout = (current) =>
    send(
      `${BASE}/api/auth/logout/`,
      { method: "POST", json: { refresh: current.refresh }, keepalive: true },
      current
    );
  const response = await logout(session);
  // Logout needs a valid access token, so renew an expired one first.
  if (response.status === 401) await logout(await requestNewAccess(session));
}

// Signs out on this device at once, then on the server in the background.
export async function endSession(key) {
  const session = readSession(key);
  const pending = refreshing[key];
  clearSession(key);
  try {
    const latest = pending ? await pending.catch(() => session) : session;
    await revokeSession(latest);
  } catch {
    // The user is already signed out here. The refresh token expires by itself.
  }
}
