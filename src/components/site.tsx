"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  Heart,
  Menu,
  MoonStar,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  SunMedium,
  X,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { brandHighlights, instagramShots, testimonials } from "@/data/catalog";
import { cn, currency } from "@/lib/utils";
import { Product } from "@/types/shop";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/shop#new-arrivals", label: "New Arrivals" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },

];

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative flex items-center gap-3">
      {/* <div className="relative h-14 w-">
        <Image
          src="/logo.png"
          alt="KB Collection"
          
          className="object-contain p-1"
          priority
        />
      </div> */}
      <div className={cn("flex items-end", compact && "hidden sm:flex")}>
        <span className="font-display text-3xl font-semibold tracking-[0.12em] text-foreground">
          KB
           <span className="-mb-4 text-sm font-bold pl-2 uppercase tracking-[0.5em] text-brand">Collection</span>
        </span>
       
      </div>
    </div>
  );
}

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 text-foreground transition hover:scale-105 hover:border-brand/30"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandMark compact />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-foreground/75 transition hover:text-brand",
                pathname === item.href && "text-brand",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 transition hover:border-brand/30">
            <Search className="h-4 w-4" />
          </button>
          <ThemeToggle />
          <Link
            href="/wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 transition hover:border-brand/30"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-black/10 bg-foreground px-4 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            <ShoppingBag className="h-4 w-4" />
            {itemCount}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 lg:hidden"
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-black/5 bg-white px-4 py-5 shadow-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-base font-medium text-foreground">
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <ThemeToggle />
                <Link href="/wishlist" className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium">
                  <Heart className="h-4 w-4" /> Wishlist ({wishlistCount})
                </Link>
                <Link href="/cart" className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-white">
                  <ShoppingBag className="h-4 w-4" /> Cart ({itemCount})
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand">{eyebrow}</p>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {title}
        </h2>
        {description ? <p className="text-base leading-7 text-foreground/70">{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={cn("h-4 w-4", index < Math.round(value) ? "fill-current" : "text-black/10")} />
      ))}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWished } = useWishlist();
  const wished = isWished(product.id);
  const price = currency(product.discountPrice ?? product.price);

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-[32px] border border-black/5 bg-white shadow-[0_20px_70px_rgba(15,79,181,0.08)]"
    >
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-surface-strong">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.discountPrice ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand shadow-lg">
              <BadgePercent className="h-3.5 w-3.5" /> Sale
            </span>
          ) : null}
          {product.featured ? (
            <span className="inline-flex rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          ) : null}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 text-sm backdrop-blur-md">
          <span className="font-medium text-foreground/80">Quick view</span>
          <ArrowRight className="h-4 w-4 text-brand" />
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand/75">{product.category}</p>
            <h3 className="mt-1 text-xl font-semibold text-foreground">{product.name}</h3>
          </div>
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border transition",
              wished ? "border-brand bg-brand text-white" : "border-black/10 bg-white hover:border-brand/30",
            )}
            aria-label="Toggle wishlist"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-current")} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground/50 line-through">
              {product.discountPrice ? currency(product.price) : ""}
            </p>
            <p className="text-2xl font-semibold text-foreground">{price}</p>
          </div>
          <Rating value={product.rating} />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => addItem(product)}
            className="flex-1 rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand"
          >
            Add to cart
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-4 text-sm font-semibold text-foreground transition hover:border-brand/30"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function CategoryCard({
  category,
}: {
  category: { name: string; description: string; productCount: number; image: string; slug: string };
}) {
  return (
    <Link href={`/categories#${category.slug}`} className="group overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={category.image} alt={category.name} fill className="object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
          <h3 className="text-xl font-semibold text-foreground">{category.name}</h3>
          <p className="mt-1 text-sm text-foreground/65">{category.description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between p-4 text-sm text-foreground/70">
        <span>{category.productCount} products</span>
        <ArrowRight className="h-4 w-4 text-brand" />
      </div>
    </Link>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 text-white backdrop-blur-lg">
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm text-white/70">{label}</p>
    </div>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <div className="rounded-[30px] border border-black/5 bg-white p-6 shadow-[0_20px_60px_rgba(15,79,181,0.08)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{testimonial.name}</h3>
          <p className="text-sm text-foreground/55">{testimonial.role}</p>
        </div>
        <Rating value={testimonial.rating} />
      </div>
      <p className="mt-5 text-sm leading-7 text-foreground/70">{testimonial.comment}</p>
    </div>
  );
}

export function InstagramCard({ shot }: { shot: (typeof instagramShots)[number] }) {
  return (
    <div className="group relative overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_20px_60px_rgba(15,79,181,0.08)]">
      <div className="relative aspect-square overflow-hidden">
        <Image src={shot.image} alt={shot.title} fill className="object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-90" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <p className="text-sm font-medium">{shot.title}</p>
      </div>
    </div>
  );
}

export function NewsletterCard() {
  return (
    <section className="kb-gradient relative overflow-hidden rounded-[36px] px-6 py-10 text-white sm:px-10">
      <div className="absolute inset-0 kb-grid opacity-20" />
      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">Newsletter</p>
          <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Get first access to drops, restocks, and style edits.
          </h3>
          <p className="max-w-2xl text-white/75">
            A premium curated edit for ladies and kids footwear delivered with private sale alerts and launch notes.
          </p>
        </div>
        <form className="rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur-lg">
          <div className="space-y-3">
            <label className="text-sm font-medium text-white/75" htmlFor="newsletter-email">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-full border border-white/15 bg-white/95 px-4 text-foreground outline-none placeholder:text-foreground/45"
              />
              <button className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-brand">
                Subscribe
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/0000000000"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-2xl transition hover:scale-105"
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp
    </a>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="space-y-6">
          <BrandMark />
          <p className="max-w-xl text-sm leading-7 text-foreground/65">
            KB Collection blends royal-blue luxury, boutique simplicity, and responsive commerce design for a premium footwear brand.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-foreground/70">
            {brandHighlights.map((item) => (
              <span key={item} className="rounded-full border border-black/10 px-4 py-2">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/65">
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li><Link href="/tracking">Order Tracking</Link></li>
              <li><Link href="/admin">Admin Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Support</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/65">
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/checkout">Checkout</Link></li>
              <li><Link href="/login">Login / Register</Link></li>
              <li><Link href="/about">About KB Collection</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-black/5 px-4 py-5 text-center text-sm text-foreground/50 sm:px-6 lg:px-8">
        © 2026 KB Collection. Crafted for premium ladies and kids footwear.
      </div>
    </footer>
  );
}

export function HeroBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-md">
      <ShieldCheck className="h-4 w-4 text-brand" />
      Luxury footwear with secure ordering
    </div>
  );
}

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWished } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One size");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "Default");
  const wished = isWished(product.id);

  return (
    <div className="space-y-6 rounded-[32px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Select size</p>
        <div className="flex flex-wrap gap-3">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={cn(
                "min-w-12 rounded-full border px-4 py-2 text-sm font-medium transition",
                selectedSize === size
                  ? "border-brand bg-brand text-white"
                  : "border-black/10 bg-white hover:border-brand/30",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Select color</p>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                selectedColor === color
                  ? "border-brand bg-brand text-white"
                  : "border-black/10 bg-white hover:border-brand/30",
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => addItem(product, { size: selectedSize, color: selectedColor })}
          className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={cn(
            "inline-flex h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition",
            wished ? "border-brand bg-brand text-white" : "border-black/10 bg-white hover:border-brand/30",
          )}
        >
          {wished ? "Saved in Wishlist" : "Add to Wishlist"}
        </button>
      </div>
      <div className="rounded-[28px] bg-surface-strong p-4 text-sm text-foreground/70">
        <div className="flex items-center gap-2 text-foreground">
          <Sparkles className="h-4 w-4 text-brand" />
          WhatsApp order confirmation available after checkout.
        </div>
      </div>
    </div>
  );
}