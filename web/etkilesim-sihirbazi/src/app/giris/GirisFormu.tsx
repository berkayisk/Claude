"use client";
import { useActionState } from "react";
import { girisYap } from "./actions";

export function GirisFormu({ sonra }: { sonra?: string }) {
  const [d, gonder, bekliyor] = useActionState(girisYap, {});
  return (
    <form action={gonder} className="kart space-y-4 p-7">
      <input type="hidden" name="sonra" value={sonra ?? ""} />
      <div><label className="etiket" htmlFor="email">E-posta</label><input id="email" name="email" type="email" autoComplete="email" className="girdi" required /></div>
      <div><label className="etiket" htmlFor="password">Şifre</label><input id="password" name="password" type="password" autoComplete="current-password" className="girdi" required /></div>
      {d.hata && <p className="text-sm text-kirmizi" role="alert">{d.hata}</p>}
      <button className="btn-ana w-full" disabled={bekliyor}>{bekliyor ? "Giriş yapılıyor…" : "Giriş yap"}</button>
    </form>
  );
}
