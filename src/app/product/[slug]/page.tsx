import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductActions, ProductCard, SectionHeading } from "@/components/site";
import { testimonials } from "@/data/catalog";
import { getProducts } from "@/services/googleSheets";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const products = await getProducts();
  const product = products.find((entry) => entry.slug === params.slug);
  if (!product) notFound();

  const related = products.filter((entry) => entry.category === product.category && entry.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Product Details" title={product.name} description={product.description} />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-[34px] bg-white shadow-[0_20px_70px_rgba(15,79,181,0.08)] aspect-[4/5]">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {product.images.slice(1).map((image) => (
              <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
                <Image src={image} alt={product.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">{product.category}</p>
            <h1 className="mt-3 text-4xl font-semibold">{product.name}</h1>
            <p className="mt-4 text-foreground/70 leading-7">{product.description}</p>
            <div className="mt-5 flex items-center gap-4">
              <p className="text-3xl font-semibold">${product.discountPrice ?? product.price}</p>
              {product.discountPrice ? <p className="text-lg text-foreground/50 line-through">${product.price}</p> : null}
            </div>
          </div>

          <ProductActions product={product} />

          <div className="rounded-[34px] bg-foreground p-6 text-white">
            <h2 className="text-2xl font-semibold">Reviews</h2>
            <div className="mt-5 space-y-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="rounded-[24px] bg-white/10 p-4">
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="mt-2 text-sm text-white/75">{testimonial.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {related.length ? (
        <div className="mt-16">
          <SectionHeading eyebrow="Related Products" title="Complete the look" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}