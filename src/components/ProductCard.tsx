import type { Product } from "@/lib/types";
import { formatSgd } from "@/lib/money";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <div className="text-center">
              <div className="text-sm font-semibold text-zinc-700">
                Image coming soon
              </div>
              <div className="mt-1 text-xs text-zinc-500">(add later)</div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <p className="text-lg font-semibold text-zinc-900">{product.name}</p>
          <p className="shrink-0 text-sm font-semibold text-zinc-900">
            {formatSgd(product.priceSgd)}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.tags.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

