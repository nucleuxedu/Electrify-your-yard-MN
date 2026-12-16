import { api } from "@/shared/api/client";

const REGISTER_PATHS = [
  "auth/register/",
  "retailers/register/",
  "retailer/register/",
];

export async function registerRetailer(payload) {
  let lastError;
  for (const path of REGISTER_PATHS) {
    try {
      return await api(path, { method: "POST", json: payload });
    } catch (err) {
      lastError = err;
      if (err.status !== 404) throw err;
    }
  }
  throw lastError;
}
