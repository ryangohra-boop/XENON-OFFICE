import { looks } from "@/lib/looks";
import { LookCard } from "@/components/LookCard";

export default function CatalogPage() {
  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Catalogue
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Different fits and looks from our models (photos coming soon).
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {looks.map((look) => (
            <LookCard key={look.id} look={look} />
          ))}
        </div>
      </div>
    </main>
  );
}

