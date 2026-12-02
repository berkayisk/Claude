import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";

export const dynamic = "force-dynamic";

export default async function YonetimOzet() {
  const { sb } = await yoneticiGerekli();
  const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
  const [uye, kayit, teslim, bugunTeslim, talep] = await Promise.all([
    sb.from("profiles").select("id", { count: "exact", head: true }).eq("role", "uye"),
    sb.from("enrollments").select("id", { count: "exact", head: true }),
    sb.from("submissions").select("id", { count: "exact", head: true }),
    sb.from("submissions").select("id", { count: "exact", head: true }).gte("created_at", bugun.toISOString()),
    sb.from("leads").select("id", { count: "exact", head: true }).eq("handled", false),
  ]);
  const { data: son } = await sb.from("submissions").select("id, created_at, points, is_late, status, profiles(full_name), assignments(code, title)").order("created_at", { ascending: false }).limit(8);
  const kutu = (ad: string, deger: number | null, href: string) => (
    <Link href={href} className="kart p-5"><p className="text-sm text-soluk">{ad}</p><p className="baslik mt-1 text-4xl">{deger ?? 0}</p></Link>
  );
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kutu("Üye", uye.count, "/yonetim/uyeler")}
        {kutu("Ürün erişimi", kayit.count, "/yonetim/uyeler")}
        {kutu("Toplam teslim", teslim.count, "/yonetim/odevler")}
        {kutu("Bugünkü teslim", bugunTeslim.count, "/yonetim/odevler")}
        {kutu("Bekleyen talep", talep.count, "/yonetim/talepler")}
      </div>
      <section className="kart overflow-x-auto">
        <h2 className="border-b border-cizgi p-5 text-lg font-semibold">Son teslimler</h2>
        <table className="tablo min-w-[560px]">
          <thead><tr><th>Üye</th><th>Ödev</th><th>Puan</th><th>Zaman</th></tr></thead>
          <tbody>
            {(son ?? []).map((t) => {
              const r = t as unknown as { id: string; created_at: string; points: number; is_late: boolean; status: string; profiles: { full_name: string } | null; assignments: { code: string; title: string } | null };
              return (
                <tr key={r.id}><td>{r.profiles?.full_name}</td><td>{r.assignments?.code} {r.assignments?.title}</td><td>{r.status === "reddedildi" ? "Reddedildi" : `${r.points}${r.is_late ? " (geç)" : ""}`}</td><td className="text-soluk">{new Date(r.created_at).toLocaleString("tr-TR")}</td></tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
