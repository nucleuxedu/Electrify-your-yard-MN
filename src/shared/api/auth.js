import { api } from "@/shared/api/client";

export function login(username, password) {
  return api("auth/login/", {
    method: "POST",
    json: { username, password },
  });
}

export function fetchMe(token) {
  return api("auth/me/", { token });
}

export function forgotPassword(email) {
  return api("auth/forgot-password/", {
    method: "POST",
    json: { email },
  });
}

export function resetPassword({ uid, token, new_password, confirm_password }) {
  return api("auth/reset-password/", {
    method: "POST",
    json: { uid, token, new_password, confirm_password },
  });
}

export function registerAdmin(payload) {
  return api("public/admin-registration/", {
    method: "POST",
    json: payload,
  });
}
