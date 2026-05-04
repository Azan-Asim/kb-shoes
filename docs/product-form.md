# Product Submission Form

Use these fields when building a Google Form for adding products:

- id
- name
- category
- price
- discountPrice
- sizes
- colors
- images
- description
- stock
- featured
- trending

## Recommended Google Form Setup

1. Use the live Google Form at https://docs.google.com/forms/d/e/1FAIpQLSczyL4QwrUf9nn4ZJLyxXl1j_R57Ljso5PiROvTqwGm4NsaSA/viewform?usp=publish-editor.
2. Add short-answer or paragraph fields for each item above.
3. Use a dropdown for `category` and keep the choices footwear-only: Ladies Heels, Ladies Sandals, Casual Flats, Kids Sandals, Kids Sneakers.
4. Use checkboxes for `featured` and `trending`.
5. Use comma-separated text for `sizes`, `colors`, and `images`.
6. Link responses to the same spreadsheet that contains the `Products` sheet.

## Mapping

The dashboard form in [src/app/admin/products/new/page.tsx](../src/app/admin/products/new/page.tsx) uses the same data shape, so you can switch between Google Form entry and dashboard entry without changing the sheet schema.

The app also embeds the live form on the admin product page so you can submit products directly from the site.

Any non-footwear response rows are ignored by the storefront and dashboard loader.