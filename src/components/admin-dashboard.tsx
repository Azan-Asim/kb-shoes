"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteProduct, updateOrderStatus } from "@/services/googleSheets";
import { currency } from "@/lib/utils";
import { Order, Product, Customer } from "@/types/shop";

const statusOptions = ["Pending", "Confirmed", "Packed", "Out for delivery", "Delivered", "Cancelled"];

export function AdminDashboard({
  products,
  orders,
  customers,
}: {
  products: Product[];
  orders: Order[];
  customers: Customer[];
}) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const summary = useMemo(() => ({
    products: products.length,
    orders: orders.length,
    customers: customers.length,
    revenue: products.reduce((sum, product) => sum + (product.discountPrice ?? product.price), 0),
  }), [customers.length, orders.length, products]);

  const handleDeleteProduct = (productId: string) => {
    setBusyId(productId);
    startTransition(async () => {
      try {
        await deleteProduct(productId);
        toast.success("Product removed from Google Sheets");
      } catch {
        toast.error("Unable to delete product");
      } finally {
        setBusyId(null);
      }
    });
  };

  const handleUpdateStatus = (orderId: string, orderStatus: string) => {
    setBusyId(orderId);
    startTransition(async () => {
      try {
        await updateOrderStatus(orderId, orderStatus);
        toast.success("Order status updated");
      } catch {
        toast.error("Unable to update order status");
      } finally {
        setBusyId(null);
      }
    });
  };

  return (
    <div className="space-y-10">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Live products" value={summary.products.toString()} />
        <MetricCard label="Live orders" value={summary.orders.toString()} />
        <MetricCard label="Customers" value={summary.customers.toString()} />
        <MetricCard label="Revenue" value={currency(summary.revenue)} />
      </div>

      <section className="rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Products</p>
            <h2 className="mt-2 text-2xl font-semibold">Manage footwear catalog</h2>
          </div>
          <a href="/admin/products/new" className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white">
            Add product
          </a>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-black/5 text-foreground/60">
              <tr>
                <th className="py-3 pr-4 font-medium">Name</th>
                <th className="py-3 pr-4 font-medium">Category</th>
                <th className="py-3 pr-4 font-medium">Stock</th>
                <th className="py-3 pr-4 font-medium">Price</th>
                <th className="py-3 pr-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-black/5 last:border-0">
                  <td className="py-4 pr-4 font-medium">{product.name}</td>
                  <td className="py-4 pr-4">{product.category}</td>
                  <td className="py-4 pr-4">{product.stock}</td>
                  <td className="py-4 pr-4">{currency(product.discountPrice ?? product.price)}</td>
                  <td className="py-4 pr-4">
                    <button
                      type="button"
                      disabled={pending && busyId === product.id}
                      onClick={() => handleDeleteProduct(product.id)}
                      className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!products.length ? <p className="py-6 text-sm text-foreground/60">No live footwear products found in Google Sheets.</p> : null}
        </div>
      </section>

      <section className="rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand">Orders</p>
          <h2 className="mt-2 text-2xl font-semibold">Order management</h2>
        </div>
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div key={order.orderId} className="grid gap-4 rounded-[24px] border border-black/5 p-4 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center">
              <div>
                <p className="font-semibold">{order.orderId}</p>
                <p className="text-sm text-foreground/60">{order.customerName} · {order.city}</p>
                <p className="text-sm text-foreground/60">{order.products}</p>
              </div>
              <div className="text-sm text-foreground/70">
                <p>{currency(order.totalAmount)}</p>
                <p>{order.paymentMethod}</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  defaultValue={order.orderStatus}
                  className="h-11 rounded-full border border-black/10 px-4 text-sm"
                  onChange={(event) => handleUpdateStatus(order.orderId, event.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <span className="inline-flex items-center rounded-full bg-surface-strong px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  {order.orderStatus}
                </span>
              </div>
            </div>
          ))}
          {!orders.length ? <p className="text-sm text-foreground/60">No orders found in Google Sheets yet.</p> : null}
        </div>
      </section>

      <section className="rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand">Customers</p>
          <h2 className="mt-2 text-2xl font-semibold">Customer directory</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {customers.map((customer) => (
            <div key={customer.customerId} className="rounded-[24px] border border-black/5 p-4">
              <p className="font-semibold">{customer.name}</p>
              <p className="text-sm text-foreground/60">{customer.email}</p>
              <p className="text-sm text-foreground/60">{customer.phone}</p>
            </div>
          ))}
          {!customers.length ? <p className="text-sm text-foreground/60">No customers found in Google Sheets yet.</p> : null}
        </div>
      </section>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] bg-foreground p-6 text-white">
      <p className="text-sm text-white/60">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
