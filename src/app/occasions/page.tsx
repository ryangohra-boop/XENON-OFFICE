import Link from "next/link";
import { occasions } from "@/lib/catalog";

export default function OccasionsPage() {
  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Packages
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Choose a vibe and start from a curated base fit.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map((o) => (
            <Link
              key={o.id}
              href={`/occasions/${o.id}`}
              className="rounded-3xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
            >
              <p className="text-lg font-semibold text-zinc-900">{o.label}</p>
              <p className="mt-2 text-sm text-zinc-600">{o.blurb}</p>
              <div className="mt-4 text-sm font-semibold text-zinc-900">
                View packages →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

