import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span
            className="grid size-9 place-items-center rounded-xl bg-zinc-900 text-sm font-medium tracking-wide text-white"
            style={{ fontFamily: "var(--font-logo), system-ui, sans-serif" }}
          >
            FX
          </span>
          <div className="leading-tight">
            <div
              className="text-sm font-semibold tracking-wide text-zinc-900"
              style={{ fontFamily: "var(--font-logo), system-ui, sans-serif" }}
            >
              XENON
            </div>
            <div className="text-xs text-zinc-600">
              Finding your best fit
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Homepage
          </Link>
          <Link
            href="/occasions"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Packages
          </Link>
          <Link
            href="/catalog"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Catalogue
          </Link>
          <Link
            href="/shop/top"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Tops
          </Link>
          <Link
            href="/shop/bottom"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Bottoms
          </Link>
          <Link
            href="/shop/accessory"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Accessories
          </Link>
          <Link
            href="/cart"
            className="rounded-lg px-3 py-2 font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          >
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}

