"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Star,
  Truck,
  ShieldCheck,
  BadgePercent,
} from "lucide-react";
import {
  CategoryCard,
  HeroBadge,
  InstagramCard,
  NewsletterCard,
  ProductCard,
  SectionHeading,
  TestimonialCard,
} from "@/components/site";
import {
  brandHighlights,
  categories,
  instagramShots,
  services,
  stats,
  testimonials,
} from "@/data/catalog";
import { useLiveProducts } from "@/hooks/use-live-products";

export default function Home() {
  const { products, loading } = useLiveProducts();
  const featured = products.filter((product) => product.featured);
  const trending = products.filter((product) => product.trending);
  const bestSellers = [...products].sort((left, right) => right.reviewsCount - left.reviewsCount).slice(0, 3);
  const heroProduct = products[0];

  return (
    <div className="bg-[linear-gradient(180deg,#f5f5f5_0%,#ffffff_28%,#f5f5f5_100%)]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 kb-grid opacity-50" />
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-16">
          <div className="relative z-10 space-y-8">
            <HeroBadge />
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-brand">KB Collection</p>
              <h1 className="max-w-3xl font-display text-6xl font-semibold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                Modern luxury footwear for ladies and kids.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-foreground/70 sm:text-xl">
                A boutique shopping experience shaped by royal blue confidence, black elegance, and clean fashion-led layouts.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-foreground transition hover:border-brand/30"
              >
                Explore Collection <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {services.map((item) => (
                <div key={item} className="kb-panel rounded-[24px] p-4 text-sm leading-6 text-foreground/70">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[40px] border border-white/40 bg-black p-4 shadow-[0_24px_100px_rgba(0,0,0,0.18)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,79,181,0.72),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.18),transparent_35%)]" />
              <div className="relative overflow-hidden rounded-[32px] bg-[#0b1020] p-6 text-white">
                <div className="absolute inset-0 kb-grid opacity-20" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="max-w-xs space-y-3">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Signature edit</p>
                    <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                      Royal blue, black, and fashion-grade polish.
                    </h2>
                  </div>
                  <div className="rounded-full border border-white/15 bg-white/10 p-3">
                    <Sparkles className="h-5 w-5 text-brand" />
                  </div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
                  <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-4">
                    {heroProduct ? (
                      <>
                        <Image
                          src={heroProduct.images[0]}
                          alt={heroProduct.name}
                          width={900}
                          height={1200}
                          className="h-[26rem] w-full rounded-[22px] object-cover"
                        />
                        <div className="absolute left-8 top-8 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand shadow-lg">
                          New Season
                        </div>
                      </>
                    ) : (
                      <div className="flex h-[26rem] flex-col items-center justify-center rounded-[22px] border border-dashed border-white/20 text-center text-white/75">
                        <p className="text-lg font-semibold">No products yet</p>
                        <p className="mt-2 max-w-sm text-sm">Connect your Google Sheet products tab to show live product cards here.</p>
                      </div>
                    )}
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-md">
                      <p className="text-sm text-white/70">Featured silhouette</p>
                      <h3 className="mt-2 text-2xl font-semibold">{heroProduct?.name ?? "Live products from Sheets"}</h3>
                      <p className="mt-2 text-sm text-white/70">{heroProduct?.description ?? "Elegant, sculpted, and ready for event dressing."}</p>
                    </div>
                    <div className="rounded-[28px] bg-brand p-5 text-white">
                      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
                        <BadgePercent className="h-4 w-4" /> Flash Sale
                      </div>
                      <p className="mt-3 text-3xl font-semibold">Up to 30% off</p>
                      <p className="mt-2 text-sm text-white/80">Selected ladies and kids styles for a limited period.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-md">
                        <Truck className="h-5 w-5 text-brand" />
                        <p className="mt-4 text-sm text-white/70">Fast delivery</p>
                      </div>
                      <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-md">
                        <ShieldCheck className="h-5 w-5 text-brand" />
                        <p className="mt-4 text-sm text-white/70">Secure checkout</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[28px] bg-foreground p-5 text-white shadow-[0_20px_70px_rgba(15,79,181,0.1)]">
              <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
              <p className="mt-2 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Categories"
          title="Curated by style and age"
          description="A premium edit for heels, sandals, flats, and kids footwear with a visually elegant browsing flow."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="new-arrivals">
        <SectionHeading eyebrow="New Arrivals" title="Fresh drops with boutique energy" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-[28rem] rounded-[32px] border border-black/5 bg-white/70 shadow-[0_20px_70px_rgba(15,79,181,0.08)]" />
            ))
          ) : products.length ? (
            products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <div className="col-span-full rounded-[32px] border border-dashed border-black/10 bg-white p-8 text-center text-foreground/70">
              No product rows were returned from Google Sheets yet.
            </div>
          )}
        </div>
      </section>

      <section className="bg-white/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Trending Collection"
            title="The edit everyone is saving"
            description="A mix of elevated heels, everyday flats, and playful kids styles that feel modern and premium."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-[28rem] rounded-[32px] border border-black/5 bg-white/70 shadow-[0_20px_70px_rgba(15,79,181,0.08)]" />
              ))
            ) : trending.length ? (
              trending.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-black/10 bg-white p-8 text-center text-foreground/70">
                No trending products found in Google Sheets.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Best Sellers" title="Trusted by shoppers who value style" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] bg-foreground p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">Why KB Collection</p>
            <div className="mt-8 space-y-5">
              {brandHighlights.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-[24px] bg-white/10 p-4">
                  <Star className="mt-1 h-4 w-4 fill-current text-brand" />
                  <p className="text-sm leading-7 text-white/75">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-[28rem] rounded-[32px] border border-black/5 bg-white/70 shadow-[0_20px_70px_rgba(15,79,181,0.08)]" />
              ))
            ) : bestSellers.length ? (
              bestSellers.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-white/20 p-8 text-white/75">
                Best sellers will appear once your Google Sheet has product rows.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[36px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)] lg:grid-cols-2">
          <div className="rounded-[30px] bg-brand p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">Promotional Banner</p>
            <h3 className="mt-4 font-display text-4xl font-semibold">Step into the blue edit.</h3>
            <p className="mt-4 max-w-xl text-white/75">
              Premium footwear, responsive browsing, and a boutique-first experience built around the KB logo identity.
            </p>
            <Link href="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand">
              Browse collection <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-surface-strong p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Luxury</p>
              <p className="mt-4 text-xl font-semibold">Elegant materials and polished finishes.</p>
            </div>
            <div className="rounded-[28px] bg-surface-strong p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Responsive</p>
              <p className="mt-4 text-xl font-semibold">Designed to feel effortless on mobile and desktop.</p>
            </div>
            <div className="rounded-[28px] bg-surface-strong p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Commerce</p>
              <p className="mt-4 text-xl font-semibold">Cart, checkout, and order tracking flow ready.</p>
            </div>
            <div className="rounded-[28px] bg-surface-strong p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Backend</p>
              <p className="mt-4 text-xl font-semibold">Google Sheets and Apps Script integration included.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Flash Sale" title="Limited-time pricing on select favourites" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.length ? (
              featured.map((product) => (
                <div key={product.id} className="rounded-[30px] bg-foreground p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Sale pick</p>
                  <h3 className="mt-4 text-2xl font-semibold">{product.name}</h3>
                  <p className="mt-2 text-sm text-white/70">{product.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/50 line-through">${product.price}</p>
                      <p className="text-3xl font-semibold">${product.discountPrice ?? product.price}</p>
                    </div>
                    <Link href={`/product/${product.slug}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-foreground">
                      View
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-black/10 bg-white p-8 text-center text-foreground/70">
                Flash sale cards will appear once live products with discounts are present in Google Sheets.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Customer Testimonials" title="Premium feel, confirmed by shoppers" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Instagram Gallery" title="Boutique visuals with social energy" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {instagramShots.map((shot) => (
            <InstagramCard key={shot.id} shot={shot} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <NewsletterCard />
      </section>
    </div>
  );
}
