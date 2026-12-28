// Stores the login tokens for one area of the site (retailer portal or admin).
//
// Components never hold the tokens themselves. They pass the storage key to
// api(), which looks up the current access token. That way a refreshed access
// token does not change any React state or reload the page data.

const memory = {};
const expiredListeners = {};

function readRaw(key) {
  try {
    return sessionStorage.getItem(key) || memory[key] || "";
  } catch {
    return memory[key] || "";
  }
}

function writeRaw(key, value) {
  if (value) memory[key] = value;
  else delete memory[key];
  try {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
  } catch {
    // Storage is unavailable. The login lasts until the page closes.
  }
}

// Returns { access, refresh, scheme } or null.
export function readSession(key) {
  const raw = readRaw(key);
  if (!raw) return null;
  if (!raw.startsWith("{")) {
    // A plain token saved before the API moved to access/refresh tokens.
    return { access: raw, refresh: "", scheme: "Token" };
  }
  try {
    const session = JSON.parse(raw);
    return session?.access ? session : null;
  } catch {
    return null;
  }
}

export function writeSession(key, session) {
  writeRaw(key, JSON.stringify(session));
}

export function clearSession(key) {
  writeRaw(key, "");
}

// Accepts the login reply: { access, refresh } or the older { token }.
export function sessionFromReply(reply) {
  if (reply?.access) {
    return {
      access: reply.access,
      refresh: reply.refresh || "",
      scheme: "Bearer",
    };
  }
  if (reply?.token) {
    return { access: reply.token, refresh: "", scheme: "Token" };
  }
  return null;
}

// Saves a login and returns the value to keep in context as `token`.
// Demo logins are plain strings and are kept as they are.
export function startSession(key, login) {
  if (typeof login === "string") {
    writeRaw(key, login);
    return login;
  }
  const session = sessionFromReply(login);
  if (!session) {
    throw new Error("The server sent an unexpected login reply. Please try again.");
  }
  writeSession(key, session);
  return key;
}

// Restores the context `token` after a page load.
export function restoreSession(key, isDemo) {
  const raw = readRaw(key);
  if (raw && isDemo(raw)) return raw;
  return readSession(key) ? key : "";
}

export function onSessionExpired(key, listener) {
  expiredListeners[key] = listener;
  return () => {
    if (expiredListeners[key] === listener) delete expiredListeners[key];
  };
}

export function expireSession(key) {
  clearSession(key);
  expiredListeners[key]?.();
}
