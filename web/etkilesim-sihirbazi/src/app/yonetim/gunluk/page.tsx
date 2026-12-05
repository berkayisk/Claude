import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { gunlukGuncelle } from "../actions";

export const dynamic = "force-dynamic";

type G = { id: string; day: string; day_no: number; kind: string; link: string | null; file_path: string | null; status: string; points: number; admin_note: string | null; created_at: string;
  profiles: { full_name: string } | null };

export default async function GunlukTeslimler({ searchParams }: { searchParams: Promise<{ durum?: string; gun?: string }> }) {
  const { durum, gun } = await searchParams;
  const { sb } = await yoneticiGerekli();
  const bugun = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
  let q = sb.from("daily_tasks").select("id, day, day_no, kind, link, file_path, status, points, admin_note, created_at, profiles(full_name)").order("created_at", { ascending: false }).limit(200);
  if (durum) q = q.eq("status", durum);
  if (gun === "bugun") q = q.eq("day", bugun);
  const { data } = await q;
  const liste = (data as unknown as G[]) ?? [];
  const yollar = liste.filter((t) => t.file_path).map((t) => t.file_path!);
  const imzali = new Map<string, string>();
  if (yollar.length) {
    const { data: u } = await sb.storage.from("odevler").createSignedUrls(yollar, 3600);
    (u ?? []).forEach((x) => x.path && x.signedUrl && imzali.set(x.path, x.signedUrl));
  }
  const f = (etiket: string, p: Record<string, string | undefined>) => {
    const qs = new URLSearchParams(Object.entries({ durum, gun, ...p }).filter(([, v]) => v) as [string, string][]).toString();
    return <Link href={`/yonetim/gunluk${qs ? `?${qs}` : ""}`} className="btn-cizgi btn-kucuk">{etiket}</Link>;
  };
  return (
    <div className="space-y-6">
      <p className="text-sm text-soluk">Günlük içerik (+3) ve 3 story (+1) teslimleri otomatik puanlanır. Her gün rastgele birkaçına bak; sahte ya da başkasına ait içerik varsa reddet: o günün puanı silinir, o haftanın seri puanı düşer.</p>
      <div className="flex flex-wrap gap-2">{f("Tümü", { durum: undefined, gun: undefined })}{f("Bugün", { gun: "bugun" })}{f("Reddedilen", { durum: "reddedildi" })}</div>
      <div className="space-y-2">
        {liste.length === 0 && <p className="text-soluk">Henüz günlük teslim yok.</p>}
        {liste.map((t) => (
          <form key={t.id} action={gunlukGuncelle} className="kart grid items-center gap-3 p-4 md:grid-cols-[1.4fr_1fr_8rem_1fr_auto]">
            <input type="hidden" name="id" value={t.id} />
            <div className="min-w-0">
              <p className="font-semibold">{t.profiles?.full_name} · {t.day_no}. gün · {t.kind === "icerik" ? "İçerik" : "3 story"}</p>
              <p className="text-xs text-soluk">{new Date(t.created_at).toLocaleString("tr-TR")} · {t.status === "reddedildi" ? "reddedildi" : `${t.points} puan`}</p>
            </div>
            <div className="min-w-0 text-sm">
              {t.link && <a href={t.link} target="_blank" rel="noreferrer" className="block truncate underline">{t.link}</a>}
              {t.file_path && <a href={imzali.get(t.file_path)} target="_blank" rel="noreferrer" className="underline">Görseli aç</a>}
            </div>
            <select name="status" defaultValue={t.status} className="girdi min-h-9 py-1.5 text-sm" aria-label="Durum"><option value="onaylandi">Onaylı</option><option value="reddedildi">Reddet</option></select>
            <input name="admin_note" defaultValue={t.admin_note ?? ""} placeholder="Ret sebebi" className="girdi min-h-9 py-1.5 text-sm" aria-label="Yönetici notu" />
            <button className="btn-ana btn-kucuk">Kaydet</button>
          </form>
        ))}
      </div>
    </div>
  );
}
