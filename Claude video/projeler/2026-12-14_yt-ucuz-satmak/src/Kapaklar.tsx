import { staticFile } from "remotion";
import { Kapak } from "../../../bilesenler/Kapak";

// youtube-kapak skill'i ile (2026-12-14). Kareler: kapak_kare/ temas sayfasından 11 (parmak, uyarı), 04 (eller, "dur"), 02 (gülümseme)
const kisi = (n: string) => staticFile(`kapak_kisi_${n}.png`);
const arka = (n: string) => staticFile(`kapak_arka_${n}.jpg`);
const SARI = "#FFD400", YESIL = "#2BD46A", TURUNCU = "#FF8A00";

// YouTube: 3 farklı düzen ("Test ve karşılaştır" için)
export const Thumb1 = () => (
  <Kapak oran="yatay" duzen="rakam" kisi={kisi("11")} arka={arka("11")} renk={SARI} ust="Aynı ürün"
    rakam={{ eski: "500 ₺", yeni: "350 ₺", not: "Zarar!" }} emoji="📉" />
);
export const Thumb2 = () => (
  <Kapak oran="yatay" duzen="kelime" kisi={kisi("04")} arka={arka("04")} renk={SARI}
    satirlar={[{ metin: "Ucuza satan", boyut: 200 }, { metin: "batar!", vurgu: true, boyut: 330 }]} emoji="💸" />
);
export const Thumb3 = () => (
  <Kapak oran="yatay" duzen="karsi" kisi={kisi("02")} renk={SARI} ust="Aynı atlet"
    sol={{ baslik: "350 ₺", alt: "Zarar", iyi: false }} sag={{ baslik: "500 ₺", alt: "Kâr", iyi: true }} kisiYukseklik={880} />
);

// Reels kapakları (dikey; yazı ortadaki 3:4 alanda, profil ızgarası kırpsa da okunur)
export const Kapak1 = () => (
  <Kapak oran="dikey" duzen="kelime" kisi={kisi("04")} arka={arka("04")} renk={TURUNCU}
    satirlar={[{ metin: "Fiyat kırmak", boyut: 150 }, { metin: "seni batırır", vurgu: true, boyut: 150 }]} emoji="📦" />
);
export const Kapak2 = () => (
  <Kapak oran="dikey" duzen="karsi" kisi={kisi("11")} renk={SARI} ust="Aynı atlet"
    sol={{ baslik: "350 ₺", alt: "Zarar", iyi: false }} sag={{ baslik: "500 ₺", alt: "Kâr", iyi: true }} kisiYukseklik={1100} />
);
export const Kapak3 = () => (
  <Kapak oran="dikey" duzen="rakam" kisi={kisi("02")} arka={arka("02")} renk={YESIL} ust="Değeri anlatınca"
    rakam={{ eski: "500 ₺", yeni: "1.500 ₺", not: "Ucuza satma" }} />
);
export const Kapak4 = () => (
  <Kapak oran="dikey" duzen="kelime" kisi={kisi("11")} arka={arka("11")} renk="#2EC5FF"
    satirlar={[{ metin: "Kendi sitende de", boyut: 130 }, { metin: "gider bitmez", vurgu: true, boyut: 150 }]} emoji="🧾" />
);
export const Kapak5 = () => (
  <Kapak oran="dikey" duzen="kelime" kisi={kisi("04")} arka={arka("04")} renk="#FF3B30"
    satirlar={[{ metin: "Fiyat kırmayı", boyut: 150 }, { metin: "BIRAK", vurgu: true, boyut: 230 }]} emoji="✋" />
);
