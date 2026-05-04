# Google Sheets Integration

## Sheets

Create a spreadsheet with these tabs:

- Products
- Orders
- Customers
- Categories
- Reviews
- Newsletter Subscribers
- Contact Messages

Use the column layouts defined in the prompt.

## Apps Script Deployment

1. Open the spreadsheet and launch `Extensions -> Apps Script`.
2. Paste [`apps-script/Code.gs`](../apps-script/Code.gs) into the editor.
3. In `Project Settings`, add Script Properties:
   - `SPREADSHEET_ID` = your Google Sheet ID
   - `API_KEY` = a private shared secret for write operations
4. Deploy as a web app.
5. Set access to your account or trusted users only.

## Endpoint Examples

Read products:

```text
GET https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec?action=getProducts
```

Create order:

```json
POST https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
{
  "action": "createOrder",
  "apiKey": "YOUR_SECRET",
  "orderId": "KB-1001",
  "customerName": "Ayesha Khan"
}
```

## Frontend Environment

Set one of these in Next.js:

- `NEXT_PUBLIC_GOOGLE_SHEETS_API_URL`
- `GOOGLE_SHEETS_API_URL`

## Security Notes

- Keep the API key private.
- Restrict the web app deployment scope.
- Validate request payloads before writing to sheets.
- Use Google Sheets only as a lightweight backend, not for high-volume transactional workloads.