import { api } from "@/shared/api/client";
import {
  deleteDemoSaleItem,
  getDemoSaleDetail,
  isDemoToken,
  updateDemoSaleItem,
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

// `item` must include the item id. See saleItemPayload().
export async function updateSaleItem(saleId, item, token, demoLabels) {
  if (isDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return updateDemoSaleItem(saleId, { ...item, ...demoLabels });
  }
  return api(`retailer/sales/update/${saleId}/`, {
    method: "PATCH",
    token,
    json: { items: [item] },
  });
}
