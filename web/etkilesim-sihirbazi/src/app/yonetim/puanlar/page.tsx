import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { bonusEkle, bonusSil } from "../actions";
import type { LigSatiri } from "@/lib/tipler";

export const dynamic = "force-dynamic";

export default async function Puanlar({ searchParams }: { searchParams: Promise<{ donem?: string }> }) {
  const { donem: secili } = await searchParams;
  const { sb } = await yoneticiGerekli();
  const { data: donemler } = await sb.from("cohorts").select("id, name").order("starts_on", { ascending: false });
  const donem = (donemler ?? []).find((d) => d.id === secili) ?? (donemler ?? [])[0];
  if (!donem) return <p>Önce bir dönem aç.</p>;
  const [{ data: tablo }, { data: uyeler }, { data: bonuslar }] = await Promise.all([
    sb.rpc("leaderboard", { p_cohort: donem.id }),
    sb.from("enrollments").select("user_id, profiles(full_name)").eq("cohort_id", donem.id),
    sb.from("bonuses").select("id, points, reason, created_at, profiles!bonuses_user_id_fkey(full_name)").eq("cohort_id", donem.id).order("created_at", { ascending: false }),
  ]);
  const satirlar = (tablo as LigSatiri[]) ?? [];
  const adlar = new Map(((uyeler as unknown as { user_id: string; profiles: { full_name: string } | null }[]) ?? []).map((u) => [u.user_id, u.profiles?.full_name ?? ""]));
  const k = "girdi min-h-9 py-1.5 text-sm";
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {(donemler ?? []).map((d) => <Link key={d.id} href={`/yonetim/puanlar?donem=${d.id}`} className={`btn-kucuk ${d.id === donem.id ? "btn-ana" : "btn-cizgi"}`}>{d.name}</Link>)}
      </div>
      <section className="kart overflow-x-auto">
        <h2 className="border-b border-cizgi p-5 text-lg font-semibold">Sıralama · {donem.name}</h2>
        <table className="tablo min-w-[720px]">
          <thead><tr><th>#</th><th>Üye</th><th>Ödev</th><th>İzleme</th><th>Günlük</th><th>Bonus</th><th>Toplam</th><th>İzlenen</th><th>Zorunlular</th><th>Hediye</th></tr></thead>
          <tbody>
            {satirlar.map((r, i) => (
              <tr key={r.user_id}><td>{i + 1}</td><td>{adlar.get(r.user_id) || r.display_name}</td><td>{r.odev_puani}</td><td>{r.izleme_puani}</td><td>{r.gunluk_puani}</td><td>{r.bonus_puani}</td><td className="font-bold">{r.toplam}</td><td>%{Math.round(r.izleme_yuzde)}</td><td>{r.zorunlu_tamam ? "✓" : "eksik"}</td><td>{r.hediye ? "Hak kazandı" : "–"}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="kart p-5">
        <h2 className="text-lg font-semibold">Bonus puan</h2>
        <p className="mt-1 text-sm text-soluk">Lig kurallarındaki bonuslar (ilk sipariş, canlı soru, örnek iş…) buradan elle eklenir. Dönem başına tavan ürün ayarındadır (varsayılan 70).</p>
        <form action={bonusEkle} className="mt-4 grid gap-2 md:grid-cols-[1fr_6rem_2fr_auto]">
          <input type="hidden" name="cohort_id" value={donem.id} />
          <select name="user_id" className={k} aria-label="Üye" required>{[...adlar].map(([id, ad]) => <option key={id} value={id}>{ad}</option>)}</select>
          <input name="points" type="number" className={k} placeholder="Puan" aria-label="Puan" required />
          <input name="reason" className={k} placeholder="Sebep (ör. ilk sipariş kanıtı)" aria-label="Sebep" required />
          <button className="btn-ana btn-kucuk">Ekle</button>
        </form>
        <ul className="mt-4 divide-y divide-cizgi text-sm">
          {((bonuslar as unknown as { id: string; points: number; reason: string; created_at: string; profiles: { full_name: string } | null }[]) ?? []).map((b) => (
            <li key={b.id} className="flex flex-wrap items-center gap-3 py-2">
              <span className="font-semibold">+{b.points}</span><span>{b.profiles?.full_name}</span><span className="text-soluk">{b.reason}</span>
              <form action={bonusSil} className="ml-auto"><input type="hidden" name="id" value={b.id} /><button className="text-xs text-kirmizi underline">Sil</button></form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
