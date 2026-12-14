import { staticFile } from "remotion";
import { ThumbnailTek } from "../../../bilesenler/Thumbnail";
import { ReelsKapak } from "../../../bilesenler/ReelsKapak";

const k = staticFile("thumb_kisi.png");
const f = staticFile("thumb_arka.jpg");

// YouTube thumbnail (1280x720): 3 seçenek, "Test ve karşılaştır" ile denenebilir
export const Thumb1 = () => (
  <ThumbnailTek kisi={k} ust="E-TİCARET" satirlar={[{ metin: "UCUZA SATMAK", boyut: 130 }, { metin: "SENİ BATIRIR", boyut: 165, kutu: true }]} emoji="📉" emojiPoz={{ x: 720, y: 740, boyut: 190, donme: -10 }} />
);
export const Thumb2 = () => (
  <ThumbnailTek kisi={k} ust="E-TİCARET" satirlar={[{ metin: "FİYAT", boyut: 200 }, { metin: "KIRMAYI", boyut: 160, kutu: true }, { metin: "BIRAK!", boyut: 160, renk: "#FFC247" }]} emoji="🏷️" emojiPoz={{ x: 740, y: 760, boyut: 180, donme: 12 }} />
);
export const Thumb3 = () => (
  <ThumbnailTek kisi={k} ust="E-TİCARET" satirlar={[{ metin: "350'YE SATAN", boyut: 130 }, { metin: "ZARAR EDER", boyut: 165, kutu: true }]} emoji="💸" emojiPoz={{ x: 730, y: 750, boyut: 190, donme: -8 }} />
);

// Reels kapakları (1080x1920)
const rk = { kisi: k, foto: f, ust: "SIFIRDAN SATIŞA" };
export const Kapak1 = () => <ReelsKapak {...rk} satirlar={[{ metin: "FİYAT KIRMAK", boyut: 140 }, { metin: "SENİ BATIRIR", boyut: 150, kutu: true }]} emoji="📦" />;
export const Kapak2 = () => <ReelsKapak {...rk} satirlar={[{ metin: "AYNI ÜRÜN", boyut: 150 }, { metin: "KİM KAZANIR?", boyut: 150, kutu: true }]} emoji="👕" />;
export const Kapak3 = () => <ReelsKapak {...rk} satirlar={[{ metin: "UCUZA SATMA", boyut: 140 }, { metin: "DEĞERİ ANLAT", boyut: 150, kutu: true }]} emoji="💎" />;
