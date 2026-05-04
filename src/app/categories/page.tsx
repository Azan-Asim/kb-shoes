import { CategoryCard, SectionHeading } from "@/components/site";
import { categories } from "@/data/catalog";
import { getProducts } from "@/services/googleSheets";

export const revalidate = 300;

export default async function CategoriesPage() {
  const products = await getProducts();
  const categoryCounts = new Map<string, number>();

  products.forEach((product) => {
    categoryCounts.set(product.category, (categoryCounts.get(product.category) ?? 0) + 1);
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Categories"
        title="Elegant navigation by style, comfort, and age"
        description="Organized for a smooth boutique shopping experience across ladies and kids footwear."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <div id={category.slug} key={category.slug}>
            <CategoryCard category={{ ...category, productCount: categoryCounts.get(category.name) ?? 0 }} />
          </div>
        ))}
      </div>
    </div>
  );
}