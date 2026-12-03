import { yoneticiGerekli } from "@/lib/oturum";
import { siparisTekrar } from "../actions";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

type S = { order_id: string; email: string | null; buyer_name: string | null; product_names: string | null; product_ids: string[]; price: number | null; status: string; message: string | null; created_at: string };

const ROZET: Record<string, [string, string]> = {
  acildi: ["Yeni üye açıldı", "bg-yesil text-white"],
  erisim_eklendi: ["Mevcut üyeye eklendi", "bg-yesil text-white"],
  manuel: ["Elle bakılacak", "bg-sari text-murekkep"],
  hata: ["Hata", "bg-kirmizi text-white"],
  test: ["Test", "bg-zemin"],
};

export default async function Siparisler() {
  const { sb } = await yoneticiGerekli();
  const { data } = await sb.from("shopier_orders").select("*").order("created_at", { ascending: false }).limit(200);
  const liste = (data as S[]) ?? [];
  return (
    <div className="space-y-6">
      <div className="kart p-5 text-sm leading-relaxed">
        <p className="font-semibold">Otomatik üye açma</p>
        <p className="mt-1 text-soluk">
          Shopier&apos;da ödeme gelince sipariş buraya düşer. Üye yoksa açılır, e-postasına şifre belirleme linki gider; varsa ürün hesabına eklenir.
          Shopier → Entegrasyonlar → Otomatik Sipariş Bildirimi adresi: <code className="rounded bg-zemin px-1.5 py-0.5">{SITE.url}/api/shopier</code>
        </p>
        <p className="mt-1 text-soluk">&quot;Elle bakılacak&quot; çıkarsa: ürünü Shopier numarasıyla eşleştir (Ürünler sayfası) ve &quot;Tekrar işle&quot;ye bas. İçerik paketleri her zaman elle teslim edilir.</p>
      </div>
      {liste.length === 0 && <p className="text-soluk">Henüz Shopier siparişi gelmedi.</p>}
      <div className="space-y-3">
        {liste.map((s) => {
          const [ad, sinif] = ROZET[s.status] ?? [s.status, "bg-zemin"];
          return (
            <div key={s.order_id} className="kart flex flex-wrap items-start gap-4 p-5">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 font-semibold">{s.buyer_name || "(adsız)"} <span className={`rozet ${sinif}`}>{ad}</span></p>
                <p className="text-sm text-soluk">{s.email} · #{s.order_id} · {s.price != null ? `${s.price} TL · ` : ""}{new Date(s.created_at).toLocaleString("tr-TR")}</p>
                <p className="mt-1 text-sm">{s.product_names || s.product_ids.join(", ")}</p>
                {s.message && <p className="mt-2 text-sm text-soluk">{s.message}</p>}
              </div>
              {["manuel", "hata", "test"].includes(s.status) && (
                <form action={siparisTekrar}><input type="hidden" name="order_id" value={s.order_id} /><button className="btn-cizgi btn-kucuk">Tekrar işle</button></form>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
