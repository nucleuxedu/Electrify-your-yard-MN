import { api } from "@/shared/api/client";
import { unwrapList, withQuery } from "@/modules/admin/api/query";
import { DEMO_COUPONS, isAdminDemoToken } from "@/modules/admin/demo";
import { PAGE_SIZE } from "@/modules/admin/constants";

let demoCoupons = DEMO_COUPONS.map((row) => ({
  ...row,
  sales: (row.sales || []).map((sale) => ({ ...sale })),
}));

function matchesCouponFilters(row, { status, search }) {
  if (status && status !== "all" && row.status !== status) return false;
  const q = String(search || "").trim().toLowerCase();
  if (!q) return true;
  return [row.code, row.household_name, row.household_email]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

export async function fetchCoupons(token, params = {}) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const filtered = demoCoupons
      .filter((row) => matchesCouponFilters(row, params))
      .sort(
        (a, b) =>
          new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime()
      );
    const page = Number(params.page || 1);
    const start = (page - 1) * PAGE_SIZE;
    return {
      count: filtered.length,
      results: filtered.slice(start, start + PAGE_SIZE).map((row) => ({
        id: row.id,
        code: row.code,
        household: row.household,
        household_name: row.household_name,
        status: row.status,
        status_label: row.status_label,
        issued_at: row.issued_at,
        delivery_method: row.delivery_method,
        delivery_method_label: row.delivery_method_label,
      })),
    };
  }

  const data = await api(
    withQuery("admin/coupons/", {
      status: params.status,
      search: params.search,
      page: params.page,
    }),
    { token }
  );
  return unwrapList(data);
}

export async function fetchCouponDetail(token, id) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const row = demoCoupons.find((item) => String(item.id) === String(id));
    if (!row) {
      const error = new Error("Coupon not found.");
      error.status = 404;
      throw error;
    }
    return {
      ...row,
      sales: (row.sales || []).map((sale) => ({ ...sale })),
    };
  }
  return api(`admin/coupons/${id}/`, { token });
}

export async function deliverCoupon(token, id, payload) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    demoCoupons = demoCoupons.map((row) =>
      String(row.id) === String(id)
        ? {
            ...row,
            delivery_method: payload.delivery_method,
            delivery_location: payload.delivery_location,
            delivered_by_name: "Amina Carter",
            delivered_at: new Date().toISOString(),
          }
        : row
    );
    const row = demoCoupons.find((item) => String(item.id) === String(id));
    return {
      message: "Coupon delivery recorded successfully.",
      coupon_id: row.id,
      code: row.code,
      status: row.status,
      delivery_method: row.delivery_method,
      delivery_location: row.delivery_location,
      delivered_by: "Amina Carter",
      delivered_at: row.delivered_at,
    };
  }
  return api(`admin/coupons/${id}/deliver/`, {
    method: "POST",
    token,
    json: payload,
  });
}

export async function cancelCoupon(token, id, reason) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    demoCoupons = demoCoupons.map((row) =>
      String(row.id) === String(id)
        ? {
            ...row,
            status: "void",
            status_label: "Cancelled",
            void_reason: reason,
            voided_at: new Date().toISOString(),
          }
        : row
    );
    const row = demoCoupons.find((item) => String(item.id) === String(id));
    return {
      message: "Coupon cancelled successfully.",
      coupon_id: row.id,
      code: row.code,
      status: "void",
      void_reason: reason,
      voided_at: row.voided_at,
    };
  }
  return api(`admin/coupons/${id}/cancel/`, {
    method: "POST",
    token,
    json: { reason },
  });
}
