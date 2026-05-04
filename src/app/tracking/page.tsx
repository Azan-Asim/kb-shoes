"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/site";

export default function TrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Order Tracking" title="Track your KB Collection order" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <label className="text-sm font-semibold">Order ID</label>
          <input value={orderId} onChange={(event) => setOrderId(event.target.value)} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" placeholder="KB-1001" />
          <button onClick={() => setSearched(true)} className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white">Track order</button>
        </div>
        <div className="rounded-[34px] bg-foreground p-8 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Status</p>
          {searched ? (
            <div className="mt-6 space-y-4">
              <p className="text-2xl font-semibold">Order {orderId || "KB-XXXX"}</p>
              <p className="text-white/75">Pending confirmation, packed, out for delivery, and delivered statuses can be synced from Google Sheets.</p>
            </div>
          ) : (
            <p className="mt-6 text-white/75">Enter your order ID to see the latest delivery stage.</p>
          )}
        </div>
      </div>
    </div>
  );
}