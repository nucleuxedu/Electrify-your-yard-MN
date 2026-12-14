export const SUPPORT_PHONE = "651-468-8024";
export const TOKEN_KEY = "eyy-portal-token";

// Must match the categories the server knows.
export const CATEGORIES = [
  ["mower", "Lawn mower"],
  ["snow_blower", "Snow blower"],
  ["string_trimmer", "String trimmer"],
  ["leaf_blower", "Leaf blower"],
  ["hedge_trimmer", "Hedge trimmer"],
  ["chainsaw", "Chainsaw"],
  ["edger", "Edger"],
  ["battery_charger", "Battery or charger"],
  ["combo_kit", "Combo kit"],
];

export function newItem() {
  return {
    key: crypto.randomUUID(),
    brand: "",
    model: "",
    category: "",
    other_brand: "",
    other_model: "",
    serial_number: "",
    price: "",
  };
}
