import type { Metadata } from "next";
import { JetBrains_Mono, Playfair_Display, Quicksand } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { CartProvider } from "@/lib/cart";

const playfair = Playfair_Display({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const logoSoft = Quicksand({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "XENON",
  description: "Occasion-based fit packages with smart swaps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jetbrainsMono.variable} ${logoSoft.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
        </CartProvider>
        <footer className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-zinc-600">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium text-zinc-900">XENON</p>
              <p>Built for occasion-based fit packages.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
