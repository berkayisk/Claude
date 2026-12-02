import Link from "next/link";
import { notFound } from "next/navigation";
import { urun, urunler, mufredat } from "@/lib/veri";
import { Fiyat } from "@/components/Fiyat";
import { SatinAl } from "@/components/SatinAl";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const u = await urun((await params).slug);
  return { title: u?.title ?? "Eğitim", description: u?.tagline };
}

export default async function EgitimSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = await urun(slug);
  if (!u) notFound();
  const mods = await mufredat(u.id, u.slug);
  const ders = mods.reduce((t, m) => t + m.lessons.length, 0);
  const merdiven = u.kind === "merdiven" ? await urunler(["merdiven"]) : [];
  const sonraki = merdiven.find((m) => m.level === (u.level ?? 0) + 1);
  const geri = u.kind === "icerik" ? "/hazir-icerik" : u.kind === "atolye" ? "/atolyeler" : u.kind === "hizmet" ? "/hizmetler" : "/merdiven";

  return (
    <>
      <section className="border-b border-cizgi">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div className="giris-anim">
            <Link href={geri} className="alt-cizgi text-sm text-soluk">← Geri</Link>
            <h1 className="baslik mt-4 text-[clamp(2.75rem,7vw,5.5rem)]">{u.title}</h1>
            <p className="mt-2 text-xl font-medium">{u.tagline}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">{u.description}</p>
            {ders > 0 && <p className="mt-5 text-sm font-medium">{mods.length} modül · {ders} kısa ders{u.has_league ? " · 4 haftalık Merdiven Ligi" : ""}</p>}
          </div>
          <aside className="giris-anim-2 kart h-fit p-7 lg:sticky lg:top-24">
            <Fiyat fiyat={u.price} eski={u.old_price} not={u.price_note} buyuk />
            <ul className="mt-5 space-y-2 text-sm">
              {u.bullets.map((b) => <li key={b} className="flex gap-2"><span className="text-yesil" aria-hidden>✓</span>{b}</li>)}
            </ul>
            <div className="mt-6"><SatinAl urun={u} /></div>
          </aside>
        </div>
      </section>

      {mods.length > 0 && (
        <section className="border-b border-cizgi py-16 lg:py-20">
          <div className="wrap">
            <h2 className="baslik text-4xl sm:text-5xl">Müfredat</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {mods.map((m, i) => (
                <div key={m.id} className="kart p-6">
                  <p className="ust-etiket">Modül {i}</p>
                  <h3 className="mt-1 text-lg font-semibold">{m.title}</h3>
                  <ol className="mt-3 space-y-1.5 text-sm text-soluk">
                    {m.lessons.map((l) => <li key={l.id} className="flex gap-2"><span aria-hidden>▸</span>{l.title}</li>)}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {u.has_league && (
        <section className="border-b border-cizgi bg-murekkep py-16 text-white">
          <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="baslik text-4xl">Merdiven Ligi dahil</h2>
              <p className="mt-3 text-white/75">Ödevlerini zamanında teslim et, dersleri izle, puan topla. Dönemin birincisi {sonraki ? `${sonraki.title}'i` : "bir sonraki basamağı"} ücretsiz alır.</p>
            </div>
            <Link href="/lig" className="btn-sari">Sıralamayı gör</Link>
          </div>
        </section>
      )}

      {sonraki && (
        <section className="py-16">
          <div className="wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg"><span className="text-soluk">Sonraki basamak:</span> <strong>{sonraki.title}</strong>, {sonraki.tagline.toLowerCase()}.</p>
            <Link href={`/egitim/${sonraki.slug}`} className="btn-cizgi">{sonraki.title}&apos;e bak</Link>
          </div>
        </section>
      )}
    </>
  );
}
