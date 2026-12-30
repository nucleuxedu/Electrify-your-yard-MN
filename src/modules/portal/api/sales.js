import { api } from "@/shared/api/client";
import {
  deleteDemoSaleItem,
  getDemoSaleDetail,
  isDemoToken,
} from "@/modules/portal/demo";

export async function fetchSaleDetail(id, token) {
  if (isDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return getDemoSaleDetail(id);
  }
  return api(`retailer/sales/detail/${id}/`, { token });
}

export async function deleteSaleItem(saleId, itemId, token) {
  if (isDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return deleteDemoSaleItem(saleId, itemId);
  }
  return api(`retailer/sales/${saleId}/items/${itemId}/`, {
    method: "DELETE",
    token,
  });
}
