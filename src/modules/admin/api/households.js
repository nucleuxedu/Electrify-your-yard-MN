import { api } from "@/shared/api/client";
import { unwrapList, withQuery } from "@/modules/admin/api/query";
import {
  DEMO_REGISTRATIONS,
  isAdminDemoToken,
} from "@/modules/admin/demo";
import { isDuplicateAddress, PAGE_SIZE } from "@/modules/admin/constants";
import { formatAddress, fullName } from "@/modules/admin/lib/format";

const STATUS_LABELS = {
  submitted: "Submitted",
  needs_review: "Address not found, needs staff review",
  eligible: "In a qualifying tract, waiting for verification",
  verified: "Verified",
  approved: "Approved",
  rejected: "Rejected",
  not_eligible: "Outside the qualifying tracts",
  pending: "Address not found, needs staff review",
};

function mapDemoStatus(row) {
  if (row.id === 1002) return "eligible";
  if (row.id === 1004) return "not_eligible";
  if (row.status === "pending") return "needs_review";
  return row.status;
}

function mapDemoHousehold(row) {
  const status = mapDemoStatus(row);
  return {
    ...row,
    full_name: fullName(row),
    one_line_address: formatAddress(row),
    created_at: row.created_at || row.submitted_at,
    status,
    status_label: STATUS_LABELS[status] || status,
    source: row.source || "web",
    source_label: row.source_label || "Website",
    proof_of_address_url: row.proof_of_address_url || row.proof_of_address || null,
    home_type_label: row.home_type === "rent" ? "Rent my home" : "Own my home",
    contact_method_label:
      row.contact_method === "phone"
        ? "Phone call"
        : row.contact_method === "text"
          ? "Text"
          : row.contact_method || "",
    address_verified: Boolean(row.address_verified),
    identity_verified: Boolean(row.identity_verified),
    notes: row.notes || row.review_note || "",
  };
}

function demoHouseholds() {
  return DEMO_REGISTRATIONS.map(mapDemoHousehold);
}

function matchesDemoFilters(row, { status, search, from_date, to_date }) {
  if (status === "duplicate") {
    if (!isDuplicateAddress(row)) return false;
  } else if (status && status !== "all" && row.status !== status) {
    return false;
  }
  const q = String(search || "").trim().toLowerCase();
  if (q) {
    const haystack = [
      fullName(row),
      row.email,
      row.phone,
      formatAddress(row),
      row.duplicate_status,
      isDuplicateAddress(row) ? "duplicate address" : "unique address",
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  const created = new Date(row.created_at);
  if (from_date) {
    const from = new Date(`${from_date}T00:00:00`);
    if (created < from) return false;
  }
  if (to_date) {
    const to = new Date(`${to_date}T23:59:59`);
    if (created > to) return false;
  }
  return true;
}

export async function fetchDashboardSummary(token) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const rows = demoHouseholds();
    return {
      needs_review: rows.filter((row) => row.status === "needs_review").length,
      eligible: rows.filter((row) => row.status === "eligible").length,
      not_eligible: rows.filter((row) => row.status === "not_eligible").length,
    };
  }
  return api("admin/dashboard/summary/", { token });
}

export async function fetchHouseholds(token, params = {}) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const filtered = demoHouseholds()
      .filter((row) => matchesDemoFilters(row, params))
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    const page = Number(params.page || 1);
    const start = (page - 1) * PAGE_SIZE;
    return {
      count: filtered.length,
      next: null,
      previous: null,
      results: filtered.slice(start, start + PAGE_SIZE),
    };
  }

  const duplicateOnly = params.status === "duplicate";
  const data = await api(
    withQuery("admin/households/", {
      status: duplicateOnly ? undefined : params.status,
      // The households search matches duplicate_status text.
      search: duplicateOnly ? "duplicate address" : params.search,
      from_date: params.from_date,
      to_date: params.to_date,
      page: params.page,
    }),
    { token }
  );
  return unwrapList(data);
}

export async function fetchHouseholdDetail(token, id) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const row = demoHouseholds().find((item) => String(item.id) === String(id));
    if (!row) {
      const error = new Error("Registration not found.");
      error.status = 404;
      throw error;
    }
    return row;
  }
  return api(`admin/households/${id}/`, { token });
}

export async function verifyHousehold(token, id, identityMethod) {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      message: "Household verified successfully.",
      household_id: id,
      status: "verified",
      address_verified: true,
      identity_verified: true,
      identity_method: identityMethod,
      verified_at: new Date().toISOString(),
    };
  }
  return api(`admin/households/${id}/verify/`, {
    method: "POST",
    token,
    json: { identity_method: identityMethod },
  });
}

export async function approveHousehold(token, id, notes = "") {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "Household approved successfully.", status: "approved" };
  }
  return api(`admin/households/${id}/approve/`, {
    method: "POST",
    token,
    json: notes ? { notes } : {},
  });
}

export async function rejectHousehold(token, id, notes = "") {
  if (isAdminDemoToken(token)) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "Household rejected successfully.", status: "rejected" };
  }
  return api(`admin/households/${id}/reject/`, {
    method: "POST",
    token,
    json: notes ? { notes, reason: notes } : {},
  });
}
