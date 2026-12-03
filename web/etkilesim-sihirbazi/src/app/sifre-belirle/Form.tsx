"use client";
import { useActionState } from "react";
import { sifreBelirle } from "./actions";

export function SifreFormu() {
  const [d, gonder, bekliyor] = useActionState(sifreBelirle, {});
  return (
    <form action={gonder} className="kart space-y-4 p-7">
      <div><label className="etiket" htmlFor="p1">Yeni şifre</label><input id="p1" name="password" type="password" autoComplete="new-password" minLength={8} className="girdi" required /></div>
      <div><label className="etiket" htmlFor="p2">Yeni şifre (tekrar)</label><input id="p2" name="password2" type="password" autoComplete="new-password" minLength={8} className="girdi" required /></div>
      {d.hata && <p className="text-sm text-kirmizi" role="alert">{d.hata}</p>}
      <button className="btn-ana w-full" disabled={bekliyor}>{bekliyor ? "Kaydediliyor…" : "Şifreyi kaydet ve eğitime geç"}</button>
    </form>
  );
}
