import Link from "next/link";

const fields = [
  "id",
  "name",
  "category",
  "price",
  "discountPrice",
  "sizes",
  "colors",
  "images",
  "description",
  "stock",
  "featured",
  "trending",
];

export default function ProductFormGuidePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[36px] bg-foreground p-8 text-white">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Form Guide</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">Google Form structure for products</h1>
        <p className="mt-4 max-w-3xl text-white/75">
          If you prefer Google Forms instead of the dashboard form, use the same field names below so the responses map cleanly to the Products sheet.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field} className="rounded-[28px] border border-black/5 bg-white p-5 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand">Field</p>
            <p className="mt-2 text-lg font-semibold text-foreground">{field}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        <h2 className="text-2xl font-semibold">How to set it up</h2>
        <ol className="mt-4 space-y-3 text-sm leading-7 text-foreground/70">
          <li>1. Create a Google Form named KB Collection Product Submission.</li>
          <li>2. Add fields with the exact names shown above.</li>
          <li>3. Use dropdowns for category and checkboxes for featured / trending.</li>
          <li>4. Use comma-separated values for sizes, colors, and images.</li>
          <li>5. Link responses to the same spreadsheet that contains the Products sheet.</li>
        </ol>
        <div className="mt-6">
          <Link href="/admin/products/new" className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-white">
            Open dashboard form
          </Link>
        </div>
      </div>
    </div>
  );
}