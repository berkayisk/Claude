// Sitenin sabit bilgileri. Şirket bilgileri hukuki sayfalarda ve altbilgide kullanılır: yayından önce doldur.
export const SITE = {
  ad: "Etkileşim Sihirbazı",
  kisaAd: "Etkileşim Sihirbazı",
  aciklama:
    "Stoksuz ve şirketsiz satış yapanlar için sosyal medya eğitimi, hazır içerik paketleri ve sosyal medya yönetimi.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  // Shopier mağaza adresi; ürüne özel link girilmemişse "Satın al" buraya gider
  shopier: process.env.NEXT_PUBLIC_SHOPIER || "",
  instagram: "https://www.instagram.com/etkilesimsihirbazi/",
  eposta: "iletisim@alanadin.com",
  // KVKK metninde veri sorumlusu ve altbilgide işletme olarak görünür
  sirket: {
    unvan: "[ŞİRKET / ŞAHIS İŞLETMESİ ÜNVANI]",
    adres: "[İŞ ADRESİ]",
    vergiDairesiNo: "[VERGİ DAİRESİ / VERGİ NO]",
    mersis: "[MERSİS NO, varsa]",
    telefon: "[TELEFON]",
    kep: "[KEP ADRESİ, varsa]",
  },
};

export function whatsappLink(mesaj: string) {
  const no = SITE.whatsapp.replace(/\D/g, "");
  return no ? `https://wa.me/${no}?text=${encodeURIComponent(mesaj)}` : SITE.instagram;
}

export function tl(n: number | null | undefined) {
  if (n == null) return "";
  return new Intl.NumberFormat("tr-TR").format(n) + " TL";
}
