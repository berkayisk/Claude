import Link from "next/link";
import { urunler, mufredat } from "@/lib/veri";
import { SayfaBasi } from "@/components/SayfaBasi";
import { Fiyat } from "@/components/Fiyat";
import { tl } from "@/lib/site";

export const metadata = { title: "Satış Merdiveni" };
export const revalidate = 300;

export default async function Merdiven() {
  const tum = await urunler(["merdiven", "paket"]);
  const basamaklar = tum.filter((u) => u.kind === "merdiven");
  const paket = tum.find((u) => u.kind === "paket");
  const mufredatlar = await Promise.all(basamaklar.map((b) => mufredat(b.id, b.slug)));

  return (
    <>
      <SayfaBasi
        ust="Satış Merdiveni"
        baslik={<>Vitrin, reklam, <span className="vurgu">sistem</span></>}
        metin="Üç basamaklı video eğitim. Her basamağın sonunda elinde çalışan bir şey olur: önce kurulu hesaplar ve ilk sipariş, sonra kârlı bir reklam, en sonda kendi kendine dönen bir satış sistemi."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/egitim/ilk-basamak" className="btn-ana">İlk Basamak ile başla</Link>
          {paket && <Link href="/egitim/merdiven-paketi" className="btn-cizgi">Üçü birden {tl(paket.price)}</Link>}
        </div>
      </SayfaBasi>

      <section className="py-16 lg:py-24">
        <div className="wrap space-y-6">
          {basamaklar.map((b, i) => {
            const mods = mufredatlar[i];
            const ders = mods.reduce((t, m) => t + m.lessons.length, 0);
            return (
              <article key={b.slug} className="kart grid gap-8 p-7 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
                <div className="flex flex-col">
                  <p className="ust-etiket">{i + 1}. basamak · {ders} ders · {mods.length} modül</p>
                  <h2 className="baslik mt-3 text-5xl">{b.title}</h2>
                  <p className="mt-2 text-lg font-medium">{b.tagline}</p>
                  <p className="mt-4 leading-relaxed text-soluk">{b.description}</p>
                  <div className="mt-6"><Fiyat fiyat={b.price} eski={b.old_price} not={b.price_note} buyuk /></div>
                  <div className="mt-6"><Link href={`/egitim/${b.slug}`} className="btn-ana">{b.title} içeriğini gör</Link></div>
                </div>
                <ol className="grid content-start gap-x-6 sm:grid-cols-2">
                  {mods.map((m, j) => (
                    <li key={m.id} className="flex gap-3 border-b border-cizgi py-3 text-sm">
                      <span className="baslik w-5 text-base text-soluk">{j}</span>
                      <span><span className="font-semibold">{m.title}</span><span className="text-soluk"> · {m.lessons.length} ders</span></span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
          {paket && (
            <article className="flex flex-col gap-6 rounded-2xl bg-murekkep p-8 text-white lg:flex-row lg:items-center lg:justify-between lg:p-10">
              <div>
                <h2 className="baslik text-4xl">{paket.title}</h2>
                <p className="mt-2 max-w-xl text-white/70">{paket.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <p className="flex items-baseline gap-2"><s className="text-white/50">{tl(paket.old_price)}</s><span className="baslik text-5xl text-sari">{tl(paket.price)}</span></p>
                <Link href="/egitim/merdiven-paketi" className="btn-sari">Paketi incele</Link>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
