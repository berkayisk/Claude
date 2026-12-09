import { staticFile } from "remotion";
import { ThumbnailTek } from "../../../bilesenler/Thumbnail";

const k = staticFile("thumb_kisi.png");
export const ThumbA = () => (
  <ThumbnailTek kisi={k} ust="BÖLÜM 1" satirlar={[{ metin: "İLK SİPARİŞE", boyut: 130 }, { metin: "7 ADIM", boyut: 290, kutu: true }]} emoji="📦" emojiPoz={{ x: 700, y: 720, boyut: 200, donme: -12 }} />
);
export const ThumbB = () => (
  <ThumbnailTek kisi={k} ust="BÖLÜM 1" satirlar={[{ metin: "TAKİPÇİ VAR", boyut: 150 }, { metin: "SİPARİŞ", boyut: 210, kutu: true }, { metin: "YOK MU?", boyut: 170 }]} />
);
export const ThumbC = () => (
  <ThumbnailTek kisi={k} ust="BÖLÜM 1" satirlar={[{ metin: "SİPARİŞ", boyut: 190 }, { metin: "GELMİYORSA", boyut: 150, kutu: true }, { metin: "BUNU İZLE", boyut: 150, renk: "#FFC247" }]} emoji="👀" emojiPoz={{ x: 760, y: 760, boyut: 170 }} />
);
