import { api } from "@/shared/api/client";
import { unwrapList, withQuery } from "@/modules/admin/api/query";
import { DEMO_RETAILER_SALES, isAdminDemoToken } from "@/modules/admin/demo";

function moneySum(sales, key) {
  return sales
    .reduce((sum, sale) => sum + Number(sale[key] || 0), 0)
    .toFixed(2);
}

function cloneRetailer(row) {
  return {
    ...row,
    sales: (row.sales || []).map((sale) => ({
      ...sale,
      household: sale.household ? { ...sale.household } : null,
      items: (sale.items || []).map((item) => ({ ...item })),
    })),
  };
}

function matchesSale(sale, { status, coupon_code, household }) {
  if (status && status !== "all" && sale.status !== status) return false;
  const code = String(coupon_code || "").trim().toLowerCase();
  if (code && !String(sale.coupon_code || "").toLowerCase().includes(code)) {
    return false;
  }
  const q = String(household || "").trim().toLowerCase();
  if (!q) return true;
  const person = sale.household || {};
  return [person.full_name, person.email, person.phone, person.one_line_address]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

function hasSaleFilters(params) {
  return Boolean(
    (params.status && params.status !== "all") ||
      String(params.coupon_code || "").trim() ||
      String(params.household || "").trim()
  );
}

function summarize(row, sales) {
  return {
    ...row,
    sales,
    total_sales: sales.length,
    purchased_sales: sales.filter((sale) => sale.status === "purchased").length,
    approved_sales: sales.filter((sale) => sale.status === "approved").length,
    void_sales: sales.filter((sale) => sale.status === "void").length,
    total_grant_share: moneySum(
      sales.filter((sale) => sale.status !== "void"),
      "grant_share"
    ),
    total_customer_share: moneySum(
      sales.filter((sale) => sale.status !== "void"),
      "customer_share"
    ),
  };
}

export async function fetchRetailerSales(token, params = {}) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const retailerId = String(params.retailer_id || "").trim();
    const saleFilters = hasSaleFilters(params);
    const results = DEMO_RETAILER_SALES.map(cloneRetailer)
      .filter((row) => !retailerId || String(row.id) === retailerId)
      .map((row) => {
        const sales = (row.sales || []).filter((sale) =>
          matchesSale(sale, params)
        );
        return saleFilters ? summarize(row, sales) : { ...row, sales };
      })
      .filter((row) => !saleFilters || row.sales.length > 0);

    return { count: results.length, results, paginated: false };
  }

  const data = await api(
    withQuery("admin/retailers/sales/", {
      status: params.status,
      retailer_id: params.retailer_id,
      coupon_code: params.coupon_code,
      household: params.household,
    }),
    { token }
  );
  return unwrapList(data);
}
