// Shopier "Otomatik Sipariş Bildirimi" (OSB) çözümleme. Saf fonksiyonlar; Next.js'e bağımlı değil.
// Shopier her siparişte form verisiyle POST eder: res = base64 JSON, hash = HMAC-SHA256(res + kullanıcı adı, anahtar) hex.
import { createHmac, timingSafeEqual } from "node:crypto";

export type ShopierSiparis = {
  siparisNo: string;
  eposta: string;
  ad: string;
  urunNolari: string[];
  urunAdlari: string;
  fiyat: number | null;
  test: boolean;
};

export function imzaGecerli(res: string, hash: string, kullanici: string, anahtar: string): boolean {
  if (!res || !hash || !kullanici || !anahtar) return false;
  const beklenen = createHmac("sha256", anahtar).update(res + kullanici).digest("hex");
  const a = Buffer.from(beklenen), b = Buffer.from(hash.trim().toLowerCase());
  return a.length === b.length && timingSafeEqual(a, b);
}

const metin = (x: unknown) => (x == null ? "" : String(x).trim());

export function siparisiOku(j: Record<string, unknown>): ShopierSiparis {
  const nolar = new Set<string>();
  metin(j.productid).split(",").map((x) => x.trim()).filter(Boolean).forEach((x) => nolar.add(x));
  const sepet = j.chartdetails ?? j.chatdetails ?? j.cartdetails;
  const liste = typeof sepet === "string" ? (() => { try { return JSON.parse(sepet); } catch { return []; } })() : sepet;
  if (Array.isArray(liste)) {
    for (const k of liste) {
      if (k && typeof k === "object") {
        const o = k as Record<string, unknown>;
        const no = metin(o.productid ?? o.product_id ?? o.id);
        if (no) nolar.add(no);
      }
    }
  }
  const fiyat = Number(metin(j.price).replace(",", "."));
  return {
    siparisNo: metin(j.orderid),
    eposta: metin(j.email).toLowerCase(),
    ad: [metin(j.buyername), metin(j.buyersurname)].filter(Boolean).join(" "),
    urunNolari: [...nolar],
    urunAdlari: metin(j.productlist),
    fiyat: Number.isFinite(fiyat) && metin(j.price) !== "" ? fiyat : null,
    test: metin(j.istest) === "1" || j.istest === true,
  };
}

export function resCoz(res: string): Record<string, unknown> {
  return JSON.parse(Buffer.from(res, "base64").toString("utf8"));
}

// Shopier ürün linkinden ürün numarası: linkteki en uzun rakam dizisi (en az 5 hane)
export function linktenUrunNo(link: string | null | undefined): string | null {
  const eslesme = (link ?? "").match(/\d{5,}/g);
  return eslesme ? eslesme.sort((a, b) => b.length - a.length)[0] : null;
}
