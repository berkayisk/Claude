import { yoneticiGerekli } from "@/lib/oturum";
import { erisimEkle, erisimKaldir, kayitDonemi } from "../actions";
import { YeniUye, SifreSifirla } from "./Formlar";

export const dynamic = "force-dynamic";

type Satir = { id: string; email: string; full_name: string; phone: string | null; instagram: string | null; role: string; created_at: string;
  enrollments: { id: string; product_id: string; cohort_id: string | null; products: { title: string } | null }[] };

export default async function Uyeler({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const { sb } = await yoneticiGerekli();
  const { data: urunler } = await sb.from("products").select("id, title, kind").in("kind", ["merdiven", "paket", "atolye", "icerik"]).order("sort");
  const { data: donemler } = await sb.from("cohorts").select("id, name, product_id").order("starts_on", { ascending: false });
  let sorgu = sb.from("profiles").select("id, email, full_name, phone, instagram, role, created_at, enrollments(id, product_id, cohort_id, products(title))").order("created_at", { ascending: false }).limit(200);
  if (q) sorgu = sorgu.or(`full_name.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%`);
  const { data } = await sorgu;
  const uyeler = (data as unknown as Satir[]) ?? [];

  return (
    <div className="space-y-8">
      <YeniUye urunler={urunler ?? []} />
      <section className="kart">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cizgi p-5">
          <h2 className="text-lg font-semibold">Üyeler ({uyeler.length})</h2>
          <form className="flex gap-2"><input name="q" defaultValue={q} placeholder="Ad, e-posta, telefon" className="girdi min-h-9 py-1.5" aria-label="Üye ara" /><button className="btn-cizgi btn-kucuk">Ara</button></form>
        </div>
        <div className="divide-y divide-cizgi">
          {uyeler.map((u) => (
            <div key={u.id} className="grid gap-4 p-5 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="font-semibold">{u.full_name || "(adsız)"} {u.role === "admin" && <span className="rozet bg-murekkep text-white">Yönetici</span>}</p>
                <p className="text-sm text-soluk">{u.email}{u.phone ? ` · ${u.phone}` : ""}{u.instagram ? ` · @${u.instagram}` : ""}</p>
                <p className="mt-1 text-xs text-soluk">{new Date(u.created_at).toLocaleDateString("tr-TR")} · <SifreSifirla uid={u.id} eposta={u.email} /></p>
              </div>
              <div className="space-y-2">
                {u.enrollments.map((e) => (
                  <div key={e.id} className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="rozet bg-zemin">{e.products?.title}</span>
                    <form action={kayitDonemi} className="flex items-center gap-1">
                      <input type="hidden" name="id" value={e.id} />
                      <select name="cohort_id" defaultValue={e.cohort_id ?? ""} className="girdi min-h-8 w-auto py-1 text-xs" aria-label="Dönem">
                        <option value="">Dönemsiz</option>
                        {(donemler ?? []).filter((d) => d.product_id === e.product_id).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                      <button className="text-xs underline">Kaydet</button>
                    </form>
                    <form action={erisimKaldir}><input type="hidden" name="id" value={e.id} /><button className="text-xs text-kirmizi underline">Kaldır</button></form>
                  </div>
                ))}
                <form action={erisimEkle} className="flex flex-wrap items-center gap-2">
                  <input type="hidden" name="user_id" value={u.id} />
                  <select name="product_id" className="girdi min-h-8 w-auto py-1 text-xs" aria-label="Eklenecek ürün">
                    {(urunler ?? []).map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                  <button className="btn-cizgi btn-kucuk">Erişim ekle</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
