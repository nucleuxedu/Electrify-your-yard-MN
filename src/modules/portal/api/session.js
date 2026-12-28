import { restoreSession, startSession } from "@/shared/api/session";
import { TOKEN_KEY } from "@/modules/portal/constants";
import { isDemoToken } from "@/modules/portal/demo";

export function readToken() {
  return restoreSession(TOKEN_KEY, isDemoToken);
}

export function saveLogin(login) {
  return startSession(TOKEN_KEY, login);
}
