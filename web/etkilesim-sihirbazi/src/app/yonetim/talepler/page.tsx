import { yoneticiGerekli } from "@/lib/oturum";
import { talepIsaretle } from "../actions";

export const dynamic = "force-dynamic";

type L = { id: string; name: string; phone: string; email: string | null; business: string | null; service: string | null; message: string | null; handled: boolean; created_at: string };

export default async function Talepler() {
  const { sb } = await yoneticiGerekli();
  const { data } = await sb.from("leads").select("*").order("handled").order("created_at", { ascending: false }).limit(200);
  const talepler = (data as L[]) ?? [];
  return (
    <div className="space-y-3">
      {talepler.length === 0 && <p className="text-soluk">Henüz talep yok.</p>}
      {talepler.map((t) => {
        const tel = t.phone.replace(/\D/g, "").replace(/^0/, "90");
        return (
          <div key={t.id} className={`kart flex flex-wrap items-start gap-4 p-5 ${t.handled ? "opacity-60" : ""}`}>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t.name} {t.business && <span className="font-normal text-soluk">· {t.business}</span>}</p>
              <p className="text-sm text-soluk">{t.service ?? "Genel"} · {t.phone}{t.email ? ` · ${t.email}` : ""} · {new Date(t.created_at).toLocaleString("tr-TR")}</p>
              {t.message && <p className="mt-2 whitespace-pre-line text-sm">{t.message}</p>}
            </div>
            <div className="flex items-center gap-3">
              <a href={`https://wa.me/${tel}?text=${encodeURIComponent(`Merhaba ${t.name}, Etkileşim Sihirbazı'ndan yazıyoruz.`)}`} target="_blank" rel="noreferrer" className="btn-cizgi btn-kucuk">WhatsApp</a>
              <form action={talepIsaretle}>
                <input type="hidden" name="id" value={t.id} />
                <input type="hidden" name="handled" value={t.handled ? "0" : "1"} />
                <button className="btn-ana btn-kucuk">{t.handled ? "Geri al" : "Dönüş yapıldı"}</button>
              </form>
            </div>
          </div>
        );
      })}
    </div>
  );
}
