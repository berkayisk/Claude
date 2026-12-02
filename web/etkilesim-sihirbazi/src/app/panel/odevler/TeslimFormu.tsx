"use client";
import { useActionState, useState } from "react";
import { tarayiciIstemci } from "@/lib/supabase/client";
import { odevTeslim, type Sonuc } from "../actions";

export function TeslimFormu({ odevId, uid, tur, ipucu }: { odevId: string; uid: string; tur: string; ipucu: string }) {
  const [d, gonder, bekliyor] = useActionState<Sonuc, FormData>(odevTeslim, {});
  const [yukleniyor, setYukleniyor] = useState(false);
  const [yol, setYol] = useState("");
  const [dosyaHata, setDosyaHata] = useState("");

  async function dosyaSec(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    setDosyaHata("");
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { setDosyaHata("Dosya 20 MB'tan küçük olmalı."); return; }
    setYukleniyor(true);
    const uzanti = f.name.split(".").pop()?.toLowerCase() || "bin";
    const hedef = `${uid}/${odevId}-${Date.now()}.${uzanti}`;
    const { error } = await tarayiciIstemci().storage.from("odevler").upload(hedef, f, { upsert: false });
    setYukleniyor(false);
    if (error) setDosyaHata("Yüklenemedi, tekrar dene.");
    else setYol(hedef);
  }

  if (d.tamam) return <p className="rounded-xl bg-yesil/10 p-4 text-sm font-medium text-yesil">Teslim edildi, puanın eklendi.</p>;

  return (
    <form action={gonder} className="space-y-3 rounded-xl bg-zemin p-4">
      <input type="hidden" name="assignment_id" value={odevId} />
      <input type="hidden" name="file_path" value={yol} />
      {ipucu && <p className="text-xs text-soluk">Kanıt: {ipucu}</p>}
      {(tur === "link" || tur === "herhangi") && (
        <div><label className="etiket text-xs" htmlFor={`l-${odevId}`}>Link</label><input id={`l-${odevId}`} name="link" type="url" className="girdi" placeholder="https://www.instagram.com/reel/..." /></div>
      )}
      {(tur === "dosya" || tur === "herhangi") && (
        <div>
          <label className="etiket text-xs" htmlFor={`f-${odevId}`}>Ekran görüntüsü ya da dosya</label>
          <input id={`f-${odevId}`} type="file" accept="image/*,.pdf,.xlsx,.docx" onChange={dosyaSec} className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-murekkep file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
          {yukleniyor && <p className="mt-1 text-xs text-soluk">Yükleniyor…</p>}
          {yol && <p className="mt-1 text-xs text-yesil">Dosya yüklendi.</p>}
          {dosyaHata && <p className="mt-1 text-xs text-kirmizi">{dosyaHata}</p>}
          <p className="mt-1 text-xs text-soluk">Müşteri adı, numarası ve adresi görünüyorsa önce kapat.</p>
        </div>
      )}
      <div><label className="etiket text-xs" htmlFor={`n-${odevId}`}>Açıklama{tur === "metin" ? "" : " (isteğe bağlı)"}</label><textarea id={`n-${odevId}`} name="note" rows={tur === "metin" ? 4 : 2} className="girdi" /></div>
      {d.hata && <p className="text-sm text-kirmizi">{d.hata}</p>}
      <button className="btn-ana btn-kucuk" disabled={bekliyor || yukleniyor}>{bekliyor ? "Gönderiliyor…" : "Teslim et"}</button>
    </form>
  );
}
