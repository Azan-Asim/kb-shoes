# KB Collection

Premium, fully responsive footwear storefront for ladies and kids, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, and Google Sheets integration.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Hook Form + Zod
- Google Sheets + Google Apps Script
- Axios
- Sonner

## Run Locally

```bash
npm install
npm run dev
```

## Production Checks

```bash
npm run lint
npm run build
```

## Environment Variables

Set one of the following for the Sheets API layer:

- `NEXT_PUBLIC_GOOGLE_SHEETS_API_URL`
- `GOOGLE_SHEETS_API_URL`

For Apps Script deployment, set these script properties:

- `SPREADSHEET_ID`
- `API_KEY`

## Google Sheets Backend

See [docs/google-sheets-setup.md](docs/google-sheets-setup.md) for the deployment steps, endpoint examples, and sheet structure notes.

The Apps Script backend is in [apps-script/Code.gs](apps-script/Code.gs).

## Pages

- Home
- Shop
- Product Details
- Categories
- About Us
- Contact Us
- Cart
- Checkout
- Wishlist
- Login / Register
- Order Tracking
- Admin Dashboard

## Notes

- Product, order, customer, newsletter, and contact flows are wired to a Google Sheets-friendly service layer with fallback mock responses when the API URL is not configured.
- The visual identity is intentionally blue, black, white, and minimal to match the KB Collection logo direction.