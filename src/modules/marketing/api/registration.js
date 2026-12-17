import { api } from "@/shared/api/client";

export async function submitRegistration(payload) {
  return api("public/registrations/", { method: "POST", json: payload });
}
