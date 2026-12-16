export const PHONE = "651-468-8024";
export const EMAIL = "info@frbca.net";
export const PORTAL_PATH = "/portal/signin";
export const PORTAL_REGISTER_PATH = "/portal/register";

export const LANGUAGES = [
  ["en", "English"],
  ["hmn", "Hmong"],
  ["kar", "Karen"],
  ["zh", "Mandarin"],
  ["vi", "Vietnamese"],
  ["es", "Spanish"],
  ["om", "Oromo"],
  ["so", "Somali"],
];

export const STEPS = [
  [
    "Register",
    "Sign up here, on a paper form from a partner church or organization, or by phone. Have your ID and a proof of address ready.",
  ],
  [
    "We check your address",
    "We confirm that your home is in a qualifying area. No income documents are needed.",
  ],
  [
    "Get your coupon code",
    "If you are approved, your coupon code comes by mail, or you can collect it from our office or a partner event.",
  ],
  [
    "Buy in store",
    "Bring your code and ID to a participating store. Choose your equipment, pay your share, and take it home the same day.",
  ],
];

export const DEFAULT_PROGRAM = {
  grant_percent: "75",
  max_items_per_address: 2,
};

export const SITE_RETAILERS = [
  {
    id: 1,
    name: "Frogtown Hardware",
    address_line1: "550 University Ave W",
    city: "Saint Paul",
    state: "MN",
    zip_code: "55103",
    hours: "Mon–Sat 8am–6pm",
    phone: "651-555-0142",
    website: "https://example.com/frogtown-hardware",
  },
  {
    id: 2,
    name: "Rondo Outdoor Supply",
    address_line1: "870 Dale St N",
    city: "Saint Paul",
    state: "MN",
    zip_code: "55103",
    hours: "Mon–Fri 9am–7pm, Sat 9am–5pm",
    phone: "651-555-0198",
    website: "https://example.com/rondo-outdoor",
  },
  {
    id: 3,
    name: "Midway Power Equipment",
    address_line1: "1450 University Ave W",
    city: "Saint Paul",
    state: "MN",
    zip_code: "55104",
    hours: "Tue–Sat 8am–5pm",
    phone: "651-555-0167",
    website: "",
  },
  {
    id: 4,
    name: "Northside Yard & Garden",
    address_line1: "2201 Lyndale Ave N",
    city: "Minneapolis",
    state: "MN",
    zip_code: "55411",
    hours: "Mon–Sat 8am–6pm",
    phone: "612-555-0133",
    website: "https://example.com/northside-yard",
  },
];
