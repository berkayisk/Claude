import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { teslimGuncelle } from "../actions";

export const dynamic = "force-dynamic";

type T = { id: string; created_at: string; link: string | null; file_path: string | null; note: string | null; status: string; points: number; is_late: boolean; admin_note: string | null;
  profiles: { full_name: string; email: string } | null; assignments: { code: string; title: string; points: number } | null; cohorts: { name: string } | null };

export default async function Teslimler({ searchParams }: { searchParams: Promise<{ durum?: string; donem?: string }> }) {
  const { durum, donem } = await searchParams;
  const { sb } = await yoneticiGerekli();
  const { data: donemler } = await sb.from("cohorts").select("id, name").order("starts_on", { ascending: false });
  let q = sb.from("submissions").select("id, created_at, link, file_path, note, status, points, is_late, admin_note, profiles(full_name, email), assignments(code, title, points), cohorts(name)").order("created_at", { ascending: false }).limit(150);
  if (durum) q = q.eq("status", durum);
  if (donem) q = q.eq("cohort_id", donem);
  const { data } = await q;
  const teslimler = (data as unknown as T[]) ?? [];
  const yollar = teslimler.filter((t) => t.file_path).map((t) => t.file_path!) ;
  const imzali = new Map<string, string>();
  if (yollar.length) {
    const { data: u } = await sb.storage.from("odevler").createSignedUrls(yollar, 3600);
    (u ?? []).forEach((x) => x.path && x.signedUrl && imzali.set(x.path, x.signedUrl));
  }
  const filtre = (etiket: string, p: Record<string, string | undefined>) => {
    const qs = new URLSearchParams(Object.entries({ durum, donem, ...p }).filter(([, v]) => v) as [string, string][]).toString();
    return <Link href={`/yonetim/odevler${qs ? `?${qs}` : ""}`} className="btn-cizgi btn-kucuk">{etiket}</Link>;
  };
  return (
    <div className="space-y-6">
      <p className="text-sm text-soluk">Teslimler otomatik puanlanır (zamanında tam, geç yarım). Sen sadece şüpheli olanı reddeder ya da puanı düzeltirsin; reddedilen teslimin puanı sıfırlanır ve üye yeniden yükleyebilir.</p>
      <div className="flex flex-wrap gap-2">
        {filtre("Tümü", { durum: undefined })}{filtre("Onaylı", { durum: "onaylandi" })}{filtre("Reddedilen", { durum: "reddedildi" })}
        {(donemler ?? []).map((d) => <span key={d.id}>{filtre(d.name, { donem: d.id })}</span>)}
      </div>
      <div className="space-y-3">
        {teslimler.length === 0 && <p className="text-soluk">Henüz teslim yok.</p>}
        {teslimler.map((t) => (
          <div key={t.id} className="kart grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <p className="font-semibold">{t.assignments?.code} · {t.assignments?.title}</p>
              <p className="text-sm text-soluk">{t.profiles?.full_name} · {t.cohorts?.name ?? "dönemsiz"} · {new Date(t.created_at).toLocaleString("tr-TR")}</p>
              <div className="mt-3 space-y-1 text-sm">
                {t.link && <p className="truncate">Link: <a href={t.link} target="_blank" rel="noreferrer" className="underline">{t.link}</a></p>}
                {t.file_path && <p>Dosya: <a href={imzali.get(t.file_path)} target="_blank" rel="noreferrer" className="underline">Aç</a></p>}
                {t.note && <p className="whitespace-pre-line rounded-lg bg-zemin p-3">{t.note}</p>}
              </div>
            </div>
            <form action={teslimGuncelle} className="grid content-start gap-2 sm:grid-cols-2">
              <input type="hidden" name="id" value={t.id} />
              <p className="sm:col-span-2 text-sm">
                {t.status === "reddedildi" ? <span className="rozet bg-kirmizi text-white">Reddedildi</span> : <span className="rozet bg-yesil text-white">{t.points} / {t.assignments?.points} puan{t.is_late ? " · geç" : ""}</span>}
              </p>
              <label className="text-xs">Durum
                <select name="status" defaultValue={t.status} className="girdi min-h-9 py-1.5 text-sm"><option value="onaylandi">Onaylı</option><option value="reddedildi">Reddet</option></select></label>
              <label className="text-xs">Puan (düzelt)<input name="points" type="number" min={0} defaultValue={t.points} className="girdi min-h-9 py-1.5 text-sm" /></label>
              <input name="admin_note" defaultValue={t.admin_note ?? ""} placeholder="Üyeye not (ret sebebi)" className="girdi min-h-9 py-1.5 text-sm sm:col-span-2" aria-label="Yönetici notu" />
              <button className="btn-ana btn-kucuk sm:col-span-2 justify-self-start">Güncelle</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
