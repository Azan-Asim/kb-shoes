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
import { CartItem, Product } from "@/types/shop";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, options?: { size?: string; color?: string }) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = "kb-collection-cart";

function buildLineId(productId: string, size: string, color: string) {
  return `${productId}::${size}::${color}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem(CART_KEY);
    if (!saved) return [];

    try {
      const parsed = JSON.parse(saved) as CartItem[];
      return parsed.map((item) => ({
        ...item,
        lineId: item.lineId ?? buildLineId(item.product.id, item.size, item.color),
      }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((count, item) => count + item.quantity, 0);
    const subtotal = items.reduce((total, item) => {
      const price = item.product.discountPrice ?? item.product.price;
      return total + price * item.quantity;
    }, 0);

    return {
      items,
      itemCount,
      subtotal,
      addItem(product, options) {
        const size = options?.size ?? product.sizes[0] ?? "One size";
        const color = options?.color ?? product.colors[0] ?? "Default";
        const lineId = buildLineId(product.id, size, color);

        setItems((current) => {
          const existing = current.find((item) => item.lineId === lineId);

          if (existing) {
            toast.success("Updated quantity in cart");
            return current.map((item) =>
              item.lineId === lineId ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }

          toast.success("Added to cart");
          return [...current, { lineId, product, quantity: 1, size, color }];
        });
      },
      updateQuantity(lineId, quantity) {
        setItems((current) =>
          current
            .map((item) =>
              item.lineId === lineId ? { ...item, quantity: Math.max(1, quantity) } : item,
            )
            .filter((item) => item.quantity > 0),
        );
      },
      removeItem(lineId) {
        setItems((current) => current.filter((item) => item.lineId !== lineId));
      },
      clearCart() {
        setItems([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}