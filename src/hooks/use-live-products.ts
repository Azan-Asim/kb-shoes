"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/services/googleSheets";
import { Product } from "@/types/shop";

export function useLiveProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      const liveProducts = await getProducts();
      if (active) {
        setProducts(liveProducts);
        setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  return { products, loading };
}