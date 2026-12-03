"use client";
import { useActionState } from "react";
import { uyeOlustur, sifreSifirla, type UyeSonucu } from "../actions";

export function YeniUye({ urunler }: { urunler: { id: string; title: string; kind: string }[] }) {
  const [d, gonder, bekliyor] = useActionState<UyeSonucu, FormData>(uyeOlustur, {});
  return (
    <div className="kart p-6">
      <h2 className="text-lg font-semibold">Yeni üye ve erişim</h2>
      <p className="mt-1 text-sm text-soluk">Shopier siparişleri üyeyi kendiliğinden açar. Burası elle eklemek için (otomatik açılamayan sipariş, hediye erişim); şifre otomatik üretilir, giriş bilgilerini WhatsApp&apos;tan gönderirsin.</p>
      <form action={gonder} className="mt-5 grid gap-4 sm:grid-cols-3">
        <div><label className="etiket" htmlFor="u-ad">Ad soyad</label><input id="u-ad" name="full_name" className="girdi" required /></div>
        <div><label className="etiket" htmlFor="u-ep">E-posta</label><input id="u-ep" name="email" type="email" className="girdi" required /></div>
        <div><label className="etiket" htmlFor="u-tel">Telefon</label><input id="u-tel" name="phone" className="girdi" placeholder="05xx..." /></div>
        <fieldset className="sm:col-span-3">
          <legend className="etiket">Erişim verilecek ürünler</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {urunler.map((u) => (
              <label key={u.id} className="flex items-center gap-2 text-sm"><input type="checkbox" name="products" value={u.id} className="size-4 accent-murekkep" />{u.title}</label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-3"><button className="btn-ana" disabled={bekliyor}>{bekliyor ? "Oluşturuluyor…" : "Üyeyi oluştur"}</button></div>
      </form>
      {d.hata && <p className="mt-4 text-sm text-kirmizi">{d.hata}</p>}
      {d.sifre && (
        <div className="mt-5 rounded-xl bg-sari-acik p-5">
          <p className="font-semibold">{d.ad} oluşturuldu.</p>
          <p className="mt-2 text-sm">E-posta: <code>{d.eposta}</code> · Şifre: <code className="font-bold">{d.sifre}</code></p>
          <p className="mt-1 text-xs text-soluk">Şifre bir daha gösterilmez; şimdi gönder.</p>
          {d.whatsapp && <a href={d.whatsapp} target="_blank" rel="noreferrer" className="btn-ana btn-kucuk mt-3">Giriş bilgilerini WhatsApp&apos;tan gönder</a>}
        </div>
      )}
    </div>
  );
}

export function SifreSifirla({ uid, eposta }: { uid: string; eposta: string }) {
  const [d, gonder, bekliyor] = useActionState<UyeSonucu, FormData>(sifreSifirla, {});
  return (
    <form action={gonder} className="inline">
      <input type="hidden" name="user_id" value={uid} />
      <input type="hidden" name="email" value={eposta} />
      {d.sifre ? <span className="text-xs">Yeni şifre: <code className="font-bold">{d.sifre}</code></span>
        : <button className="text-xs underline" disabled={bekliyor}>Şifre sıfırla</button>}
      {d.hata && <span className="text-xs text-kirmizi"> {d.hata}</span>}
    </form>
  );
}
