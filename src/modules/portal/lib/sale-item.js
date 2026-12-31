import { isOtherEquipment, OTHER } from "@/modules/portal/constants";

export function brandName(item, brands) {
  if (item.brand === OTHER) return item.other_brand.trim();
  return brands.find((b) => String(b.id) === String(item.brand))?.name || "";
}

// Fields the sale API expects for one item. `id` is set when an existing
// item is being updated.
export function saleItemPayload(item, brands) {
  const line = { price: item.price, serial_number: item.serial_number };
  if (item.id != null) line.id = item.id;
  if (!isOtherEquipment(item)) {
    return { ...line, equipment_model: Number(item.model) };
  }
  const modelNumber = item.model_number.trim();
  return {
    ...line,
    category: item.category,
    // A listed brand with an unlisted model is sent by name.
    other_brand: brandName(item, brands),
    other_model: item.other_model.trim(),
    ...(modelNumber && { model_number: modelNumber }),
  };
}
