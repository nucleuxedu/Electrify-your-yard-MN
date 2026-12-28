export const SUPPORT_PHONE = "651-468-8024";
export const TOKEN_KEY = "eyy-portal-token";

// Must match the categories the server knows.
export const CATEGORIES = [
  ["mower", "Lawn mower"],
  ["snow_blower", "Snow blower"],
  ["snow_shovel", "Snow shovel"],
  ["string_trimmer", "String trimmer"],
  ["leaf_blower", "Leaf blower"],
  ["hedge_trimmer", "Hedge trimmer"],
  ["chainsaw", "Chainsaw"],
  ["edger", "Edger"],
  ["battery_charger", "Battery or charger"],
  ["combo_kit", "Combo kit"],
];

// Value of the "Other brand" and "Other model" options.
export const OTHER = "other";

// True when the equipment is typed in instead of picked from the list.
export function isOtherEquipment(item) {
  return item.brand === OTHER || item.model === OTHER;
}

export function newItem() {
  return {
    key: crypto.randomUUID(),
    brand: "",
    model: "",
    category: "",
    other_brand: "",
    other_model: "",
    model_number: "",
    serial_number: "",
    price: "",
  };
}
