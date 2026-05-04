"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/site";
import { useCart } from "@/hooks/use-cart";
import { currency } from "@/lib/utils";
import { createOrder } from "@/services/googleSheets";

const schema = z.object({
  customerName: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email(),
  address: z.string().min(5),
  city: z.string().min(2),
  paymentMethod: z.enum(["Cash on Delivery", "Bank Transfer"]),
});

type FormValues = z.infer<typeof schema>;

export default function CheckoutPage() {
  const [status, setStatus] = useState("");
  const { items, subtotal, clearCart } = useCart();
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { paymentMethod: "Cash on Delivery" },
  });

  const onSubmit = async (values: FormValues) => {
    const orderId = `KB-${values.phone.replace(/\D/g, "").slice(-4).padStart(4, "0")}-${items.length}`;
    const payload = {
      orderId,
      ...values,
      products: items.map((item) => item.product.name).join(", "),
      quantity: items.reduce((total, item) => total + item.quantity, 0),
      totalAmount: subtotal,
      orderStatus: "Pending",
      createdAt: new Date().toISOString(),
    };

    await createOrder(payload);
    clearCart();
    setStatus(`Order placed successfully. Your order ID is ${orderId}.`);

    const message = encodeURIComponent(`Hello KB Collection, my order ${orderId} is placed successfully.`);
    window.open(`https://wa.me/0000000000?text=${message}`, "_blank");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Checkout" title="Complete your order in a clean, premium flow" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold">Customer name</label>
              <input {...register("customerName")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
              {errors.customerName ? <p className="mt-2 text-sm text-red-600">Required field.</p> : null}
            </div>
            <div>
              <label className="text-sm font-semibold">Phone</label>
              <input {...register("phone")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
              {errors.phone ? <p className="mt-2 text-sm text-red-600">Required field.</p> : null}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold">Email</label>
              <input {...register("email")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
            </div>
            <div>
              <label className="text-sm font-semibold">City</label>
              <input {...register("city")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold">Address</label>
            <textarea {...register("address")} rows={4} className="mt-2 w-full rounded-[28px] border border-black/10 px-4 py-3 outline-none focus:border-brand" />
          </div>
          <div>
            <label className="text-sm font-semibold">Payment method</label>
            <select {...register("paymentMethod")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand">
              <option>Cash on Delivery</option>
              <option>Bank Transfer</option>
            </select>
          </div>
          <button disabled={isSubmitting} className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand">
            {isSubmitting ? "Placing order..." : "Place order"}
          </button>
          {status ? <p className="text-sm text-brand">{status}</p> : null}
        </form>

        <aside className="h-fit rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <h2 className="text-2xl font-semibold">Order summary</h2>
          <div className="mt-5 space-y-4">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-center justify-between border-b border-black/5 pb-3 text-sm">
                <div>
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-foreground/55">{item.size} • {item.color} • x{item.quantity}</p>
                </div>
                <span>{currency((item.product.discountPrice ?? item.product.price) * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between border-t border-black/5 pt-4 text-lg font-semibold">
            <span>Total</span>
            <span>{currency(subtotal)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}