"use client";

import { useMemo, useState } from "react";
import { ProductCard, SectionHeading } from "@/components/site";
import { useLiveProducts } from "@/hooks/use-live-products";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Trending", value: "trending" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Newest", value: "newest" },
];

export default function ShopPage() {
  const { products, loading } = useLiveProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(200);

  const categoryOptions = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map((product) => product.category).filter(Boolean)));
    return ["All", ...uniqueCategories];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return [...products]
      .filter((product) => {
        const matchesSearch = [product.name, product.category, product.description].join(" ").toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || product.category === category;
        const price = product.discountPrice ?? product.price;
        const matchesPrice = price <= maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((left, right) => {
        if (sort === "price-low") return (left.discountPrice ?? left.price) - (right.discountPrice ?? right.price);
        if (sort === "price-high") return (right.discountPrice ?? right.price) - (left.discountPrice ?? left.price);
        if (sort === "trending") return Number(right.trending) - Number(left.trending);
        if (sort === "newest") return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
        return Number(right.featured) - Number(left.featured);
      });
  }, [category, maxPrice, products, search, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Shop"
        title="Browse the full KB Collection edit"
        description="Search, sort, and filter premium footwear with a boutique-style browsing experience."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.32fr_0.68fr]">
        <aside className="space-y-6 rounded-[32px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <div>
            <label className="text-sm font-semibold text-foreground" htmlFor="search">
              Search
            </label>
            <input
              id="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Heels, sandals, kids..."
              className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categoryOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    category === item
                      ? "border-brand bg-brand text-white"
                      : "border-black/10 bg-white hover:border-brand/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Maximum price</p>
              <span className="text-sm text-foreground/60">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={40}
              max={200}
              step={1}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="mt-3 w-full accent-brand"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground" htmlFor="sort">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-2 h-12 w-full rounded-full border border-black/10 bg-white px-4 outline-none focus:border-brand"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between rounded-[24px] bg-white px-5 py-4 text-sm text-foreground/65 shadow-[0_20px_70px_rgba(15,79,181,0.05)]">
            <span>{loading ? "Loading products from Google Sheets..." : `${filteredProducts.length} products found`}</span>
            <span>Free styling assistance via WhatsApp</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-[28rem] rounded-[32px] border border-black/5 bg-white/70 shadow-[0_20px_70px_rgba(15,79,181,0.08)]" />
              ))
            ) : filteredProducts.length ? (
              filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-black/10 bg-white p-8 text-center text-foreground/70">
                No products were returned from your Google Sheet yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}