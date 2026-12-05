import { yoneticiGerekli } from "@/lib/oturum";
import { donemKaydet } from "../actions";

export const dynamic = "force-dynamic";

type D = { id: string; product_id: string; name: string; starts_on: string; weeks: number; is_active: boolean; enrollments: { count: number }[] };

export default async function Donemler() {
  const { sb } = await yoneticiGerekli();
  const { data: urunler } = await sb.from("products").select("id, title").in("kind", ["merdiven", "atolye"]).order("sort");
  const { data } = await sb.from("cohorts").select("id, product_id, name, starts_on, weeks, is_active, enrollments(count)").order("starts_on", { ascending: false });
  const donemler = (data as unknown as D[]) ?? [];
  const k = "girdi min-h-9 py-1.5 text-sm";
  const Form = ({ d }: { d?: D }) => (
    <form action={donemKaydet} className="kart grid items-end gap-3 p-4 md:grid-cols-[1.4fr_1.4fr_9rem_5rem_auto_auto]">
      {d && <input type="hidden" name="id" value={d.id} />}
      <label className="text-xs">Ürün<select name="product_id" defaultValue={d?.product_id} className={k}>{(urunler ?? []).map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}</select></label>
      <label className="text-xs">Dönem adı<input name="name" defaultValue={d?.name ?? ""} className={k} required placeholder="İlk Basamak · 2. Dönem" /></label>
      <label className="text-xs">Başlangıç (pazartesi)<input name="starts_on" type="date" defaultValue={d?.starts_on} className={k} required /></label>
      <label className="text-xs">Hafta<input name="weeks" type="number" min={1} defaultValue={d?.weeks ?? 4} className={k} /></label>
      <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" name="is_active" defaultChecked={d?.is_active ?? true} className="size-4 accent-murekkep" />Aktif</label>
      <div className="flex items-center gap-3 pb-1">
        {d && <span className="text-xs text-soluk">{d.enrollments[0]?.count ?? 0} kişi</span>}
        <button className={d ? "btn-cizgi btn-kucuk" : "btn-ana btn-kucuk"}>{d ? "Kaydet" : "Dönem aç"}</button>
      </div>
    </form>
  );
  return (
    <div className="space-y-4">
      <p className="text-sm text-soluk">Gruplar elle açılmaz: her üye, başladığı ayın grubuna (&quot;Aralık 2026 başlayanlar&quot;) kendiliğinden eklenir. Ödev son günleri ve 30 günlük ödül süresi üyenin kendi başlangıcından hesaplanır. Bu sayfa sadece grup adını düzeltmek içindir.</p>
      <Form />
      {donemler.map((d) => <Form key={d.id} d={d} />)}
    </div>
  );
}
