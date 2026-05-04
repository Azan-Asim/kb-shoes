import axios from "axios";
import { slugify } from "@/lib/utils";
import { Customer, Order, Product } from "@/types/shop";

const serverApiUrl =
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_URL ??
  process.env.GOOGLE_SHEETS_API_URL ??
  "";

const browserApiUrl = "/api/google-sheets";

const apiUrl = typeof window === "undefined" ? serverApiUrl : browserApiUrl;

const apiKey =
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY ??
  process.env.GOOGLE_SHEETS_API_KEY ??
  "";

function normalizeGoogleSheetsUrl(value: string) {
  return value.replace(/\/dev(?=($|\?))/i, "/exec");
}

const client = axios.create({
  baseURL: normalizeGoogleSheetsUrl(apiUrl) || undefined,
  headers: {
    "Content-Type": "application/json",
  },
});

type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  message?: string;
};

type ProductRow = Partial<Product> & Record<string, unknown>;

const fallbackProducts: Product[] = [];
const footwearKeywords = [
  "heel",
  "heels",
  "sandal",
  "sandals",
  "flat",
  "flats",
  "sneaker",
  "sneakers",
  "loafer",
  "loafers",
  "shoe",
  "shoes",
  "footwear",
  "slide",
  "slides",
  "slipper",
  "slippers",
];

function shouldFallback() {
  return !apiUrl;
}

function withApiKey<T extends Record<string, unknown>>(payload?: T) {
  if (!apiKey) return payload ?? ({} as T);
  return { ...(payload ?? {}), apiKey } as T & { apiKey: string };
}

async function requestGet<T>(action: string) {
  const response = await client.get<ApiEnvelope<T> | T>("", {
    params: { action },
  });
  const body = response.data as ApiEnvelope<T> | T;
  if (body && typeof body === "object" && "data" in body) {
    return body.data;
  }

  return body as T;
}

async function requestPost<T>(action: string, payload?: Record<string, unknown>) {
  const response = await client.post<ApiEnvelope<T> | T>("", {
    action,
    ...withApiKey(payload),
  });
  const body = response.data as ApiEnvelope<T> | T;
  if (body && typeof body === "object" && "data" in body) {
    return body.data;
  }

  return body as T;
}

function toBoolean(value: unknown, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "yes", "1", "y"].includes(normalized)) return true;
    if (["false", "no", "0", "n"].includes(normalized)) return false;
  }
  return fallback;
}

function toNumber(value: unknown, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function toStringArray(value: unknown, fallback: string[] = []) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return fallback;

    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        return toStringArray(JSON.parse(trimmed) as unknown, fallback);
      } catch {
        // fall through to comma-separated parsing
      }
    }

    return trimmed.split(",").map((item) => item.trim()).filter(Boolean);
  }

  return fallback;
}

function normalizeProduct(row: ProductRow, index: number): Product {
  const name = String(row.name ?? row.productName ?? `Product ${index + 1}`);
  const generatedSlug = slugify(name) || `product-${index + 1}`;
  const id = String(row.id ?? row.productId ?? generatedSlug);
  const rawDiscountPrice = row.discountPrice as unknown;
  const discountPrice = rawDiscountPrice === undefined || rawDiscountPrice === null || rawDiscountPrice === ""
    ? undefined
    : toNumber(rawDiscountPrice, 0);

  return {
    id,
    slug: String(row.slug ?? generatedSlug),
    name,
    category: String(row.category ?? "Uncategorized"),
    price: toNumber(row.price, 0),
    discountPrice,
    sizes: toStringArray(row.sizes, ["One size"]),
    colors: toStringArray(row.colors, ["Default"]),
    images: toStringArray(row.images, ["/logo.png"]),
    description: String(row.description ?? ""),
    stock: toNumber(row.stock, 0),
    featured: toBoolean(row.featured, false),
    trending: toBoolean(row.trending, false),
    rating: toNumber(row.rating, 4.8),
    reviewsCount: toNumber(row.reviewsCount, 0),
    createdAt: String(row.createdAt ?? new Date().toISOString()),
  };
}

function normalizeProducts(rows: unknown) {
  if (!Array.isArray(rows)) return [] as Product[];
  return rows
    .map((row, index) => normalizeProduct((row ?? {}) as ProductRow, index))
    .filter((product) => {
      const category = `${product.category} ${product.name}`.toLowerCase();
      return footwearKeywords.some((keyword) => category.includes(keyword));
    });
}

export async function getProducts() {
  if (shouldFallback()) return fallbackProducts;
  try {
    const rows = await requestGet<unknown[]>("getProducts");
    return normalizeProducts(rows);
  } catch {
    return fallbackProducts;
  }
}

export async function addProduct(product: Partial<Product>) {
  if (shouldFallback()) return { success: true, data: product };
  return requestPost<Product>("addProduct", product);
}

export async function updateProduct(product: Partial<Product>) {
  if (shouldFallback()) return { success: true, data: product };
  return requestPost<Product>("updateProduct", product);
}

export async function deleteProduct(id: string) {
  if (shouldFallback()) return { success: true, data: { id } };
  return requestPost<{ id: string }>("deleteProduct", { id });
}

export async function createOrder(order: Partial<Order>) {
  if (shouldFallback()) return { success: true, data: order };
  return requestPost<Order>("createOrder", order);
}

export async function getOrders() {
  if (shouldFallback()) return [] as Order[];
  try {
    const rows = await requestGet<unknown[]>("getOrders");
    return Array.isArray(rows) ? (rows as Order[]) : [];
  } catch {
    return [] as Order[];
  }
}

export async function updateOrderStatus(orderId: string, orderStatus: string) {
  if (shouldFallback()) return { success: true, data: { orderId, orderStatus } };
  return requestPost<Order>("updateOrderStatus", { orderId, orderStatus });
}

export async function addNewsletterSubscriber(email: string) {
  if (shouldFallback()) return { success: true, data: { email } };
  return requestPost<{ email: string }>("addNewsletterSubscriber", { email });
}

export async function submitContactForm(payload: {
  name: string;
  email: string;
  message: string;
}) {
  if (shouldFallback()) return { success: true, data: payload };
  return requestPost<typeof payload>("submitContactForm", payload);
}

export async function getCustomers() {
  if (shouldFallback()) return [] as Customer[];
  try {
    const rows = await requestGet<unknown[]>("getCustomers");
    return Array.isArray(rows) ? (rows as Customer[]) : [];
  } catch {
    return [] as Customer[];
  }
}