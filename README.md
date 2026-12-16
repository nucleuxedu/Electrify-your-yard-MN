# Electrify Your Yard MN

Next.js site for the Minnesota Electric Landscaping Grant, plus the retailer portal.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set the Django API base URL in `.env`:

```
NEXT_PUBLIC_API_URL=https://api.frbca.net
```

## Project layout

```
src/
  pages/                 Next.js routes
    index.js             Public grant site
    portal/              Retailer sign-in, registration, sales, history
  modules/
    marketing/           Public site UI and copy
      components/
      data/
    portal/              Retailer portal
      api/               Session storage and registration
      components/
      context/
      constants.js
      demo.js
  shared/
    api/client.js        Django fetch helper (`/api/...`, Token auth)
    hooks/
    lib/
    theme/
    styles/
```

Retailer registration posts this JSON to the API:

```json
{
  "name": "ABC Hardware Store",
  "address_line1": "123 Main Street",
  "city": "Saint Paul",
  "state": "MN",
  "zip_code": "55106",
  "phone": "6515551234",
  "hours": "Monday-Friday 9 AM to 6 PM",
  "website": "https://example.com",
  "username": "abchardware",
  "email": "abc@example.com",
  "password": "StrongTestPassword123!",
  "confirm_password": "StrongTestPassword123!"
}
```
