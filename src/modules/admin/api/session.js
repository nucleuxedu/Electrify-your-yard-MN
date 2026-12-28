import { restoreSession, startSession } from "@/shared/api/session";
import { ADMIN_TOKEN_KEY } from "@/modules/admin/constants";
import { isAdminDemoToken } from "@/modules/admin/demo";

export function readAdminToken() {
  return restoreSession(ADMIN_TOKEN_KEY, isAdminDemoToken);
}

export function saveAdminLogin(login) {
  return startSession(ADMIN_TOKEN_KEY, login);
}
