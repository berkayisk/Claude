import Link from "next/link";
import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, urunMufredati, ilerlemem, odulDurumu } from "@/lib/panel";
import { ligTablosu } from "@/lib/veri";
import { Cubuk } from "@/components/Cubuk";
import type { OdulDurumu } from "@/lib/tipler";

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
      const odul = k.products.has_league ? await odulDurumu(sb, kullanici.id, k.product_id) : null;
      return { k, toplam: dersler.length, biten, siradaki, sira, odul };
    }),
  );

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {kartlar.map(({ k, toplam, biten, siradaki, sira, odul }) => (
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
          {odul && <OdulKutusu o={odul} />}
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {siradaki && <Link href={`/panel/egitim/${k.products.slug}/${siradaki.id}`} className="btn-ana">{biten === 0 ? "Başla" : "Kaldığın yerden devam et"}</Link>}
            <Link href={`/panel/egitim/${k.products.slug}`} className="btn-cizgi">Tüm dersler</Link>
          </div>
        </article>
      ))}
    </div>
  );
}

// 30 günde zorunlu ödevler + hedef puan: atölyelerden seçilen bir eğitim hediye (sıralamadan bağımsız)
function OdulKutusu({ o }: { o: OdulDurumu }) {
  const kalan = Math.ceil((new Date(o.bitis).getTime() - Date.now()) / 86400000);
  if (o.hak) {
    return (
      <div className="mt-5 rounded-xl bg-sari-acik p-4">
        <p className="font-semibold">Hediyeni kazandın</p>
        <p className="mt-1 text-sm">Atölyeler&apos;den istediğin bir eğitimi seç, adını bize WhatsApp&apos;tan yaz; erişimini açalım.</p>
        <Link href="/atolyeler" className="btn-kucuk btn-ana mt-3">Atölyelere bak</Link>
      </div>
    );
  }
  return (
    <div className="mt-5 rounded-xl bg-zemin p-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold">Hediye atölye eğitimi</p>
        <p className="text-xs text-soluk">{kalan > 0 ? `${kalan} gün kaldı` : "30 gün doldu"}</p>
      </div>
      <div className="mt-3"><Cubuk yuzde={Math.min(100, (100 * o.puan) / o.hedef)} etiket={`${o.puan} / ${o.hedef} puan`} /></div>
      <p className="mt-2 text-xs text-soluk">Zorunlu ödevler {o.zorunlu_adet} / {o.zorunlu_toplam} · 30 gün içinde ikisini de tamamlarsan atölyelerden seçtiğin bir eğitim hediye.</p>
      <Link href="/panel/gunluk" className="mt-3 inline-block text-sm font-semibold underline">Bugünün görevleri</Link>
    </div>
  );
}
