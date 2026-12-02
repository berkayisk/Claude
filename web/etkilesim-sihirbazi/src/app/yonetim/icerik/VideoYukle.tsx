"use client";
import { useState } from "react";
import { tarayiciIstemci } from "@/lib/supabase/client";
import { dersVideosu } from "../actions";

export default function VideoYukle({ dersId, urunSlug, mevcut }: { dersId: string; urunSlug: string; mevcut: string | null }) {
  const [durum, setDurum] = useState<string>("");
  async function yukle(e: React.ChangeEvent<HTMLInputElement>) {
    const dosya = e.target.files?.[0];
    if (!dosya) return;
    setDurum(`Yükleniyor… (${Math.round(dosya.size / 1048576)} MB)`);
    const uzanti = dosya.name.split(".").pop()?.toLowerCase() || "mp4";
    const yol = `${urunSlug}/${dersId}.${uzanti}`;
    const { error } = await tarayiciIstemci().storage.from("videolar").upload(yol, dosya, { upsert: true, contentType: dosya.type || "video/mp4" });
    if (error) { setDurum(`Hata: ${error.message}`); return; }
    await dersVideosu(dersId, yol);
    setDurum("Yüklendi ✓");
  }
  return (
    <div className="text-xs">
      <label className="cursor-pointer underline">
        {mevcut ? "Videoyu değiştir" : "Video yükle"}
        <input type="file" accept="video/mp4,video/webm,video/quicktime" className="sr-only" onChange={yukle} />
      </label>
      {mevcut && !durum && <span className="ml-2 text-yesil">● video var</span>}
      {durum && <span className="ml-2">{durum}</span>}
    </div>
  );
}
