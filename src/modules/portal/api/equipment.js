import { api } from "@/shared/api/client";

const BRANDS_KEY = "eyy-portal-brands";
const modelsKey = (brandId) => `eyy-portal-models-${brandId}`;

function readJson(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeJson(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Session storage may be unavailable.
  }
}

export function clearEquipmentCache() {
  try {
    const keys = [];
    for (let i = 0; i < sessionStorage.length; i += 1) {
      const key = sessionStorage.key(i);
      if (
        key === BRANDS_KEY ||
        (key && key.startsWith("eyy-portal-models-"))
      ) {
        keys.push(key);
      }
    }
    keys.forEach((key) => sessionStorage.removeItem(key));
  } catch {
    // Session storage may be unavailable.
  }
}

export async function fetchBrands({ force = false } = {}) {
  if (!force) {
    const cached = readJson(BRANDS_KEY);
    if (Array.isArray(cached)) return cached;
  }
  const brands = await api("public/brands/");
  writeJson(BRANDS_KEY, brands);
  return brands;
}

export async function fetchModelsForBrand(brandId, { force = false } = {}) {
  const id = String(brandId || "");
  if (!id) return [];

  const key = modelsKey(id);
  if (!force) {
    const cached = readJson(key);
    if (Array.isArray(cached)) return cached;
  }

  const models = await api(`public/models/?brand=${encodeURIComponent(id)}`);
  writeJson(key, models);
  return models;
}
