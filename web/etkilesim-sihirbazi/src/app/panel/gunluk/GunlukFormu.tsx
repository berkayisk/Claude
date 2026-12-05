"use client";
import { useActionState, useState } from "react";
import { tarayiciIstemci } from "@/lib/supabase/client";
import { gunlukTeslim, type Sonuc } from "../actions";

export function GunlukFormu({ urunId, uid, tur }: { urunId: string; uid: string; tur: "icerik" | "story" }) {
  const [d, gonder, bekliyor] = useActionState<Sonuc, FormData>(gunlukTeslim, {});
  const [yukleniyor, setYukleniyor] = useState(false);
  const [yol, setYol] = useState("");
  const [hata, setHata] = useState("");

  async function dosyaSec(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    setHata("");
    if (!f) return;
    if (f.size > 15 * 1024 * 1024) { setHata("Görsel 15 MB'tan küçük olmalı."); return; }
    setYukleniyor(true);
    const uzanti = f.name.split(".").pop()?.toLowerCase() || "jpg";
    const hedef = `${uid}/gunluk-${tur}-${Date.now()}.${uzanti}`;
    const { error } = await tarayiciIstemci().storage.from("odevler").upload(hedef, f, { upsert: false });
    setYukleniyor(false);
    if (error) setHata("Yüklenemedi, tekrar dene.");
    else setYol(hedef);
  }

  if (d.tamam) return <p className="rounded-xl bg-yesil/10 p-3 text-sm font-medium text-yesil">✓ Bugün için girildi, puanın eklendi.</p>;

  return (
    <form action={gonder} className="space-y-3">
      <input type="hidden" name="product_id" value={urunId} />
      <input type="hidden" name="kind" value={tur} />
      <input type="hidden" name="file_path" value={yol} />
      {tur === "icerik" ? (
        <div>
          <label className="etiket text-xs" htmlFor={`g-${tur}`}>Bugün paylaştığın içeriğin linki</label>
          <input id={`g-${tur}`} name="link" type="url" required className="girdi" placeholder="https://www.instagram.com/reel/..." />
        </div>
      ) : (
        <div>
          <label className="etiket text-xs" htmlFor={`g-${tur}`}>Story arşivinin ekran görüntüsü (bugünün 3 story&apos;si görünsün)</label>
          <input id={`g-${tur}`} type="file" accept="image/*" onChange={dosyaSec} className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-murekkep file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
          {yukleniyor && <p className="mt-1 text-xs text-soluk">Yükleniyor…</p>}
          {yol && <p className="mt-1 text-xs text-yesil">Görsel yüklendi.</p>}
        </div>
      )}
      {(hata || d.hata) && <p className="text-sm text-kirmizi">{hata || d.hata}</p>}
      <button className="btn-ana btn-kucuk" disabled={bekliyor || yukleniyor || (tur === "story" && !yol)}>{bekliyor ? "Gönderiliyor…" : "Bugün için gir"}</button>
    </form>
  );
}
