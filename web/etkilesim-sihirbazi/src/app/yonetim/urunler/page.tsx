import { yoneticiGerekli } from "@/lib/oturum";
import { urunKaydet } from "../actions";
import type { Urun } from "@/lib/tipler";

export const dynamic = "force-dynamic";

const TURLER = [["merdiven", "Merdiven basamağı"], ["paket", "Merdiven paketi"], ["atolye", "Atölye"], ["icerik", "Hazır içerik"], ["hizmet", "Hizmet"]];

function UrunFormu({ u }: { u?: Urun }) {
  const k = u?.id ?? "yeni";
  const alan = (ad: string, etiket: string, deger: string | number | null | undefined, ek: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div><label className="etiket" htmlFor={`${k}-${ad}`}>{etiket}</label><input id={`${k}-${ad}`} name={ad} defaultValue={deger ?? ""} className="girdi" {...ek} /></div>
  );
  return (
    <form action={urunKaydet} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {u && <input type="hidden" name="id" value={u.id} />}
      {alan("title", "Ad", u?.title, { required: true })}
      {alan("slug", "Adres (slug)", u?.slug, { required: true, pattern: "[a-z0-9-]+" })}
      <div><label className="etiket" htmlFor={`${k}-kind`}>Tür</label>
        <select id={`${k}-kind`} name="kind" defaultValue={u?.kind ?? "atolye"} className="girdi">{TURLER.map(([v, ad]) => <option key={v} value={v}>{ad}</option>)}</select></div>
      {alan("category", "Kategori (içerik paketi)", u?.category)}
      {alan("price", "Fiyat (TL)", u?.price, { type: "number", min: 0 })}
      {alan("old_price", "Üstü çizili fiyat", u?.old_price, { type: "number", min: 0 })}
      {alan("price_note", "Fiyat notu", u?.price_note, { placeholder: "tek seferlik, aylık…" })}
      {alan("sort", "Sıra", u?.sort ?? 0, { type: "number" })}
      <div className="sm:col-span-2">{alan("payment_url", "Shopier ürün linki", u?.payment_url, { type: "url", placeholder: "https://www.shopier.com/…" })}</div>
      {alan("shopier_id", "Shopier ürün no (boşsa linkten)", u?.shopier_id)}
      {alan("level", "Basamak (1-3)", u?.level, { type: "number", min: 1, max: 3 })}
      {alan("bonus_cap", "Bonus tavanı", u?.bonus_cap ?? 70, { type: "number", min: 0 })}
      <div className="sm:col-span-2 lg:col-span-4">{alan("tagline", "Kısa açıklama", u?.tagline)}</div>
      <div className="sm:col-span-2"><label className="etiket" htmlFor={`${k}-description`}>Açıklama</label><textarea id={`${k}-description`} name="description" defaultValue={u?.description ?? ""} rows={4} className="girdi" /></div>
      <div className="sm:col-span-2"><label className="etiket" htmlFor={`${k}-bullets`}>Maddeler (her satıra bir tane)</label><textarea id={`${k}-bullets`} name="bullets" defaultValue={(u?.bullets ?? []).join("\n")} rows={4} className="girdi" /></div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2 lg:col-span-4">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_published" defaultChecked={u?.is_published ?? true} className="size-4 accent-murekkep" />Sitede yayında</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="has_league" defaultChecked={u?.has_league ?? false} className="size-4 accent-murekkep" />Merdiven Ligi var</label>
        <button className="btn-ana btn-kucuk ml-auto">{u ? "Kaydet" : "Ürünü ekle"}</button>
      </div>
    </form>
  );
}

export default async function Urunler() {
  const { sb } = await yoneticiGerekli();
  const { data } = await sb.from("products").select("*").order("kind").order("sort");
  const urunler = (data as Urun[]) ?? [];
  return (
    <div className="space-y-4">
      <p className="text-sm text-soluk">Fiyatı ve Shopier linkini buradan değiştirirsin; sitedeki vitrin hemen güncellenir. Shopier linki boşsa &quot;Satın al&quot; butonu Shopier mağaza ana sayfana gider. Fiyatı Shopier&apos;da da aynı tut.</p>
      <details className="kart p-5" open={urunler.length === 0}>
        <summary className="cursor-pointer font-semibold">+ Yeni ürün</summary>
        <div className="mt-5"><UrunFormu /></div>
      </details>
      {urunler.map((u) => (
        <details key={u.id} className="kart p-5">
          <summary className="flex cursor-pointer flex-wrap items-center gap-3">
            <span className="font-semibold">{u.title}</span>
            <span className="rozet bg-zemin">{TURLER.find((t) => t[0] === u.kind)?.[1]}</span>
            <span className="text-sm text-soluk">{u.price != null ? `${u.price} TL` : "Teklif"}</span>
            {!u.is_published && <span className="rozet bg-kirmizi text-white">Gizli</span>}
            {!u.payment_url && u.price != null && <span className="text-xs text-soluk">Shopier linki yok</span>}
          </summary>
          <div className="mt-5"><UrunFormu u={u} /></div>
        </details>
      ))}
    </div>
  );
}
