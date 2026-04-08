import Link from "next/link";
import { notFound } from "next/navigation";
import { occasions, getPackagesByOccasion } from "@/lib/catalog";
import type { OccasionId } from "@/lib/types";
import { formatSgd } from "@/lib/money";

type Props = {
  params: Promise<{ occasion: OccasionId }>;
};

export default async function OccasionDetailPage({ params }: Props) {
  const { occasion } = await params;
  const occ = occasions.find((o) => o.id === occasion);
  if (!occ) notFound();

  const pkgs = getPackagesByOccasion(occasion);

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-2">
          <div className="text-sm text-zinc-600">
            <Link href="/occasions" className="hover:underline">
              Packages
            </Link>{" "}
            / <span className="text-zinc-900">{occ.label}</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {occ.label} packages
          </h1>
          <p className="text-sm text-zinc-600">{occ.blurb}</p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {pkgs.map((p) => (
            <Link
              key={p.id}
              href={`/packages/${p.id}`}
              className="rounded-3xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-zinc-900">
                    {p.name}
                  </p>
                  <p className="mt-2 text-sm text-zinc-600">{p.description}</p>
                </div>
                <div className="shrink-0 rounded-full bg-zinc-900 px-3 py-1 text-sm font-semibold text-white">
                  {formatSgd(p.basePriceSgd)}
                </div>
              </div>

              <div className="mt-4 text-sm font-semibold text-zinc-900">
                Customize & add to cart →
              </div>
            </Link>
          ))}
          {pkgs.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600">
              No packages yet for this occasion.
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

