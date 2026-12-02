import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { modulKaydet, modulSil, dersKaydet, dersSil, odevKaydet, odevSil } from "../actions";
import VideoYukle from "./VideoYukle";
import type { Ders, Modul, Odev } from "@/lib/tipler";

export const dynamic = "force-dynamic";

const kucuk = "girdi min-h-9 py-1.5 text-sm";

export default async function Icerik({ searchParams }: { searchParams: Promise<{ urun?: string }> }) {
  const { urun: secili } = await searchParams;
  const { sb } = await yoneticiGerekli();
  const { data: urunler } = await sb.from("products").select("id, slug, title").in("kind", ["merdiven", "atolye"]).order("sort");
  const urun = (urunler ?? []).find((u) => u.slug === secili) ?? (urunler ?? [])[0];
  if (!urun) return <p>Önce bir eğitim ürünü ekle.</p>;
  const { data: mData } = await sb.from("modules").select("*, lessons(*)").eq("product_id", urun.id).order("sort");
  const moduller = ((mData as (Modul & { lessons: Ders[] })[]) ?? []).map((m) => ({ ...m, lessons: [...m.lessons].sort((a, b) => a.sort - b.sort) }));
  const { data: oData } = await sb.from("assignments").select("*").eq("product_id", urun.id).order("sort");
  const odevler = (oData as Odev[]) ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {(urunler ?? []).map((u) => (
          <Link key={u.id} href={`/yonetim/icerik?urun=${u.slug}`} className={`btn-kucuk ${u.id === urun.id ? "btn-ana" : "btn-cizgi"}`}>{u.title}</Link>
        ))}
      </div>
      <p className="text-sm text-soluk">Video: dosyayı yükle (önerilen 1080p, ~2 Mbps MP4) ya da Bunny/Vimeo gibi bir yerden doğrudan MP4 adresini &quot;Video yolu&quot; alanına yapıştır. Süre, ilk izlemede oynatıcıdan otomatik alınır.</p>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Modüller ve dersler</h2>
        {moduller.map((m) => (
          <div key={m.id} className="kart">
            <div className="flex flex-wrap items-end gap-2 border-b border-cizgi p-4">
              <form action={modulKaydet} className="flex flex-1 flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={m.id} />
                <input name="title" defaultValue={m.title} className={`${kucuk} flex-1 font-semibold`} aria-label="Modül adı" />
                <input name="sort" type="number" defaultValue={m.sort} className={`${kucuk} w-20`} aria-label="Sıra" />
                <button className="btn-cizgi btn-kucuk">Kaydet</button>
              </form>
              <form action={modulSil}><input type="hidden" name="id" value={m.id} /><button className="text-xs text-kirmizi underline">Modülü sil</button></form>
            </div>
            <div className="divide-y divide-cizgi">
              {m.lessons.map((d) => (
                <div key={d.id} className="space-y-2 p-4">
                  <form action={dersKaydet} className="grid gap-2 md:grid-cols-[5rem_1fr_5rem_5rem_auto]">
                    <input type="hidden" name="id" value={d.id} />
                    <input type="hidden" name="module_id" value={m.id} />
                    <input type="hidden" name="duration_sec" value={d.duration_sec} />
                    <input name="code" defaultValue={d.code ?? ""} className={kucuk} aria-label="Kod" placeholder="Kod" />
                    <input name="title" defaultValue={d.title} className={kucuk} aria-label="Ders adı" />
                    <input name="points" type="number" defaultValue={d.points} className={kucuk} aria-label="İzleme puanı" title="İzleme puanı" />
                    <input name="sort" type="number" defaultValue={d.sort} className={kucuk} aria-label="Sıra" title="Sıra" />
                    <button className="btn-cizgi btn-kucuk">Kaydet</button>
                    <input name="summary" defaultValue={d.summary} className={`${kucuk} md:col-span-2`} aria-label="Özet" placeholder="Kısa özet" />
                    <input name="video_path" defaultValue={d.video_path ?? ""} className={`${kucuk} md:col-span-3`} aria-label="Video yolu" placeholder="Video yolu ya da https://…mp4" />
                  </form>
                  <div className="flex flex-wrap items-center gap-4">
                    <VideoYukle dersId={d.id} urunSlug={urun.slug} mevcut={d.video_path} />
                    {d.duration_sec > 0 && <span className="text-xs text-soluk">{Math.round(d.duration_sec / 60)} dk</span>}
                    <form action={dersSil} className="ml-auto"><input type="hidden" name="id" value={d.id} /><button className="text-xs text-kirmizi underline">Dersi sil</button></form>
                  </div>
                </div>
              ))}
              <form action={dersKaydet} className="flex flex-wrap gap-2 bg-zemin/60 p-4">
                <input type="hidden" name="module_id" value={m.id} />
                <input name="code" className={`${kucuk} w-24`} placeholder="Kod" aria-label="Yeni ders kodu" />
                <input name="title" className={`${kucuk} flex-1`} placeholder="Yeni ders adı" aria-label="Yeni ders adı" required />
                <input name="sort" type="number" defaultValue={(m.lessons.at(-1)?.sort ?? 0) + 1} className={`${kucuk} w-20`} aria-label="Sıra" />
                <button className="btn-ana btn-kucuk">Ders ekle</button>
              </form>
            </div>
          </div>
        ))}
        <form action={modulKaydet} className="flex flex-wrap gap-2">
          <input type="hidden" name="product_id" value={urun.id} />
          <input name="title" className={`${kucuk} flex-1`} placeholder="Yeni modül adı" aria-label="Yeni modül adı" required />
          <input name="sort" type="number" defaultValue={(moduller.at(-1)?.sort ?? 0) + 1} className={`${kucuk} w-20`} aria-label="Sıra" />
          <button className="btn-ana btn-kucuk">Modül ekle</button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Ödevler ({odevler.reduce((t, o) => t + o.points, 0)} puan)</h2>
        {[...odevler, null].map((o) => (
          <form key={o?.id ?? "yeni"} action={odevKaydet} className="kart grid gap-2 p-4 md:grid-cols-6">
            {o && <input type="hidden" name="id" value={o.id} />}
            <input type="hidden" name="product_id" value={urun.id} />
            <input name="code" defaultValue={o?.code ?? ""} className={kucuk} placeholder="Kod (Ö1)" aria-label="Ödev kodu" required />
            <input name="title" defaultValue={o?.title ?? ""} className={`${kucuk} md:col-span-3`} placeholder={o ? "" : "Yeni ödev adı"} aria-label="Ödev adı" required />
            <select name="module_id" defaultValue={o?.module_id ?? ""} className={`${kucuk} md:col-span-2`} aria-label="Bağlı modül">
              <option value="">Modül yok</option>
              {moduller.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
            </select>
            <textarea name="description" defaultValue={o?.description ?? ""} rows={2} className={`${kucuk} md:col-span-3`} placeholder="Ne yapılacak" aria-label="Açıklama" />
            <textarea name="proof_hint" defaultValue={o?.proof_hint ?? ""} rows={2} className={`${kucuk} md:col-span-3`} placeholder="Kanıt olarak ne yüklenecek" aria-label="Kanıt açıklaması" />
            <label className="text-xs">Puan<input name="points" type="number" defaultValue={o?.points ?? 10} className={kucuk} /></label>
            <label className="text-xs">Son hafta<input name="due_week" type="number" min={1} defaultValue={o?.due_week ?? 1} className={kucuk} /></label>
            <label className="text-xs">Sıra<input name="sort" type="number" defaultValue={o?.sort ?? odevler.length + 1} className={kucuk} /></label>
            <label className="text-xs">Kanıt türü
              <select name="proof_kind" defaultValue={o?.proof_kind ?? "herhangi"} className={kucuk}>
                <option value="herhangi">Herhangi</option><option value="link">Link</option><option value="dosya">Dosya</option><option value="metin">Metin</option>
              </select></label>
            <label className="flex items-center gap-2 self-end text-sm"><input type="checkbox" name="required" defaultChecked={o?.required ?? false} className="size-4 accent-murekkep" />Zorunlu</label>
            <div className="flex items-end justify-end gap-3">
              <button className={o ? "btn-cizgi btn-kucuk" : "btn-ana btn-kucuk"}>{o ? "Kaydet" : "Ödev ekle"}</button>
            </div>
          </form>
        ))}
        {odevler.length > 0 && (
          <details className="text-sm"><summary className="cursor-pointer text-soluk">Ödev sil</summary>
            <div className="mt-2 flex flex-wrap gap-2">
              {odevler.map((o) => <form key={o.id} action={odevSil}><input type="hidden" name="id" value={o.id} /><button className="btn-cizgi btn-kucuk text-kirmizi">{o.code} sil</button></form>)}
            </div>
          </details>
        )}
      </section>
    </div>
  );
}
