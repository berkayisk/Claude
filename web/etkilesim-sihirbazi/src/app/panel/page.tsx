import Link from "next/link";
import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, urunMufredati, ilerlemem } from "@/lib/panel";
import { ligTablosu } from "@/lib/veri";
import { Cubuk } from "@/components/Cubuk";

export const dynamic = "force-dynamic";

export default async function Panel() {
  const { kullanici, sb } = await uyeGerekli();
  const kayitlar = await kayitlarim(sb, kullanici.id);
  const ilerleme = await ilerlemem(sb, kullanici.id);

  if (!kayitlar.length) {
    return (
      <div className="kart p-10 text-center">
        <p className="baslik text-3xl">Henüz bir eğitimin yok</p>
        <p className="mt-2 text-soluk">Satın aldığın eğitimler burada görünür.</p>
        <Link href="/merdiven" className="btn-ana mt-6">Satış Merdiveni&apos;ne bak</Link>
      </div>
    );
  }

  const kartlar = await Promise.all(
    kayitlar.map(async (k) => {
      const mods = await urunMufredati(sb, k.product_id);
      const dersler = mods.flatMap((m) => m.lessons);
      const biten = dersler.filter((d) => ilerleme.get(d.id)?.completed).length;
      const siradaki = dersler.find((d) => !ilerleme.get(d.id)?.completed) ?? dersler[0];
      let sira: { sira: number; puan: number; kisi: number } | null = null;
      if (k.cohort_id) {
        const t = await ligTablosu(k.cohort_id);
        const i = t.findIndex((s) => s.user_id === kullanici.id);
        if (i >= 0) sira = { sira: i + 1, puan: t[i].toplam, kisi: t.length };
      }
      return { k, toplam: dersler.length, biten, siradaki, sira };
    }),
  );

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {kartlar.map(({ k, toplam, biten, siradaki, sira }) => (
        <article key={k.id} className="kart flex flex-col p-7">
          <p className="ust-etiket">{k.products.kind === "merdiven" ? `${k.products.level}. basamak` : k.products.kind === "atolye" ? "Atölye" : "Ürün"}</p>
          <h2 className="baslik mt-1 text-4xl">{k.products.title}</h2>
          {k.cohorts && <p className="mt-1 text-sm text-soluk">{k.cohorts.name}</p>}
          {toplam > 0 && <div className="mt-6"><Cubuk yuzde={(100 * biten) / toplam} etiket={`${biten} / ${toplam} ders izlendi`} /></div>}
          {sira && (
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-zemin p-4"><p className="text-xs text-soluk">Puanın</p><p className="baslik text-3xl">{sira.puan}</p></div>
              <div className="rounded-xl bg-zemin p-4"><p className="text-xs text-soluk">Ligdeki sıran</p><p className="baslik text-3xl">{sira.sira}<span className="text-lg text-soluk"> / {sira.kisi}</span></p></div>
            </div>
          )}
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {siradaki && <Link href={`/panel/egitim/${k.products.slug}/${siradaki.id}`} className="btn-ana">{biten === 0 ? "Başla" : "Kaldığın yerden devam et"}</Link>}
            <Link href={`/panel/egitim/${k.products.slug}`} className="btn-cizgi">Tüm dersler</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
