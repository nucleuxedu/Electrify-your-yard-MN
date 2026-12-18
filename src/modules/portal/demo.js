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
  email: "demo@demohardware.example",
  first_name: "Alex",
  last_name: "Reed",
  phone: "6515550100",
  retailer: {
    id: 1,
    name: "Demo Hardware Store",
    address_line1: "100 Demo Avenue",
    address_line2: "",
    city: "Saint Paul",
    state: "MN",
    zip_code: "55101",
    phone: "6515550100",
    hours: "Mon–Sat 8am–6pm",
    website: "https://example.com/demo-hardware",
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
    created_at: new Date().toISOString(),
    customer_name: "Alex Johnson",
    code: "DEMO-ABCD",
    items: [{ description: "Greenworks 60V Mower" }],
    grant_share: "150.00",
    customer_share: "49.99",
    subtotal: "199.99",
    sales_tax: "13.85",
    status: "purchased",
  },
  {
    id: 9002,
    created_at: new Date().toISOString(),
    customer_name: "Sam Rivera",
    code: "DEMO-EFGH",
    items: [{ description: "Ego Power+ Mower" }],
    grant_share: "200.00",
    customer_share: "99.00",
    subtotal: "299.00",
    sales_tax: "20.68",
    status: "approved",
  },
];
