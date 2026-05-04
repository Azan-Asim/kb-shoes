"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/site";
import { categories } from "@/data/catalog";
import { addProduct } from "@/services/googleSheets";

const schema = z.object({
  id: z.string().min(2),
  name: z.string().min(2),
  category: z.string().min(2),
  price: z.coerce.number().positive(),
  discountPrice: z.coerce.number().optional(),
  sizes: z.string().min(1),
  colors: z.string().min(1),
  images: z.string().url().or(z.string().min(1)),
  description: z.string().min(20),
  stock: z.coerce.number().int().min(0),
  featured: z.boolean().optional(),
  trending: z.boolean().optional(),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export default function NewProductPage() {
  const [status, setStatus] = useState("");
  const googleFormUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ?? "https://docs.google.com/forms/d/e/1FAIpQLSczyL4QwrUf9nn4ZJLyxXl1j_R57Ljso5PiROvTqwGm4NsaSA/viewform?embedded=true";
  const categoryNames = useMemo(() => categories.map((category) => category.name), []);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormInput, undefined, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      featured: true,
      trending: false,
    },
  });

  const onSubmit = async (values: FormValues) => {
    await addProduct({
      id: values.id,
      slug: values.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""),
      name: values.name,
      category: values.category,
      price: values.price,
      discountPrice: values.discountPrice,
      sizes: values.sizes.split(",").map((item) => item.trim()).filter(Boolean),
      colors: values.colors.split(",").map((item) => item.trim()).filter(Boolean),
      images: values.images.split(",").map((item) => item.trim()).filter(Boolean),
      description: values.description,
      stock: values.stock,
      featured: Boolean(values.featured),
      trending: Boolean(values.trending),
      createdAt: new Date().toISOString(),
      rating: 0,
      reviewsCount: 0,
    });

    reset();
    setStatus("Product submitted successfully.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Add Product"
        title="Google-Forms-style product submission"
        description="Use this dashboard form to create products in the same shape Google Sheets expects."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="id">Product ID</label>
              <input id="id" {...register("id")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
              {errors.id ? <p className="mt-2 text-sm text-red-600">Required.</p> : null}
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="name">Product name</label>
              <input id="name" {...register("name")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="category">Category</label>
              <select id="category" {...register("category")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4">
                <option value="">Select category</option>
                {categoryNames.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="price">Price</label>
              <input id="price" type="number" step="1" {...register("price")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="discountPrice">Discount price</label>
              <input id="discountPrice" type="number" step="1" {...register("discountPrice")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="stock">Stock</label>
              <input id="stock" type="number" step="1" {...register("stock")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="sizes">Sizes</label>
              <input id="sizes" {...register("sizes")} placeholder="36, 37, 38" className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="colors">Colors</label>
              <input id="colors" {...register("colors")} placeholder="Black, Blue" className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold" htmlFor="images">Image URLs</label>
            <textarea id="images" rows={3} {...register("images")} placeholder="https://image-1..., https://image-2..." className="mt-2 w-full rounded-[28px] border border-black/10 px-4 py-3" />
          </div>

          <div>
            <label className="text-sm font-semibold" htmlFor="description">Description</label>
            <textarea id="description" rows={5} {...register("description")} className="mt-2 w-full rounded-[28px] border border-black/10 px-4 py-3" />
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" {...register("featured")} /> Featured
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" {...register("trending")} /> Trending
            </label>
          </div>

          <button disabled={isSubmitting} className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand">
            {isSubmitting ? "Submitting..." : "Submit product"}
          </button>
          {status ? <p className="text-sm text-brand">{status}</p> : null}
        </form>

        <aside className="space-y-5">
          <div className="rounded-[34px] bg-foreground p-6 text-white">
            <p className="text-sm uppercase tracking-[0.35em] text-white/60">Live Google Form</p>
            <h2 className="mt-3 text-2xl font-semibold">Use the linked form for product entry</h2>
            <p className="mt-3 text-sm text-white/75">
              This is the actual Google Form you shared. It is already aligned with the product fields used by the app and sheet schema.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={googleFormUrl.replace("embedded=true", "viewform")} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-foreground">
                Open form in Google
              </a>
              <Link href="/docs/product-form" className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-semibold text-white">
                Field guide
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[34px] border border-black/5 bg-white shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
            <div className="border-b border-black/5 px-6 py-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Embedded form</p>
            </div>
            <iframe
              title="KB Collection Product Submission Form"
              src={googleFormUrl}
              className="h-[900px] w-full"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}