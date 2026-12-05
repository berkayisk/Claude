import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, baslangicGunu } from "@/lib/panel";
import { sonGun } from "@/lib/veri";
import type { Odev, Teslim } from "@/lib/tipler";
import { TeslimFormu } from "./TeslimFormu";

export const dynamic = "force-dynamic";

export default async function Odevlerim() {
  const { kullanici, sb } = await uyeGerekli();
  const kayitlar = await kayitlarim(sb, kullanici.id);
  const urunIdleri = kayitlar.map((k) => k.product_id);
  const { data: odevData } = urunIdleri.length
    ? await sb.from("assignments").select("*").in("product_id", urunIdleri).order("sort")
    : { data: [] };
  const { data: teslimData } = await sb.from("submissions").select("*").eq("user_id", kullanici.id);
  const odevler = (odevData as Odev[]) ?? [];
  const teslimler = new Map(((teslimData as Teslim[]) ?? []).map((t) => [t.assignment_id, t]));
  const gruplar = kayitlar.filter((k) => odevler.some((o) => o.product_id === k.product_id));

  if (!gruplar.length) return <div className="kart p-10 text-center text-soluk">Aldığın eğitimlerde ödev bulunmuyor.</div>;

  return (
    <div className="space-y-10">
      {gruplar.map((k) => {
        const liste = odevler.filter((o) => o.product_id === k.product_id);
        const toplam = liste.reduce((t, o) => t + (teslimler.get(o.id)?.points ?? 0), 0);
        return (
          <section key={k.id}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="baslik text-4xl">{k.products.title} ödevleri</h2>
                <p className="text-sm text-soluk">Başlangıcın {new Date(k.started_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })} · zamanında teslim tam puan, geç teslim yarım puan</p>
              </div>
              <p className="text-sm">Ödev puanın: <span className="baslik text-3xl">{toplam}</span></p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {liste.map((o) => {
                const t = teslimler.get(o.id);
                const son = sonGun(baslangicGunu(k.started_at), o.due_week);
                const gecti = son ? son.getTime() < Date.now() : false;
                return (
                  <article key={o.id} className="kart flex flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-soluk">{o.code}{o.required && <span className="rozet ml-2 bg-murekkep text-white">Zorunlu</span>}</p>
                        <h3 className="mt-1 text-lg font-semibold">{o.title}</h3>
                      </div>
                      <span className="baslik shrink-0 text-2xl">{o.points}<span className="text-sm text-soluk"> p</span></span>
                    </div>
                    <p className="mt-2 text-sm text-soluk">{o.description}</p>
                    {son && <p className={`mt-2 text-xs ${gecti && !t ? "text-kirmizi" : "text-soluk"}`}>Son gün: {son.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" })}{gecti && !t ? " · süre geçti, yarım puan" : ""}</p>}
                    <div className="mt-4">
                      {t && t.status === "onaylandi" ? (
                        <p className="rounded-xl bg-yesil/10 p-4 text-sm font-medium text-yesil">✓ Teslim edildi · {t.points} puan{t.is_late ? " (geç teslim)" : ""}</p>
                      ) : (
                        <>
                          {t?.status === "reddedildi" && <p className="mb-3 rounded-xl bg-kirmizi/10 p-3 text-sm text-kirmizi">Teslimin kabul edilmedi{t.admin_note ? `: ${t.admin_note}` : ""}. Düzeltip yeniden gönderebilirsin.</p>}
                          <TeslimFormu odevId={o.id} uid={kullanici.id} tur={o.proof_kind} ipucu={o.proof_hint} />
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
