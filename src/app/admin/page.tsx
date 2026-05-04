import Link from "next/link";
import { getProducts, getOrders, getCustomers } from "@/services/googleSheets";
import { AdminDashboard } from "@/components/admin-dashboard";
import { LogoutButton } from "@/components/logout-button";

export const revalidate = 300;

export default async function AdminPage() {
  const products = await getProducts();
  const orders = await getOrders();
  const customers = await getCustomers();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[36px] bg-foreground p-8 text-white">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Admin Dashboard</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">Manage products, orders, and inventory.</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/admin/products/new" className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-foreground">
            Add Product Form
          </Link>
          <Link href="/docs/product-form" className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-semibold text-white">
            Form Guide
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="mt-10">
        <AdminDashboard products={products} orders={orders} customers={customers} />
      </div>
    </div>
  );
}