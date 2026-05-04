# KB Collection Google Sheets Setup Guide

## Step 1: Access Your Google Sheet

The app is configured to use this Google Sheet ID:
```
1JU_LPqPKXPT-oVdro4IdBwultdq7gqoQOUr3qG8mPv0
```

**Action**: Open this link to access your sheet:
```
https://docs.google.com/spreadsheets/d/1JU_LPqPKXPT-oVdro4IdBwultdq7gqoQOUr3qG8mPv0/edit
```

If you don't have access, create a new Google Sheet and replace the ID in the setup below.

---

## Step 2: Create the Required Sheet Tabs

You need these tabs in your Google Sheet (create them if they don't exist):

1. **Products** — Store footwear products
2. **Orders** — Store customer orders
3. **Customers** — Store customer info
4. **Categories** — Store category data
5. **Reviews** — Store product reviews
6. **Newsletter Subscribers** — Store emails
7. **Contact Messages** — Store contact form submissions

### Products Tab Headers
Add these column headers in the first row:

```
id | name | category | price | discountPrice | sizes | colors | images | description | stock | featured | trending | rating | reviewsCount | createdAt | slug
```

**Example product row:**
```
KB-001 | Classic Black Heels | Ladies Heels | 5999 | 4999 | 36,37,38,39,40 | Black | https://example.com/image1.jpg,https://example.com/image2.jpg | Premium leather heels... | 50 | TRUE | FALSE | 4.8 | 120 | 2026-05-01T00:00:00Z | classic-black-heels
```

### Orders Tab Headers
```
orderId | customerName | phone | email | address | city | products | quantity | totalAmount | paymentMethod | orderStatus | createdAt
```

### Customers Tab Headers
```
customerId | name | email | phone | address | joinedAt
```

---

## Step 3: Deploy the Apps Script

1. Open your Google Sheet
2. Click **Extensions** → **Apps Script**
3. **Delete** any existing code in the editor
4. **Copy & paste** the complete code from [apps-script/Code.gs](../apps-script/Code.gs)
5. Click **Save** (top left)
6. Click **Deploy** → **New Deployment**
   - Type: Select **Web app**
   - Execute as: Select your account
   - Who has access: Select **Only myself** or **Anyone with the link**
   - Click **Deploy**
7. **Copy the deployment URL** that appears (looks like: `https://script.google.com/macros/s/AKfycbz.../exec`)
   - This is your **Apps Script deployment URL**

---

## Step 4: Configure Script Properties

1. In the Apps Script editor, click **Project Settings** (left sidebar)
2. Scroll to **Script Properties** at the bottom
3. Click **Add script property** and add these two:

| Property Name | Value |
|---|---|
| `SPREADSHEET_ID` | `1JU_LPqPKXPT-oVdro4IdBwultdq7gqoQOUr3qG8mPv0` |
| `API_KEY` | `3be9a543b698aee884df6b35da84ca7a1503d7f2c1d4ec159b10e1ea55308557` |

4. Click **Save**

---

## Step 5: Update Your .env File

The app's `.env` file is already configured with:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_API_URL=https://script.google.com/macros/s/AKfycbwgj5UUS-QCXsyecBkfpwd8iFbILqPc93S97xMVevJQYtHM-g6z_XQJi6I6Ki8KgOUw6w/exec
GOOGLE_SHEETS_API_URL=https://script.google.com/macros/s/AKfycbwgj5UUS-QCXsyecBkfpwd8iFbILqPc93S97xMVevJQYtHM-g6z_XQJi6I6Ki8KgOUw6w/exec
NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY=3be9a543b698aee884df6b35da84ca7a1503d7f2c1d4ec159b10e1ea55308557
GOOGLE_SHEETS_API_KEY=3be9a543b698aee884df6b35da84ca7a1503d7f2c1d4ec159b10e1ea55308557
```

✅ This should already be correct after the recent fix.

---

## Step 6: Test the Connection

1. **Add test data** to the Products tab in your sheet:
   - At least one product with a footwear-related category (e.g., "Ladies Heels", "Kids Sneakers", "Casual Flats")
   
2. **Restart the dev server:**
   ```bash
   npm run dev
   ```

3. **Visit the home page:**
   ```
   http://localhost:3000
   ```

4. **Check if products appear:**
   - Products should display under "New Arrivals" and "Trending Collection"
   - If empty, check the browser console for errors

---

## Step 7: Troubleshooting

### "No product rows were returned from Google Sheets yet"
- ✅ Check that the **Products tab exists** and has header row
- ✅ Check that at least one **product row has a footwear keyword** in name or category:
  - `heel`, `heels`, `sandal`, `sandals`, `flat`, `flats`, `sneaker`, `sneakers`, `loafer`, `loafers`, `shoe`, `shoes`, `footwear`, `slide`, `slides`, `slipper`, `slippers`
- ✅ Check the **Apps Script logs** (Extensions → Apps Script → Execution)

### 401 Unauthorized Error
- ✅ Verify `API_KEY` script property matches `.env` value: `3be9a543b698aee884df6b35da84ca7a1503d7f2c1d4ec159b10e1ea55308557`
- ✅ Verify the Apps Script is deployed as `/exec` (not `/dev`)
- ✅ Verify access is set to "Only myself" or "Anyone with the link"

### Products not showing but no errors
- ✅ Check the **category** column — it must contain a footwear keyword
- ✅ Non-footwear items are filtered out intentionally

---

## Admin Dashboard

Once the sheet is connected, you can:

1. **Login** at `/admin/login` with:
   - Username: `azanasim7417@gmail.com`
   - Password: `123456789`

2. **View products, orders, customers** in the live dashboard

3. **Add products** via the form at `/admin/products/new` or the embedded Google Form

---

## Need Help?

Check these files for reference:
- [Google Sheets Setup Doc](./google-sheets-setup.md)
- [Product Form Guide](./product-form.md)
- [Apps Script Code](../apps-script/Code.gs)
