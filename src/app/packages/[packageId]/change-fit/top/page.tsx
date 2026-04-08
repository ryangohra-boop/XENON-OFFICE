import Link from "next/link";
import { notFound } from "next/navigation";
import { getAlternativeTopsForPackage } from "@/lib/catalog";
import { formatSgd } from "@/lib/money";

function formatCm(v?: number) {
  if (typeof v !== "number") return "—";
  return `${v} cm`;
}

type Props = {
  params: Promise<{ packageId: string }>;
};

export default async function ChangeTopFitPage({ params }: Props) {
  const { packageId } = await params;
  const data = getAlternativeTopsForPackage(packageId);
  if (!data) notFound();

  const { pkg, baseTop, alternatives, themeTags } = data;

  return (
    <main className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-sm text-zinc-600">
          <Link href={`/packages/${pkg.id}`} className="hover:underline">
            {pkg.name}
          </Link>{" "}
          / <span className="text-zinc-900">Change fit (Top)</span>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Alternative tops
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              Pick a top that matches the theme, then we’ll bring you back to the
              package with it selected.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Theme tags
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {themeTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-5">
            <p className="text-sm font-semibold text-zinc-900">Current top</p>
            <p className="mt-2 font-semibold text-zinc-900">{baseTop.name}</p>
            <p className="mt-1 text-sm text-zinc-600">
              {formatSgd(baseTop.priceSgd)}
            </p>
            <Link
              href={`/packages/${pkg.id}`}
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              Back to package
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {alternatives.map((p) => (
            <Link
              key={p.id}
              href={`/packages/${pkg.id}?top=${encodeURIComponent(p.id)}`}
              className="rounded-3xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
            >
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
                {p.imageUrl ? (
                  // Using <img> for MVP; later you can swap to next/image when images are finalized.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <div className="text-center">
                      <div className="text-sm font-semibold text-zinc-700">
                        Image coming soon
                      </div>
                      <div className="mt-1 text-xs text-zinc-500">
                        (you’ll add Taobao photos later)
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-lg font-semibold text-zinc-900">{p.name}</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900">
                {formatSgd(p.priceSgd)}
              </p>

              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Sizing (quick view)
                </p>
                {p.topSizeChart?.[1] ? (
                  <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-zinc-700">
                    <div className="font-semibold text-zinc-900">
                      {p.topSizeChart[1].sizeLabel}
                    </div>
                    <div className="text-right text-xs text-zinc-500">
                      sample size
                    </div>
                    <div>Shoulder</div>
                    <div className="text-right">
                      {formatCm(p.topSizeChart[1].shoulderCm)}
                    </div>
                    <div>Chest</div>
                    <div className="text-right">
                      {formatCm(p.topSizeChart[1].chestCm)}
                    </div>
                    <div>Length</div>
                    <div className="text-right">
                      {formatCm(p.topSizeChart[1].lengthCm)}
                    </div>
                  </div>
                ) : p.topSizeChart?.[0] ? (
                  <div className="mt-2 text-sm text-zinc-700">
                    {p.topSizeChart[0].sizeLabel}: shoulder{" "}
                    {formatCm(p.topSizeChart[0].shoulderCm)}, chest{" "}
                    {formatCm(p.topSizeChart[0].chestCm)}, length{" "}
                    {formatCm(p.topSizeChart[0].lengthCm)}
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-zinc-600">
                    Size chart not added yet.
                  </div>
                )}

                {p.topSizeChart?.length ? (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-zinc-900">
                      View full size chart
                    </summary>
                    <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200">
                      <table className="w-full text-sm">
                        <thead className="bg-zinc-50 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500">
                          <tr>
                            <th className="px-3 py-2">Size</th>
                            <th className="px-3 py-2">Shoulder</th>
                            <th className="px-3 py-2">Chest</th>
                            <th className="px-3 py-2">Length</th>
                            <th className="px-3 py-2">Sleeve</th>
                          </tr>
                        </thead>
                        <tbody>
                          {p.topSizeChart.map((r) => (
                            <tr
                              key={r.sizeLabel}
                              className="border-t border-zinc-200"
                            >
                              <td className="px-3 py-2 font-semibold text-zinc-900">
                                {r.sizeLabel}
                              </td>
                              <td className="px-3 py-2 text-zinc-700">
                                {formatCm(r.shoulderCm)}
                              </td>
                              <td className="px-3 py-2 text-zinc-700">
                                {formatCm(r.chestCm)}
                              </td>
                              <td className="px-3 py-2 text-zinc-700">
                                {formatCm(r.lengthCm)}
                              </td>
                              <td className="px-3 py-2 text-zinc-700">
                                {formatCm(r.sleeveCm)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>
                ) : null}
              </div>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Tags
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 text-sm font-semibold text-zinc-900">
                Choose this top →
              </div>
            </Link>
          ))}
          {alternatives.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
              No alternative tops yet.
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

