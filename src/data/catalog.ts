import { Category, InstagramShot, Testimonial } from "@/types/shop";

export const brandHighlights = [
  "Luxury footwear edited for modern women and growing kids.",
  "Blue-led identity inspired by the KB Collection logo system.",
  "Boutique styling with a clean, fashion-forward shopping flow.",
];

export const stats = [
  { label: "Products curated", value: "240+" },
  { label: "Customers served", value: "18K" },
  { label: "Return rate", value: "4.8/5" },
  { label: "Cities shipped", value: "120+" },
];

export const categories: Category[] = [
  {
    name: "Ladies Heels",
    slug: "ladies-heels",
    description: "Elegant silhouettes for events, weddings, and premium styling.",
    productCount: 48,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Kids Sandals",
    slug: "kids-sandals",
    description: "Comfort-first designs with playful colors and durable support.",
    productCount: 36,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Casual Flats",
    slug: "casual-flats",
    description: "Everyday favorites with refined comfort and polished finishes.",
    productCount: 52,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Kids Sneakers",
    slug: "kids-sneakers",
    description: "Lightweight movement-ready sneakers for active little feet.",
    productCount: 44,
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
  },
];


export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Ayesha Khan",
    role: "Fashion Buyer",
    rating: 5,
    comment:
      "KB Collection feels like a premium boutique. The site is polished, fast, and the heels arrived beautifully packed.",
  },
  {
    id: "t-2",
    name: "Sana Malik",
    role: "Mother of Two",
    rating: 5,
    comment:
      "The kids sandals are comfortable and stylish. Ordering on mobile was smooth and intuitive.",
  },
  {
    id: "t-3",
    name: "Hira Noor",
    role: "Stylist",
    rating: 5,
    comment:
      "The blue-and-black identity is memorable, and the product cards feel genuinely luxury-focused.",
  },
];

export const instagramShots: InstagramShot[] = [
  {
    id: "ig-1",
    image:
      "https://images.unsplash.com/photo-1526081347589-7fa3cb41b85d?auto=format&fit=crop&w=1200&q=80",
    title: "Signature Heels",
  },
  {
    id: "ig-2",
    image:
      "https://images.unsplash.com/photo-1528701800489-20be3c0376a5?auto=format&fit=crop&w=1200&q=80",
    title: "Kids Collection",
  },
  {
    id: "ig-3",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
    title: "Boutique Styling",
  },
  {
    id: "ig-4",
    image:
      "https://images.unsplash.com/photo-1541580165-c7d7b3a5d2b0?auto=format&fit=crop&w=1200&q=80",
    title: "Weekend Edit",
  },
];

export const services = [
  "Free exchange for size mismatch within 7 days.",
  "Cash on delivery and digital payment options available.",
  "WhatsApp confirmations and order tracking updates.",
];