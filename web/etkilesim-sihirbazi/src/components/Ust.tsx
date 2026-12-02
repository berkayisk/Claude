import Link from "next/link";
import Image from "next/image";
import { oturum } from "@/lib/oturum";

const LINKLER = [
  { href: "/merdiven", ad: "Satış Merdiveni" },
  { href: "/atolyeler", ad: "Atölyeler" },
  { href: "/hazir-icerik", ad: "Hazır İçerik" },
  { href: "/hizmetler", ad: "Hizmetler" },
  { href: "/lig", ad: "Merdiven Ligi" },
];

export async function Ust() {
  const { profil } = await oturum();
  return (
    <header className="sticky top-0 z-40 border-b border-cizgi/80 bg-zemin/95 backdrop-saturate-150">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Etkileşim Sihirbazı ana sayfa">
          <Image src="/icon.png" alt="" width={36} height={36} className="rounded-full" />
          <span className="baslik text-lg">Etkileşim Sihirbazı</span>
        </Link>
        <nav aria-label="Ana menü" className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {LINKLER.map((l) => (
            <Link key={l.href} href={l.href} className="alt-cizgi py-1">{l.ad}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {profil?.role === "admin" && <Link href="/yonetim" className="btn-cizgi btn-kucuk">Yönetim</Link>}
          {profil ? (
            <Link href="/panel" className="btn-ana btn-kucuk">Panelim</Link>
          ) : (
            <>
              <Link href="/giris" className="btn-cizgi btn-kucuk">Giriş yap</Link>
              <Link href="/merdiven" className="btn-ana btn-kucuk">Eğitime başla</Link>
            </>
          )}
        </div>
        <details className="group lg:hidden">
          <summary className="btn-cizgi btn-kucuk list-none [&::-webkit-details-marker]:hidden" aria-label="Menüyü aç">
            <span className="group-open:hidden">Menü</span>
            <span className="hidden group-open:inline">Kapat</span>
          </summary>
          <div className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-zemin">
            <nav aria-label="Mobil menü" className="wrap flex flex-col py-6">
              {LINKLER.map((l) => (
                <Link key={l.href} href={l.href} className="baslik border-b border-cizgi py-4 text-3xl">{l.ad}</Link>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                {profil?.role === "admin" && <Link href="/yonetim" className="btn-cizgi">Yönetim</Link>}
                {profil ? (
                  <Link href="/panel" className="btn-ana">Panelim</Link>
                ) : (
                  <>
                    <Link href="/merdiven" className="btn-ana">Eğitime başla</Link>
                    <Link href="/giris" className="btn-cizgi">Giriş yap</Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
