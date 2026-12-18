import { api } from "@/shared/api/client";
import { getDemoSaleDetail, isDemoToken } from "@/modules/portal/demo";

export async function fetchSaleDetail(id, token) {
  if (isDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return getDemoSaleDetail(id);
  }
  return api(`retailer/sales/detail/${id}/`, { token });
}
