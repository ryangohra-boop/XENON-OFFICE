"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCart } from "@/lib/cart";
import { formatSgd } from "@/lib/money";
import { getProduct } from "@/lib/catalog";

export default function CartPage() {
  const { items, removeItem, clear } = useCart();

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.priceSgd, 0),
    [items],
  );

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Cart
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              This is a mock cart (no checkout yet).
            </p>
          </div>
          {items.length > 0 ? (
            <button
              onClick={clear}
              className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid gap-4">
              {items.map((i) => {
                const top = getProduct(i.selectedTopId);
                const bottom = getProduct(i.selectedBottomId);
                return (
                  <div
                    key={i.id}
                    className="rounded-3xl border border-zinc-200 bg-white p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-zinc-900">
                          {i.packageName}
                        </p>
                        <p className="mt-1 text-sm text-zinc-600">
                          Top: {top?.name ?? i.selectedTopId} · Bottom:{" "}
                          {bottom?.name ?? i.selectedBottomId}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-sm font-semibold text-zinc-900">
                          {formatSgd(i.priceSgd)}
                        </div>
                        <button
                          onClick={() => removeItem(i.id)}
                          className="mt-2 text-sm font-semibold text-zinc-700 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {items.length === 0 ? (
                <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
                  Your cart is empty. Start from{" "}
                  <Link href="/occasions" className="font-semibold hover:underline">
                    occasions
                  </Link>
                  .
                </div>
              ) : null}
            </div>
          </div>

          <aside className="rounded-3xl border border-zinc-200 bg-white p-5">
            <p className="text-sm font-semibold text-zinc-900">Summary</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-zinc-600">Items</span>
              <span className="font-semibold text-zinc-900">{items.length}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-zinc-600">Total</span>
              <span className="font-semibold text-zinc-900">
                {formatSgd(total)}
              </span>
            </div>

            <button
              disabled
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-600"
              title="Checkout will be added next"
            >
              Checkout (next)
            </button>

            <Link
              href="/occasions"
              className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              Add another package
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

