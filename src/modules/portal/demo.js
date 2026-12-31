export const DEMO_USERNAME = "demo";
export const DEMO_PASSWORD = "demo123";
export const DEMO_TOKEN = "demo-token";

export function isDemoToken(token) {
  return token === DEMO_TOKEN;
}

export function isDemoLogin(username, password) {
  return username === DEMO_USERNAME && password === DEMO_PASSWORD;
}

export const DEMO_ME = {
  username: DEMO_USERNAME,
  is_staff: false,
  retailer: {
    id: 1,
    name: "Demo Hardware Store",
    address_line1: "100 Demo Avenue",
    city: "Saint Paul",
    state: "MN",
    zip_code: "55101",
    phone: "6515550100",
    hours: "Monday-Friday 9 AM to 6 PM",
    website: "https://example.com",
  },
};

export const DEMO_BRANDS = [
  { id: 1, name: "Greenworks" },
  { id: 2, name: "Ego" },
];

export const DEMO_MODELS = [
  {
    id: 101,
    brand_id: 1,
    name: "60V Cordless Lawn Mower",
    model_number: "MO60L01",
  },
  {
    id: 102,
    brand_id: 1,
    name: "40V Cordless Leaf Blower",
    model_number: "BL40L2510",
  },
  {
    id: 103,
    brand_id: 1,
    name: "80V Cordless Snow Blower",
    model_number: "SN80L210",
  },
  {
    id: 201,
    brand_id: 2,
    name: "Power+ Cordless Lawn Mower",
    model_number: "LM2102SP",
  },
  {
    id: 202,
    brand_id: 2,
    name: "Power+ Leaf Blower",
    model_number: "LB5302",
  },
  {
    id: 203,
    brand_id: 2,
    name: "Power+ Snow Blower",
    model_number: "SNT2405",
  },
];

export const DEMO_COUPON = {
  code: "DEMO-ABCD",
  first_name: "Alex",
  last_name: "Johnson",
  address_line1: "123 Lake Street",
  address_line2: "",
  city: "Minneapolis",
  state: "MN",
  zip_code: "55401",
  items_remaining: 2,
  identity_preverified: false,
};

export const DEMO_SALES = [
  {
    id: 9001,
    created_at: "2026-12-18T01:45:44.049184-06:00",
    purchased_at: "2026-12-18T03:51:42.594511-06:00",
    customer_name: "Alex Johnson",
    code: "DEMO-ABCD",
    items: [
      {
        id: 1,
        category: "mower",
        category_label: "Lawn mower",
        description: "Greenworks 60V Cordless Lawn Mower",
        serial_number: "GW-DEMO-001",
        price: "199.99",
        items_counted: 1,
      },
    ],
    grant_share: "150.00",
    customer_share: "63.84",
    subtotal: "199.99",
    sales_tax: "13.85",
    grant_percent_applied: "75.00",
    has_invoice: true,
    invoice_url: "/api/retailer/sales/9001/invoice/",
    status: "purchased",
  },
  {
    id: 9002,
    created_at: "2026-12-17T10:12:00.000000-06:00",
    purchased_at: null,
    customer_name: "Sam Rivera",
    code: "DEMO-EFGH",
    items: [
      {
        id: 2,
        category: "mower",
        category_label: "Lawn mower",
        description: "Ego Power+ Mower",
        serial_number: "EGO-DEMO-002",
        price: "299.00",
        items_counted: 1,
      },
    ],
    grant_share: "200.00",
    customer_share: "119.68",
    subtotal: "299.00",
    sales_tax: "20.68",
    grant_percent_applied: "75.00",
    has_invoice: false,
    invoice_url: null,
    status: "approved",
  },
];

export function getDemoSaleDetail(id) {
  const sale = DEMO_SALES.find((row) => String(row.id) === String(id));
  if (!sale) {
    const error = new Error("Sale not found.");
    error.status = 404;
    throw error;
  }
  return { ...sale, items: sale.items.map((item) => ({ ...item })) };
}

// Kept in memory only, so a page reload brings the demo items back.
export function deleteDemoSaleItem(saleId, itemId) {
  const index = DEMO_SALES.findIndex((row) => String(row.id) === String(saleId));
  const sale = getDemoSaleDetail(saleId);
  const items = sale.items.filter((item) => item.id !== itemId);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price), 0);
  const tax = items.length ? Number(sale.sales_tax) : 0;
  const grant = (subtotal * Number(sale.grant_percent_applied)) / 100;
  DEMO_SALES[index] = {
    ...sale,
    items,
    subtotal: subtotal.toFixed(2),
    sales_tax: tax.toFixed(2),
    grant_share: grant.toFixed(2),
    customer_share: (subtotal - grant + tax).toFixed(2),
  };
  return { message: "Item deleted." };
}

export function updateDemoSaleItem(saleId, patch) {
  const index = DEMO_SALES.findIndex((row) => String(row.id) === String(saleId));
  const sale = getDemoSaleDetail(saleId);
  const items = sale.items.map((item) => {
    if (item.id !== patch.id) return item;
    return {
      ...item,
      price: patch.price,
      serial_number: patch.serial_number,
      category: patch.category || item.category,
      category_label: patch.category_label || item.category_label,
      description: patch.description || item.description,
    };
  });
  const subtotal = items.reduce((sum, item) => sum + Number(item.price), 0);
  const grant = (subtotal * Number(sale.grant_percent_applied)) / 100;
  DEMO_SALES[index] = {
    ...sale,
    items,
    subtotal: subtotal.toFixed(2),
    grant_share: grant.toFixed(2),
    customer_share: (subtotal - grant + Number(sale.sales_tax)).toFixed(2),
  };
  return { message: "Item updated." };
}
