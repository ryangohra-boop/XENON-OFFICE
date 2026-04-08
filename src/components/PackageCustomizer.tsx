"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Package, Product } from "@/lib/types";
import { formatSgd } from "@/lib/money";
import { useCart } from "@/lib/cart";

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (crypto as any).randomUUID();
  }
  return `id_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

export function PackageCustomizer({
  pkg,
  baseTop,
  baseBottom,
  allTops,
  allBottoms,
  initialTopId,
  initialBottomId,
}: {
  pkg: Package;
  baseTop: Product;
  baseBottom: Product;
  allTops: Product[];
  allBottoms: Product[];
  initialTopId?: string;
  initialBottomId?: string;
}) {
  const { addItem } = useCart();

  const [topId, setTopId] = useState<string>(initialTopId ?? baseTop.id);
  const [bottomId, setBottomId] = useState<string>(
    initialBottomId ?? baseBottom.id,
  );

  const selectedTop = useMemo(
    () => allTops.find((p) => p.id === topId) ?? baseTop,
    [allTops, baseTop, topId],
  );
  const selectedBottom = useMemo(
    () => allBottoms.find((p) => p.id === bottomId) ?? baseBottom,
    [allBottoms, baseBottom, bottomId],
  );

  const total = pkg.basePriceSgd;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-zinc-900">Your package</p>
            <p className="mt-1 text-sm text-zinc-600">
              Swap the top/bottom anytime before checkout.
            </p>
          </div>
          <div className="rounded-full bg-zinc-900 px-3 py-1 text-sm font-semibold text-white">
            {formatSgd(total)}
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          <div className="rounded-xl border border-zinc-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Top
            </p>
            <p className="mt-1 font-semibold text-zinc-900">
              {selectedTop.name}
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              {formatSgd(selectedTop.priceSgd)}
            </p>
            <div className="mt-3">
              <Link
                href={`/packages/${pkg.id}/change-fit/top`}
                className="text-sm font-semibold text-zinc-900 hover:underline"
              >
                Change fit →
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Bottom
            </p>
            <p className="mt-1 font-semibold text-zinc-900">
              {selectedBottom.name}
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              {formatSgd(selectedBottom.priceSgd)}
            </p>
          </div>
        </div>

        <button
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
          onClick={() => {
            addItem({
              id: makeId(),
              packageId: pkg.id,
              occasion: pkg.occasion,
              packageName: pkg.name,
              selectedTopId: selectedTop.id,
              selectedBottomId: selectedBottom.id,
              priceSgd: total,
            });
          }}
        >
          Add to cart
        </button>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <p className="text-sm font-medium text-zinc-900">Swap items</p>
        <p className="mt-1 text-sm text-zinc-600">
          For MVP we keep the package price fixed; later we can add price
          differences.
        </p>

        <div className="mt-5 grid gap-5">
          <div>
            <label className="text-sm font-semibold text-zinc-900">
              Choose a top
            </label>
            <select
              className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-3 text-sm"
              value={topId}
              onChange={(e) => setTopId(e.target.value)}
            >
              {allTops.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {formatSgd(p.priceSgd)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-zinc-900">
              Choose a bottom
            </label>
            <select
              className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-3 text-sm"
              value={bottomId}
              onChange={(e) => setBottomId(e.target.value)}
            >
              {allBottoms.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {formatSgd(p.priceSgd)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

