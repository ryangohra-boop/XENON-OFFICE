import Link from "next/link";
import { notFound } from "next/navigation";
import { getPackage, getProduct, getProductsByCategory } from "@/lib/catalog";
import { PackageCustomizer } from "@/components/PackageCustomizer";
import { formatSgd } from "@/lib/money";

type Props = {
  params: Promise<{ packageId: string }>;
  searchParams?: Promise<{ top?: string; bottom?: string }>;
};

export default async function PackageDetailPage({ params, searchParams }: Props) {
  const { packageId } = await params;
  const sp = (await searchParams) ?? {};
  const pkg = getPackage(packageId);
  if (!pkg) notFound();

  const baseTop = getProduct(pkg.baseTopId);
  const baseBottom = getProduct(pkg.baseBottomId);
  if (!baseTop || !baseBottom) notFound();

  const allTops = getProductsByCategory("top");
  const allBottoms = getProductsByCategory("bottom");

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-sm text-zinc-600">
          <Link href="/occasions" className="hover:underline">
            Packages
          </Link>{" "}
          /{" "}
          <Link href={`/occasions/${pkg.occasion}`} className="hover:underline">
            {pkg.occasion}
          </Link>{" "}
          / <span className="text-zinc-900">{pkg.name}</span>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              {pkg.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              {pkg.description}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Base package
            </div>
            <div className="mt-1 text-lg font-semibold text-zinc-900">
              {formatSgd(pkg.basePriceSgd)}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <PackageCustomizer
            pkg={pkg}
            baseTop={baseTop}
            baseBottom={baseBottom}
            allTops={allTops}
            allBottoms={allBottoms}
            initialTopId={sp.top}
            initialBottomId={sp.bottom}
          />
        </div>
      </div>
    </main>
  );
}

