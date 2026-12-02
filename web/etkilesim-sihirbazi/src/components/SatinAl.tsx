import { SITE, whatsappLink } from "@/lib/site";
import type { Urun } from "@/lib/tipler";

// Satış Shopier'da yapılır: ürünün Shopier linkine, yoksa Shopier mağazasına gider.
// Fiyatı olmayan hizmetler WhatsApp'tan teklif ister.
// Cayma istisnası onayı ve satış sözleşmeleri Shopier'ın ödeme adımında alınır.
export function SatinAl({ urun, sinif = "btn-ana", metin }: { urun: Urun; sinif?: string; metin?: string }) {
  const teklif = urun.price == null;
  const href = teklif
    ? whatsappLink(`Merhaba, "${urun.title}" için teklif almak istiyorum.`)
    : urun.payment_url || SITE.shopier || whatsappLink(`Merhaba, "${urun.title}" almak istiyorum.`);
  const yazi = metin ?? (teklif ? "Teklif iste" : `${urun.title} satın al`);
  const not = urun.kind === "icerik" ? "Ödeme Shopier üzerinden alınır; paket WhatsApp'tan teslim edilir." : "Ödeme Shopier üzerinden alınır; giriş bilgilerin WhatsApp'tan gelir.";
  return (
    <div>
      <a href={href} className={sinif} target="_blank" rel="noreferrer">{yazi}</a>
      {!teklif && <p className="mt-2 text-xs text-soluk">{not}</p>}
    </div>
  );
}
