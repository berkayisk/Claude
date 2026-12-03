"use client";
import { useActionState } from "react";
import { sifirlamaLinki } from "../sifre-belirle/actions";

export function SifirlamaFormu() {
  const [d, gonder, bekliyor] = useActionState(sifirlamaLinki, {});
  if (d.tamam) return <p className="kart p-7">Bu e-postayla bir hesap varsa şifre belirleme linki gönderildi. Gelen kutunu (ve spam klasörünü) kontrol et.</p>;
  return (
    <form action={gonder} className="kart space-y-4 p-7">
      <div><label className="etiket" htmlFor="email">E-posta</label><input id="email" name="email" type="email" autoComplete="email" className="girdi" required /></div>
      {d.hata && <p className="text-sm text-kirmizi" role="alert">{d.hata}</p>}
      <button className="btn-ana w-full" disabled={bekliyor}>{bekliyor ? "Gönderiliyor…" : "Link gönder"}</button>
    </form>
  );
}
