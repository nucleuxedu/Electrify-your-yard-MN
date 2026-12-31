export const ADMIN_TOKEN_KEY = "eyy-admin-token";
export const ADMIN_SUPPORT_PHONE = "651-468-8024";

export const PAGE_SIZE = 6;

export const STATUS_OPTIONS = [
  ["all", "All statuses"],
  ["submitted", "Submitted"],
  ["needs_review", "Needs review"],
  ["eligible", "Eligible"],
  ["verified", "Verified"],
  ["approved", "Approved"],
  ["rejected", "Rejected"],
  ["not_eligible", "Not eligible"],
  ["duplicate", "Duplicate address"],
];

export const DUPLICATE_ADDRESS_LABEL = "Duplicate address";
export const UNIQUE_ADDRESS = "Unique address";

// A registration is a duplicate when the server says the address is not unique.
export function isDuplicateAddress(row) {
  if (!row) return false;
  if (row.has_duplicate_address) return true;
  return Boolean(row.duplicate_status) && row.duplicate_status !== UNIQUE_ADDRESS;
}

export function registrationStatusLabel(row) {
  if (isDuplicateAddress(row)) return DUPLICATE_ADDRESS_LABEL;
  return row?.status_label;
}

export const STATUS_LABELS = {
  submitted: "Submitted",
  needs_review: "Needs review",
  eligible: "Eligible",
  verified: "Verified",
  approved: "Approved",
  rejected: "Rejected",
  not_eligible: "Not eligible",
  pending: "Pending",
};

export const COUPON_STATUS_OPTIONS = [
  ["all", "All statuses"],
  ["active", "Active"],
  ["used_up", "All items used"],
  ["void", "Cancelled"],
];

export const COUPON_STATUS_LABELS = {
  active: "Active",
  used_up: "All items used",
  void: "Cancelled",
};

export const SALE_STATUS_OPTIONS = [
  ["all", "All sales"],
  ["purchased", "Purchased"],
  ["approved", "Approved"],
  ["void", "Cancelled"],
];

export const SALE_STATUS_LABELS = {
  purchased: "Purchased",
  approved: "Approved",
  void: "Cancelled",
};

export const DELIVERY_OPTIONS = [
  ["post", "Posted to the registered address"],
  ["office", "Picked up at the office"],
  ["door", "Delivered to the door"],
  ["event", "Handed over at a faith partner or tabling event"],
];

export const IDENTITY_METHODS = [
  ["government_id", "Government ID"],
];
