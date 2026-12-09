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

// Arka plan / süs seçenekleri (aynı yazı: İLK SİPARİŞE 7 ADIM)
import { ThumbnailSahne } from "../../../bilesenler/ThumbnailSahne";
const f = staticFile("thumb_arka.jpg");
const yazi = [{ metin: "İLK SİPARİŞE", boyut: 120 }, { metin: "7 ADIM", boyut: 240, kutu: true }];
export const ThumbD = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={yazi} arka="bulanik" sus="noktalar" />;
export const ThumbE = () => <ThumbnailSahne kisi={k} ust="BÖLÜM 1" satirlar={yazi} arka="lacivert" sus="merdiven" />;
export const ThumbF = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={yazi} arka="bulanik" sus="yol" />;
export const ThumbG = () => <ThumbnailSahne kisi={k} ust="BÖLÜM 1" satirlar={yazi} arka="jenerik" sus="telefon" vurgu="#E6245E" />;
export const ThumbH = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={yazi} arka="bulanik" sus="telefon" />;

// Seçilenler (2026-12-09): F zemini × 2 yazı, H zemini × "Sipariş gelmiyorsa bunu izle"
export const Thumb1 = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={yazi} arka="bulanik" sus="yol" />;
export const Thumb2 = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={[{ metin: "TAKİPÇİ VAR", boyut: 120 }, { metin: "SİPARİŞ", boyut: 170, kutu: true }, { metin: "YOK MU?", boyut: 130 }]} arka="bulanik" sus="yol" />;
export const Thumb3 = () => <ThumbnailSahne kisi={k} foto={f} ust="BÖLÜM 1" satirlar={[{ metin: "SİPARİŞ", boyut: 150 }, { metin: "GELMİYORSA", boyut: 120, kutu: true }, { metin: "BUNU İZLE", boyut: 120, renk: "#FFC247" }]} arka="bulanik" sus="telefon" />;

// Reels kapakları (2026-12-09): YouTube thumbnail fotoğrafı, dikey
import { ReelsKapak } from "../../../bilesenler/ReelsKapak";
const rk = { kisi: k, foto: f, ust: "SIFIRDAN SATIŞA" };
export const Kapak1 = () => <ReelsKapak {...rk} satirlar={[{ metin: "HERKES SATIYOR", boyut: 130 }, { metin: "DİYE SATMA!", boyut: 175, kutu: true }]} emoji="📦" />;
export const Kapak2 = () => <ReelsKapak {...rk} satirlar={[{ metin: "PROFİLİN", boyut: 140 }, { metin: "SENİN VİTRİNİN", boyut: 140, kutu: true }]} emoji="🛍️" />;
export const Kapak3 = () => <ReelsKapak {...rk} satirlar={[{ metin: "HER İÇERİK", boyut: 150 }, { metin: "SATIŞ GETİRMEZ", boyut: 140, kutu: true }]} emoji="🎬" />;
export const Kapak4 = () => <ReelsKapak {...rk} satirlar={[{ metin: "MÜŞTERİYE", boyut: 150 }, { metin: "BÖYLE YAZ", boyut: 190, kutu: true }]} emoji="💬" />;
export const Kapak5 = () => <ReelsKapak {...rk} satirlar={[{ metin: "ALMADI DİYE", boyut: 150 }, { metin: "VAZGEÇME", boyut: 200, kutu: true }]} emoji="🔁" />;
