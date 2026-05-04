"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCard, SectionHeading } from "@/components/site";
import { useWishlist } from "@/hooks/use-wishlist";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Wishlist" title="Saved pieces worth coming back for" />
      {items.length === 0 ? (
        <div className="mt-10 rounded-[34px] border border-black/5 bg-white p-12 text-center shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <Heart className="mx-auto h-10 w-10 text-brand" />
          <p className="mt-4 text-xl font-semibold">Your wishlist is empty</p>
          <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-white">
            Browse products
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-10 flex justify-end">
            <button onClick={clearWishlist} className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold">Clear wishlist</button>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}