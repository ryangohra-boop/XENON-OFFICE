import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductsByCategory } from "@/lib/catalog";
import type { ProductCategory } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

const titles: Record<ProductCategory, string> = {
  top: "Tops",
  bottom: "Bottoms",
  outerwear: "Outerwear",
  accessory: "Accessories",
};

type Props = {
  params: Promise<{ category: string }>;
};

export default async function ShopCategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = category as ProductCategory;
  if (!(cat in titles)) notFound();

  const items = getProductsByCategory(cat);

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-sm text-zinc-600">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / <span className="text-zinc-900">{titles[cat]}</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          {titles[cat]}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Browse the full selection (photos can be added later).
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {items.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
              No items yet in this category.
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

