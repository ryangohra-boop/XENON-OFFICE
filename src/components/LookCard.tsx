import Link from "next/link";
import type { Look } from "@/lib/looks";

export function LookCard({ look }: { look: Look }) {
  return (
    <Link
      href="/catalog"
      className="group rounded-3xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
        {look.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={look.imageUrl}
            alt={look.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <div className="text-center">
              <div className="text-sm font-semibold text-zinc-700">
                Model photo coming soon
              </div>
              <div className="mt-1 text-xs text-zinc-500">
                (you’ll upload later)
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="text-lg font-semibold text-zinc-900">{look.title}</p>
        <p className="mt-1 text-sm text-zinc-600">{look.vibe}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {look.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 text-sm font-semibold text-zinc-900 group-hover:underline">
          View in catalogue →
        </div>
      </div>
    </Link>
  );
}

