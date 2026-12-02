import type { Metadata, Viewport } from "next";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Ust } from "@/components/Ust";
import { Alt } from "@/components/Alt";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.ad} · Stoksuz satıcılar için sosyal medya eğitimi`, template: `%s · ${SITE.ad}` },
  description: SITE.aciklama,
  openGraph: { title: SITE.ad, description: SITE.aciklama, locale: "tr_TR", type: "website", images: ["/img/ekip.webp"] },
};

export const viewport: Viewport = { themeColor: "#141414" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-dvh font-sans antialiased">
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-sari focus:px-4 focus:py-2 focus:font-semibold">
          İçeriğe geç
        </a>
        <Ust />
        <main id="icerik">{children}</main>
        <Alt />
      </body>
    </html>
  );
}
