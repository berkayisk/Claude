import Link from "next/link";
import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, baslangicGunu } from "@/lib/panel";
import type { GunlukGorev, GunlukOzet } from "@/lib/tipler";
import { GunlukFormu } from "./GunlukFormu";

export const dynamic = "force-dynamic";

const gunFarki = (a: string, b: string) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
const tarihi = (bas: string, gunNo: number) => {
  const d = new Date(bas + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + gunNo - 1);
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });
};

export default async function Gunluk() {
  const { kullanici, sb } = await uyeGerekli();
  const kayitlar = (await kayitlarim(sb, kullanici.id)).filter((k) => k.products.has_league);
  if (!kayitlar.length) return <div className="kart p-10 text-center text-soluk">Aldığın eğitimlerde günlük görev yok.</div>;
  const bugun = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });

  const bolumler = await Promise.all(kayitlar.map(async (k) => {
    const [{ data: g }, { data: o }] = await Promise.all([
      sb.from("daily_tasks").select("*").eq("user_id", kullanici.id).eq("product_id", k.product_id),
      sb.rpc("gunluk_ozet", { p_user: kullanici.id, p_product: k.product_id }),
    ]);
    return { k, gorevler: (g as GunlukGorev[]) ?? [], ozet: ((o as GunlukOzet[]) ?? [])[0] };
  }));

  return (
    <div className="space-y-10">
      {bolumler.map(({ k, gorevler, ozet }) => {
        const p = k.products;
        const ilk = p.daily_start_day ?? 8, sure = p.daily_days ?? 21, son = ilk + sure - 1;
        const ip = p.daily_content_points ?? 3, sp = p.daily_story_points ?? 1, seri = p.streak_points ?? 5;
        const bas = baslangicGunu(k.started_at);
        const gunNo = gunFarki(bas, bugun) + 1;
        const bul = (n: number, tur: string) => gorevler.find((x) => x.day_no === n && x.kind === tur);
        const acik = gunNo >= ilk && gunNo <= son;
        return (
          <section key={k.id} className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="baslik text-4xl">{p.title} · günlük görevler</h2>
                <p className="text-sm text-soluk">Her gün 1 içerik +{ip} · 3 story +{sp} · haftanın 7 günü tam +{seri}. Sadece o günün görevi girilebilir (23:59&apos;a kadar).</p>
              </div>
              {ozet && <p className="text-sm">Günlük puanın: <span className="baslik text-3xl">{ozet.toplam}</span></p>}
            </div>

            {acik ? (
              <div className="grid gap-4 md:grid-cols-2">
                {(["icerik", "story"] as const).map((tur) => {
                  const t = bul(gunNo, tur);
                  return (
                    <article key={tur} className="kart p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-soluk">{gunNo}. gün · bugün</p>
                          <h3 className="mt-1 text-lg font-semibold">{tur === "icerik" ? "Bugünün içeriği" : "Bugünün 3 story'si"}</h3>
                          <p className="text-sm text-soluk">{tur === "icerik" ? "Reels, gönderi ya da carousel. Story bu sayıya girmez." : "Biri anket, soru kutusu ya da emoji kaydırıcı olursa daha çok mesaj gelir."}</p>
                        </div>
                        <span className="baslik shrink-0 text-2xl">+{tur === "icerik" ? ip : sp}</span>
                      </div>
                      <div className="mt-4">
                        {t && t.status === "onaylandi" ? (
                          <p className="rounded-xl bg-yesil/10 p-3 text-sm font-medium text-yesil">✓ Bugün için girildi · {t.points} puan</p>
                        ) : (
                          <>
                            {t?.status === "reddedildi" && <p className="mb-3 rounded-xl bg-kirmizi/10 p-3 text-sm text-kirmizi">Kabul edilmedi{t.admin_note ? `: ${t.admin_note}` : ""}. Bugün içinde yeniden girebilirsin.</p>}
                            <GunlukFormu urunId={k.product_id} uid={kullanici.id} tur={tur} />
                          </>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="kart p-6 text-sm">
                {gunNo < ilk
                  ? <>Günlük görevler <b>{ilk}. gününde</b> ({tarihi(bas, ilk)}) açılır. İlk hafta kurulum haftası: dersleri izle, 1. haftanın ödevlerini bitir. <Link href="/panel/odevler" className="underline">Ödevlerim</Link></>
                  : <>Günlük görev süren {tarihi(bas, son)} tarihinde bitti. Paylaşmaya devam et; satış oradan geliyor.</>}
              </div>
            )}

            <div className="kart p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">21 günlük tablo</h3>
                {ozet && <p className="text-xs text-soluk">{ozet.tam_gun} tam gün · {ozet.seri_sayisi} tam hafta (+{ozet.seri_puani})</p>}
              </div>
              <div className="mt-4 space-y-3">
                {[0, 1, 2].map((h) => {
                  const gunler = Array.from({ length: 7 }, (_, i) => ilk + h * 7 + i);
                  const tam = gunler.every((n) => bul(n, "icerik")?.status === "onaylandi" && bul(n, "story")?.status === "onaylandi");
                  return (
                    <div key={h} className="grid grid-cols-[4.5rem_repeat(7,minmax(0,1fr))] items-center gap-1.5">
                      <p className="text-xs text-soluk">{h + 2}. hafta{tam && <span className="block font-semibold text-murekkep">+{seri} seri</span>}</p>
                      {gunler.map((n) => {
                        const ic = bul(n, "icerik")?.status === "onaylandi", st = bul(n, "story")?.status === "onaylandi";
                        const gecmis = n < gunNo, bugunMu = n === gunNo;
                        const zemin = ic && st ? "bg-sari" : ic || st ? "bg-sari-acik" : gecmis ? "bg-cizgi" : "bg-zemin";
                        return (
                          <div key={n} title={`${n}. gün · ${tarihi(bas, n)}`} className={`rounded-lg p-1.5 text-center ${zemin} ${bugunMu ? "ring-2 ring-murekkep" : ""}`}>
                            <p className="text-[11px] font-semibold">{n}</p>
                            <p className="text-[10px] leading-tight text-murekkep/70">{ic ? "İ" : "·"} {st ? "S" : "·"}</p>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-soluk">İ = içerik, S = 3 story. Sarı: ikisi de tamam. Bir haftanın 7 günü sarıysa +{seri} seri puanı.</p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
