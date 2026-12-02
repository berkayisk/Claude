import Link from "next/link";
import { SITE } from "@/lib/site";
import { HUKUKI_SAYFALAR } from "@/lib/hukuki";

export function Alt() {
  return (
    <footer className="bg-murekkep text-white/80">
      <div className="wrap grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="baslik text-3xl text-white">Etkileşim Sihirbazı</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{SITE.aciklama}</p>
          <p className="mt-5 text-sm">
            <a href={SITE.instagram} className="alt-cizgi text-sari" target="_blank" rel="noreferrer">@etkilesimsihirbazi</a>
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Ürünler</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="alt-cizgi" href="/merdiven">Satış Merdiveni</Link></li>
            <li><Link className="alt-cizgi" href="/atolyeler">Atölyeler</Link></li>
            <li><Link className="alt-cizgi" href="/hazir-icerik">Hazır içerik paketleri</Link></li>
            <li><Link className="alt-cizgi" href="/hizmetler">Sosyal medya yönetimi</Link></li>
            <li><Link className="alt-cizgi" href="/lig">Merdiven Ligi</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Sözleşmeler</p>
          <ul className="space-y-2 text-sm">
            {HUKUKI_SAYFALAR.map((s) => (
              <li key={s.slug}><Link className="alt-cizgi" href={`/hukuki/${s.slug}`}>{s.baslik}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.sirket.unvan}</p>
          <p>{SITE.sirket.adres}</p>
        </div>
      </div>
    </footer>
  );
}
