import { urunler } from "@/lib/veri";
import { SayfaBasi } from "@/components/SayfaBasi";
import { TalepFormu } from "./TalepFormu";

export const metadata = { title: "Sosyal Medya Yönetimi" };
export const revalidate = 300;

export default async function Hizmetler() {
  const liste = await urunler(["hizmet"]);
  return (
    <>
      <SayfaBasi ust="Hizmetler" baslik={<>Hesabını <span className="vurgu">biz</span> yönetelim</>} metin="Öğrenmek yerine işi bize bırakmak isteyenler için. Hesabına bakıp sana özel bir teklif hazırlıyoruz." />
      <section className="border-b border-cizgi py-16">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {liste.map((h) => (
            <div key={h.slug} className="kart p-7">
              <h2 className="text-xl font-semibold">{h.title}</h2>
              <p className="mt-1 text-sm text-soluk">{h.description}</p>
              <ul className="mt-5 space-y-2 text-sm">{h.bullets.map((b) => <li key={b} className="flex gap-2"><span className="text-yesil" aria-hidden>✓</span>{b}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section id="teklif" className="py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="baslik text-4xl sm:text-5xl">Teklif iste</h2>
            <p className="mt-4 text-soluk">Formu doldur; hesabına bakıp bir iş günü içinde WhatsApp&apos;tan dönelim.</p>
          </div>
          <TalepFormu hizmetler={liste.map((h) => h.title)} />
        </div>
      </section>
    </>
  );
}
