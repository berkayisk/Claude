import { urunler } from "@/lib/veri";
import { SayfaBasi } from "@/components/SayfaBasi";
import { Fiyat } from "@/components/Fiyat";
import { SatinAl } from "@/components/SatinAl";

export const metadata = { title: "Hazır İçerik Paketleri" };
export const revalidate = 300;

export default async function HazirIcerik() {
  const liste = await urunler(["icerik"]);
  const kategoriler = [...new Set(liste.map((u) => u.category ?? "Diğer"))];
  return (
    <>
      <SayfaBasi
        ust="Hazır içerik paketleri"
        baslik={<>İndir, <span className="vurgu">paylaş</span></>}
        metin="Kategorine göre hazırlanmış Reels, kaydırmalı post ve story dizileri. Her içerik açıklama metni, hashtag ve paylaşım günüyle gelir. Markalı pakette logon ve numaran her içeriğe yerleşir."
      />
      {kategoriler.map((k) => (
        <section key={k} className="border-b border-cizgi py-16">
          <div className="wrap">
            <h2 className="baslik text-4xl sm:text-5xl">{k} Hazır İçerik Paketi</h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {liste.filter((u) => (u.category ?? "Diğer") === k).map((u) => (
                <div key={u.slug} className={`kart flex flex-col p-7 ${u.price_note === "aylık" && !u.slug.endsWith("markali") ? "ring-2 ring-murekkep" : ""}`}>
                  <h3 className="text-lg font-semibold">{u.title.split("·")[1]?.trim() ?? u.title}</h3>
                  <p className="text-sm text-soluk">{u.tagline}</p>
                  <div className="mt-4"><Fiyat fiyat={u.price} not={u.price_note} /></div>
                  <ul className="mt-5 space-y-2 text-sm">
                    {u.bullets.map((b) => <li key={b} className="flex gap-2"><span className="text-yesil" aria-hidden>✓</span>{b}</li>)}
                  </ul>
                  <div className="mt-auto pt-6"><SatinAl urun={u} metin="Paketi al" /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
