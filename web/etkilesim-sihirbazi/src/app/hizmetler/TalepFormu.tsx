"use client";
import { useActionState } from "react";
import Link from "next/link";
import { talepGonder, type TalepDurumu } from "./actions";

export function TalepFormu({ hizmetler }: { hizmetler: string[] }) {
  const [d, gonder, bekliyor] = useActionState<TalepDurumu, FormData>(talepGonder, {});
  if (d.tamam) {
    return (
      <div className="kart p-8">
        <p className="baslik text-3xl">Talebin bize ulaştı</p>
        <p className="mt-3 text-soluk">En geç bir iş günü içinde WhatsApp&apos;tan dönüş yapacağız.</p>
      </div>
    );
  }
  const h = (k: string) => d.alanlar?.[k] && <p className="mt-1 text-sm text-kirmizi">{d.alanlar[k]}</p>;
  return (
    <form action={gonder} className="kart grid gap-4 p-7 sm:grid-cols-2" noValidate>
      <div><label className="etiket" htmlFor="name">Ad soyad</label><input id="name" name="name" className="girdi" autoComplete="name" />{h("name")}</div>
      <div><label className="etiket" htmlFor="phone">Telefon</label><input id="phone" name="phone" className="girdi" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />{h("phone")}</div>
      <div><label className="etiket" htmlFor="email">E-posta (isteğe bağlı)</label><input id="email" name="email" type="email" className="girdi" autoComplete="email" /></div>
      <div><label className="etiket" htmlFor="business">İşletme / Instagram hesabı</label><input id="business" name="business" className="girdi" placeholder="@hesabin" /></div>
      <div className="sm:col-span-2">
        <label className="etiket" htmlFor="service">Hangi hizmet?</label>
        <select id="service" name="service" className="girdi">{hizmetler.map((x) => <option key={x}>{x}</option>)}<option>Emin değilim</option></select>
      </div>
      <div className="sm:col-span-2"><label className="etiket" htmlFor="message">Kısaca anlat</label><textarea id="message" name="message" rows={4} className="girdi" placeholder="Ne satıyorsun, şu an nasıl ilerliyor, ne istiyorsun?" /></div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-2.5 text-sm text-soluk">
          <input type="checkbox" name="kvkk" className="mt-0.5 size-4 accent-murekkep" />
          <span><Link href="/hukuki/kvkk" className="underline" target="_blank">KVKK Aydınlatma Metni</Link>&apos;ni okudum; bana dönüş yapılması için bilgilerimin işlenmesini kabul ediyorum.</span>
        </label>
        {h("kvkk")}
      </div>
      {d.hata && <p className="text-sm text-kirmizi sm:col-span-2">{d.hata}</p>}
      <div className="sm:col-span-2"><button className="btn-ana" disabled={bekliyor}>{bekliyor ? "Gönderiliyor…" : "Teklif iste"}</button></div>
    </form>
  );
}
