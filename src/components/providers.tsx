"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { CartProvider } from "@/hooks/use-cart";
import { WishlistProvider } from "@/hooks/use-wishlist";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
      <Toaster richColors position="top-right" />
    </ThemeProvider>
  );
}