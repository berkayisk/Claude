"use client";
import { useActionState } from "react";
import { hesapGuncelle, sifreDegistir, type Sonuc } from "../actions";
import type { Profil } from "@/lib/tipler";

export function HesapFormu({ p }: { p: Profil }) {
  const [d, gonder, bekliyor] = useActionState<Sonuc, FormData>(hesapGuncelle, {});
  return (
    <form action={gonder} className="kart space-y-4 p-6">
      <h2 className="text-lg font-semibold">Bilgilerim</h2>
      <div><label className="etiket" htmlFor="full_name">Ad soyad</label><input id="full_name" name="full_name" defaultValue={p.full_name} className="girdi" /></div>
      <div><label className="etiket" htmlFor="phone">Telefon</label><input id="phone" name="phone" defaultValue={p.phone ?? ""} className="girdi" inputMode="tel" /></div>
      <div><label className="etiket" htmlFor="instagram">Instagram kullanıcı adı</label><input id="instagram" name="instagram" defaultValue={p.instagram ?? ""} className="girdi" placeholder="@hesabin" /></div>
      <label className="flex items-center gap-2.5 text-sm"><input type="checkbox" name="show_on_leaderboard" defaultChecked={p.show_on_leaderboard} className="size-4 accent-murekkep" />Lig sıralamasında adım görünsün (ad + soyadın baş harfi)</label>
      {d.hata && <p className="text-sm text-kirmizi">{d.hata}</p>}
      {d.tamam && <p className="text-sm text-yesil">Kaydedildi.</p>}
      <button className="btn-ana" disabled={bekliyor}>Kaydet</button>
    </form>
  );
}

export function SifreFormu() {
  const [d, gonder, bekliyor] = useActionState<Sonuc, FormData>(sifreDegistir, {});
  return (
    <form action={gonder} className="kart space-y-4 p-6">
      <h2 className="text-lg font-semibold">Şifre değiştir</h2>
      <div><label className="etiket" htmlFor="password">Yeni şifre</label><input id="password" name="password" type="password" autoComplete="new-password" className="girdi" /></div>
      <div><label className="etiket" htmlFor="password2">Yeni şifre (tekrar)</label><input id="password2" name="password2" type="password" autoComplete="new-password" className="girdi" /></div>
      {d.hata && <p className="text-sm text-kirmizi">{d.hata}</p>}
      {d.tamam && <p className="text-sm text-yesil">Şifren değişti.</p>}
      <button className="btn-ana" disabled={bekliyor}>Şifreyi değiştir</button>
    </form>
  );
}
