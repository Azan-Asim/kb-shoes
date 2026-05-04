"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { Product } from "@/types/shop";

type WishlistContextValue = {
  items: Product[];
  wishlistCount: number;
  isWished: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const WISHLIST_KEY = "kb-collection-wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem(WISHLIST_KEY);
    if (!saved) return [];

    try {
      return JSON.parse(saved) as Product[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<WishlistContextValue>(() => ({
    items,
    wishlistCount: items.length,
    isWished(productId) {
      return items.some((item) => item.id === productId);
    },
    toggleWishlist(product) {
      setItems((current) => {
        const alreadySaved = current.some((item) => item.id === product.id);
        toast.success(alreadySaved ? "Removed from wishlist" : "Added to wishlist");
        return alreadySaved
          ? current.filter((item) => item.id !== product.id)
          : [...current, product];
      });
    },
    removeFromWishlist(productId) {
      setItems((current) => current.filter((item) => item.id !== productId));
    },
    clearWishlist() {
      setItems([]);
    },
  }), [items]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}