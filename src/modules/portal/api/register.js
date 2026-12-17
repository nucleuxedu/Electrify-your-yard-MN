import { api } from "@/shared/api/client";


export async function registerRetailer(payload) {
  let lastError;

    try {
      return await api("retailer/signup/", { method: "POST", json: payload });
    } catch (err) {
      lastError = err;
      if (err.status !== 404) throw err;
    }
  
  
}
