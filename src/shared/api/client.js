// Helper for every call to the Django API.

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

export async function api(path, { method = "GET", token, json, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Token ${token}`;
  let body;
  if (json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(json);
  } else if (form) {
    body = form;
  }
  let response;
  try {
    response = await fetch(`${BASE}/api/${path}`, { method, headers, body });
  } catch {
    throw new ApiError(
      "Could not reach the server. Check your connection and try again.",
      0
    );
  }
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
