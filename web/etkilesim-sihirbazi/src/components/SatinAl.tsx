"use client";
import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import type { Urun } from "@/lib/tipler";

// Ödeme linki varsa ödeme sayfasına, yoksa WhatsApp'a gider.
// Dijital içerikte cayma hakkı istisnası için onay kutusu zorunlu.
export function SatinAl({ urun, sinif = "btn-ana", metin }: { urun: Urun; sinif?: string; metin?: string }) {
  const [onay, setOnay] = useState(false);
  const teklif = urun.price == null;
  const href = urun.payment_url || whatsappLink(`Merhaba, "${urun.title}" ${teklif ? "için teklif almak" : "almak"} istiyorum.`);
  const yazi = metin ?? (teklif ? "Teklif iste" : `${urun.title} satın al`);

  if (teklif) {
    return <a href={href} className={sinif} target="_blank" rel="noreferrer">{yazi}</a>;
  }
  return (
    <div className="max-w-md">
      <label className="mb-3 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-soluk">
        <input type="checkbox" checked={onay} onChange={(e) => setOnay(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-murekkep" />
        <span>
          <Link href="/hukuki/on-bilgilendirme" className="underline" target="_blank">Ön Bilgilendirme Formu</Link>&apos;nu ve{" "}
          <Link href="/hukuki/mesafeli-satis" className="underline" target="_blank">Mesafeli Satış Sözleşmesi</Link>&apos;ni okudum. Dijital içeriğe erişimin hemen açılmasını istiyorum; bu nedenle cayma hakkımın olmadığını biliyorum.
        </span>
      </label>
      <a
        href={onay ? href : undefined}
        aria-disabled={!onay}
        onClick={(e) => { if (!onay) e.preventDefault(); }}
        className={`${sinif} ${onay ? "" : "cursor-not-allowed opacity-45 hover:translate-y-0 hover:shadow-none"}`}
        target="_blank"
        rel="noreferrer"
      >
        {yazi}
      </a>
      <p className="mt-2 text-xs text-soluk">Giriş bilgilerin ödemeden sonra WhatsApp&apos;tan gelir.</p>
    </div>
  );
}
