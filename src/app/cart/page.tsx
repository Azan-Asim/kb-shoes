"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { SectionHeading } from "@/components/site";
import { useCart } from "@/hooks/use-cart";
import { currency } from "@/lib/utils";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Cart" title="Review your selected KB Collection pieces" />

      {items.length === 0 ? (
        <div className="mt-10 rounded-[34px] border border-black/5 bg-white p-12 text-center shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <ShoppingBag className="mx-auto h-10 w-10 text-brand" />
          <p className="mt-4 text-xl font-semibold">Your cart is empty</p>
          <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-white">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.lineId} className="flex flex-col gap-4 rounded-[30px] border border-black/5 bg-white p-5 shadow-[0_20px_70px_rgba(15,79,181,0.08)] sm:flex-row">
                <div className="relative h-36 w-full overflow-hidden rounded-[24px] sm:w-36">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{item.product.name}</h3>
                      <p className="text-sm text-foreground/60">{item.product.category}</p>
                    </div>
                    <button type="button" onClick={() => removeItem(item.lineId)} className="inline-flex items-center gap-2 text-sm text-red-600">
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-foreground/65">
                    <span>Size: {item.size}</span>
                    <span>Color: {item.color}</span>
                    <span>{currency(item.product.discountPrice ?? item.product.price)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => updateQuantity(item.lineId, item.quantity - 1)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.lineId, item.quantity + 1)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
            <h2 className="text-2xl font-semibold">Order summary</h2>
            <div className="mt-6 space-y-3 text-sm text-foreground/70">
              <div className="flex justify-between"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>Calculated at checkout</span></div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 text-lg font-semibold">
              <span>Total</span><span>{currency(subtotal)}</span>
            </div>
            <div className="mt-6 grid gap-3">
              <Link href="/checkout" className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white">Proceed to checkout</Link>
              <button onClick={clearCart} className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-6 text-sm font-semibold">Clear cart</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}