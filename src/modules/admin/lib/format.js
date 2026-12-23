import { LANGUAGES } from "@/modules/marketing/data/constants";

const languageMap = Object.fromEntries(LANGUAGES);

const equipmentLabels = {
  mower: "Lawn mower",
  snow_blower: "Snowblower",
  string_trimmer: "String trimmer",
  hedge_trimmer: "Hedge trimmer",
  leaf_blower: "Leaf blower",
  other: "Other",
};

export function fullName(row) {
  if (row?.full_name) return row.full_name;
  return `${row?.first_name || ""} ${row?.last_name || ""}`.trim();
}

export function formatAddress(row) {
  if (row?.one_line_address) return row.one_line_address;
  const line2 = row?.address_line2 ? `, ${row.address_line2}` : "";
  return `${row?.address_line1 || ""}${line2}, ${row?.city || ""}, ${row?.state || ""} ${row?.zip_code || ""}`.trim();
}

export function formatPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return value || "—";
}

export function formatLanguage(code) {
  return languageMap[code] || code || "—";
}

export function formatEquipment(list) {
  if (!Array.isArray(list) || list.length === 0) return "—";
  return list.map((item) => equipmentLabels[item] || item).join(", ");
}

export function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function equipmentLabel(category) {
  return equipmentLabels[category] || category || "—";
}

export function formatDateInput(value) {
  if (!value) return "";
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
