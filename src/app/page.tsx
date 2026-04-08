import Link from "next/link";
import { occasions } from "@/lib/catalog";
import { looks } from "@/lib/looks";
import { LookCard } from "@/components/LookCard";

export default function Home() {
  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Creating the creative, with our fits for any occasion.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600">
              Pick an occasion. Get a clean base fit. Swap tops and bottoms from
              categories until it feels like you.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/occasions"
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900/80 px-3.5 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Browse packages
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
              >
                View cart
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-8 lg:col-span-8">
            <p className="text-base font-semibold text-zinc-900">
              Popular occasions
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {occasions.slice(0, 4).map((o) => (
                <Link
                  key={o.id}
                  href={`/occasions/${o.id}`}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
                >
                  <p className="text-lg font-semibold text-zinc-900">
                    {o.label}
                  </p>
                  <p className="mt-2 text-sm text-zinc-600">{o.blurb}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link
                href="/occasions"
                className="text-sm font-semibold text-zinc-900 hover:underline"
              >
                See all occasion packages →
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                Catalogue
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Different fits and looks from our models (photos coming soon).
              </p>
            </div>
            <Link
              href="/catalog"
              className="text-sm font-semibold text-zinc-900 hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {looks.slice(0, 3).map((look) => (
              <LookCard key={look.id} look={look} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                Shop by category
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Explore tops, bottoms, and accessories separately.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Link
              href="/shop/top"
              className="rounded-3xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
            >
              <p className="text-lg font-semibold text-zinc-900">Tops</p>
              <p className="mt-2 text-sm text-zinc-600">
                Tees, shirts, knits, quarter-zips.
              </p>
              <div className="mt-4 text-sm font-semibold text-zinc-900">
                Browse tops →
              </div>
            </Link>
            <Link
              href="/shop/bottom"
              className="rounded-3xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
            >
              <p className="text-lg font-semibold text-zinc-900">Bottoms</p>
              <p className="mt-2 text-sm text-zinc-600">
                Jeans, chinos, trousers.
              </p>
              <div className="mt-4 text-sm font-semibold text-zinc-900">
                Browse bottoms →
              </div>
            </Link>
            <Link
              href="/shop/accessory"
              className="rounded-3xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
            >
              <p className="text-lg font-semibold text-zinc-900">Accessories</p>
              <p className="mt-2 text-sm text-zinc-600">
                Belts, bags, jewelry.
              </p>
              <div className="mt-4 text-sm font-semibold text-zinc-900">
                Browse accessories →
              </div>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
