// t: başlangıç, b: bitiş (sn). Zamanlar taban videonun (girdiler/rN.mp4) saatine göre.
export type Olay =
  | { tip: "kanca" | "damga" | "altyazi" | "etiket"; t: number; b: number; y: number; yazi: string; renk?: "sari" | "yesil" | "beyaz" | "mavi" }
  | { tip: "kurye"; t: number; b: number; y: number; adimlar: { t: number; yazi: string }[] }
  | { tip: "liste"; t: number; b: number; y: number; maddeler: { t: number; yazi: string }[] }
  | { tip: "skor"; t: number; b: number; y: number; degisim: { t: number; skor: number }[] }
  | { tip: "kart"; t: number; b: number; y: number; ad: string; ozellik: { t: number; ad: string; puan: number }[] }
  | { tip: "sayac"; t: number; b: number; y: number; ad: string; hiz: { t: number; sn: number }[] };
export type Reel = { sure: number; olaylar: Olay[]; ses: { t: number; f: string; v?: number }[]; kesim: number[] };

export const REELS: Record<string, Reel> = {
  r1: {
    sure: 13.2, kesim: [1.6, 4.2, 7.2, 10.9],
    olaylar: [
      { tip: "kanca", t: 0, b: 3.9, y: 290, yazi: "Siparişiniz\nyola çıktı 🥤" },
      { tip: "etiket", t: 4.4, b: 7.0, y: 330, yazi: "Kuryemiz çok beğeniliyor 🫰" },
      { tip: "kanca", t: 7.4, b: 9.8, y: 290, yazi: "Kapınıza\ngeldik…" },
      { tip: "damga", t: 9.95, b: 10.9, y: 330, yazi: "TESLİM EDİLDİ", renk: "yesil" },
      { tip: "kanca", t: 11.0, b: 13.2, y: 290, yazi: "…sayılır 😂" },
      { tip: "kurye", t: 0.3, b: 13.2, y: 1330, adimlar: [{ t: 0.3, yazi: "Hazırlandı" }, { t: 1.6, yazi: "Yolda" }, { t: 9.95, yazi: "Teslim" }] },
    ],
    ses: [{ t: 0.05, f: "bildirim" }, { t: 1.6, f: "whoosh_giris", v: 0.3 }, { t: 4.4, f: "pop" }, { t: 9.95, f: "damga" }, { t: 11, f: "uyari", v: 0.35 }],
  },
  r2: {
    sure: 14.0, kesim: [2.6, 4.8, 7.8, 10.5],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.6, y: 270, yazi: "Dersin en ciddi\nkısmı başlıyor 🫡" },
      { tip: "liste", t: 0.7, b: 7.7, y: 1400, maddeler: [{ t: 1.2, yazi: "Havlu" }, { t: 4.0, yazi: "Paletler" }, { t: 6.9, yazi: "Terlik" }] },
      { tip: "altyazi", t: 7.85, b: 9.0, y: 1330, yazi: "Hadi gidelim." },
      { tip: "altyazi", t: 9.05, b: 10.45, y: 1330, yazi: "Bugün çok iyiydi 💙" },
      { tip: "kanca", t: 10.7, b: 14.0, y: 270, yazi: "Görev\ntamamlandı 🐥" },
      { tip: "etiket", t: 11.6, b: 14.0, y: 1370, yazi: "Günlük rutin · Bölüm 2" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 1.2, f: "onay1" }, { t: 4.0, f: "onay2" }, { t: 6.9, f: "onay3" }, { t: 10.7, f: "basari", v: 0.45 }],
  },
  r3: {
    sure: 11.8, kesim: [4.0, 5.5, 8.5],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.3, y: 270, yazi: "Sence\natlar mı? 🤔" },
      { tip: "damga", t: 2.9, b: 5.4, y: 310, yazi: "ATLADI", renk: "yesil" },
      { tip: "kanca", t: 5.55, b: 6.75, y: 270, yazi: "Peki bu?" },
      { tip: "damga", t: 7.0, b: 8.45, y: 310, yazi: "O DA ATLADI", renk: "yesil" },
      { tip: "kanca", t: 8.55, b: 10.35, y: 270, yazi: "Ya kaydırak? 😳" },
      { tip: "damga", t: 10.7, b: 11.8, y: 310, yazi: "3'TE 3", renk: "sari" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 0.9, f: "tik" }, { t: 1.4, f: "tik" }, { t: 1.9, f: "tik" }, { t: 2.9, f: "onay1" }, { t: 5.55, f: "pop" }, { t: 7.0, f: "onay2" }, { t: 8.55, f: "pop" }, { t: 10.7, f: "basari", v: 0.5 }],
  },
  r4: {
    sure: 11.6, kesim: [2.8, 5.5, 8.5],
    olaylar: [
      { tip: "kanca", t: 0, b: 1.35, y: 1000, yazi: "Son saniye,\nson atış 🏀" },
      { tip: "damga", t: 1.6, b: 2.75, y: 1060, yazi: "KAÇTI 😬", renk: "beyaz" },
      { tip: "damga", t: 4.4, b: 5.45, y: 1060, yazi: "YİNE KAÇTI 😅", renk: "beyaz" },
      { tip: "damga", t: 6.9, b: 8.45, y: 1060, yazi: "BASKET! 🔥", renk: "sari" },
      { tip: "damga", t: 10.1, b: 11.6, y: 1060, yazi: "SMAÇ! 💥", renk: "sari" },
      { tip: "skor", t: 0.2, b: 11.6, y: 1350, degisim: [{ t: 6.9, skor: 2 }, { t: 10.1, skor: 4 }] },
    ],
    ses: [{ t: 0.05, f: "bildirim", v: 0.4 }, { t: 1.6, f: "uyari", v: 0.3 }, { t: 4.4, f: "uyari", v: 0.3 }, { t: 6.9, f: "basari", v: 0.5 }, { t: 10.1, f: "boom", v: 0.6 }, { t: 10.25, f: "basari", v: 0.5 }],
  },
  r5: {
    sure: 16.2, kesim: [2.4, 5.6, 9.8, 13.2],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.6, y: 270, yazi: "Suda nefes vermeyi\npipetle öğretiyorum 🥤" },
      { tip: "etiket", t: 2.8, b: 5.5, y: 300, yazi: "1 · Önce bardağın içine üfle" },
      { tip: "altyazi", t: 5.7, b: 7.8, y: 1330, yazi: "Oğlum çok iyi yapıyorsun ya,\ntebrik ederim!" },
      { tip: "altyazi", t: 7.85, b: 9.7, y: 1330, yazi: "Hadi, o nefesi\nberaber yapalım." },
      { tip: "etiket", t: 9.9, b: 13.1, y: 300, yazi: "2 · Şimdi aynısı suyun içinde" },
      { tip: "damga", t: 14.8, b: 16.2, y: 300, yazi: "ÇAK! ✋", renk: "sari" },
      { tip: "altyazi", t: 13.4, b: 16.2, y: 1290, yazi: "Çocuğun sudan çekiniyorsa\nDM'den “YÜZME” yaz", renk: "mavi" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 2.8, f: "pop" }, { t: 9.9, f: "pop" }, { t: 14.8, f: "onay4" }],
  },
  r6: {
    sure: 8.97, kesim: [2.2, 3.9, 5.97],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.6, y: 270, yazi: "Kıpırdayan\nkaybeder 🥤" },
      { tip: "sayac", t: 0.0, b: 3.9, y: 1330, ad: "Batuhan Hoca", hiz: [{ t: 0.26, sn: 0 }, { t: 2.2, sn: 4.85 }, { t: 3.2, sn: 5.85 }] },
      { tip: "sayac", t: 3.95, b: 8.97, y: 1330, ad: "Öğrencim", hiz: [{ t: 6.92, sn: 0 }, { t: 7.22, sn: 0.3 }] },
      { tip: "damga", t: 3.3, b: 3.88, y: 300, yazi: "DÜŞTÜ!", renk: "beyaz" },
      { tip: "kanca", t: 4.1, b: 6.6, y: 270, yazi: "Sıra bende 😎" },
      { tip: "damga", t: 7.35, b: 8.97, y: 300, yazi: "BİTTİ 😂", renk: "sari" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 3.3, f: "uyari", v: 0.4 }, { t: 4.1, f: "pop" }, { t: 7.35, f: "damga" }],
  },
  r7: {
    sure: 10.7, kesim: [2.5, 5.3, 7.9],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.5, y: 270, yazi: "Öğrencimle ders\nöncesi toplantı 🤝" },
      { tip: "altyazi", t: 2.6, b: 3.9, y: 1240, yazi: "🧔 Bugünkü hedefimiz ne?" },
      { tip: "altyazi", t: 3.95, b: 5.25, y: 1240, yazi: "🦈 Su tabancası.", renk: "mavi" },
      { tip: "altyazi", t: 5.35, b: 6.6, y: 1240, yazi: "🧔 Peki yüzme?" },
      { tip: "altyazi", t: 6.65, b: 8.2, y: 1240, yazi: "🦈 Zaman kalırsa hocam.", renk: "mavi" },
      { tip: "altyazi", t: 8.3, b: 10.7, y: 1240, yazi: "🧔 …Anlaştık." },
      { tip: "etiket", t: 2.6, b: 10.7, y: 1420, yazi: "temsilî altyazıdır 😄" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 2.6, f: "blip1" }, { t: 3.95, f: "blip3" }, { t: 5.35, f: "blip1" }, { t: 6.65, f: "blip3" }, { t: 8.3, f: "blip2" }],
  },
  r8: {
    sure: 16.7, kesim: [2.6, 5.0, 7.3, 9.6, 11.9, 14.1],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.5, y: 270, yazi: "Veli: “Bütün ders\noyun oynadılar.”" },
      { tip: "kanca", t: 2.7, b: 4.95, y: 270, yazi: "Bardak taşımak" }, { tip: "damga", t: 3.3, b: 4.95, y: 420, yazi: "= DENGE", renk: "sari" },
      { tip: "kanca", t: 5.1, b: 7.25, y: 270, yazi: "Pipetle üflemek" }, { tip: "damga", t: 5.7, b: 7.25, y: 420, yazi: "= NEFES", renk: "sari" },
      { tip: "kanca", t: 7.4, b: 9.55, y: 1000, yazi: "Basket atmak" }, { tip: "damga", t: 8.0, b: 9.55, y: 1150, yazi: "= SUDA RAHATLIK", renk: "sari" },
      { tip: "kanca", t: 9.7, b: 11.85, y: 270, yazi: "Halkaya atlamak" }, { tip: "damga", t: 10.3, b: 11.85, y: 420, yazi: "= CESARET", renk: "sari" },
      { tip: "kanca", t: 12.0, b: 14.05, y: 270, yazi: "Kaydıraktan inmek" }, { tip: "damga", t: 12.6, b: 14.05, y: 420, yazi: "= SUYA GÜVEN", renk: "sari" },
      { tip: "altyazi", t: 14.2, b: 16.7, y: 1290, yazi: "Oynarken öğreniyorlar.\nDers için DM'den “YÜZME” yaz", renk: "mavi" },
    ],
    ses: [{ t: 0.05, f: "whoosh_giris", v: 0.35 }, { t: 3.3, f: "onay1" }, { t: 5.7, f: "onay2" }, { t: 8.0, f: "onay3" }, { t: 10.3, f: "onay4" }, { t: 12.6, f: "onay1" }, { t: 14.2, f: "pop" }],
  },
  r9: {
    sure: 9.9, kesim: [1.9, 5.4, 7.5],
    olaylar: [
      { tip: "kanca", t: 0, b: 1.85, y: 280, yazi: "SON DAKİKA:\nyeni transfer 🏐" },
      { tip: "kart", t: 2.0, b: 9.9, y: 1130, ad: "SARI BONE", ozellik: [{ t: 2.3, ad: "Atış gücü", puan: 99 }, { t: 3.6, ad: "Su sevgisi", puan: 100 }, { t: 5.6, ad: "Eve gitme isteği", puan: 2 }] },
      { tip: "kanca", t: 7.6, b: 9.0, y: 280, yazi: "Hoca ne dedi?" },
      { tip: "damga", t: 9.05, b: 9.9, y: 300, yazi: "“SÜPER!”", renk: "sari" },
    ],
    ses: [{ t: 0.05, f: "bildirim", v: 0.45 }, { t: 2.3, f: "onay1" }, { t: 3.6, f: "onay2" }, { t: 5.6, f: "uyari", v: 0.35 }, { t: 7.6, f: "pop", v: 0.35 }, { t: 9.05, f: "basari", v: 0.35 }],
  },
  r10: {
    sure: 13.6, kesim: [3.4, 6.4, 10.0],
    olaylar: [
      { tip: "kanca", t: 0, b: 3.3, y: 280, yazi: "Büyüyünce bu günü\nhatırlamayacak." },
      { tip: "kanca", t: 3.6, b: 6.3, y: 280, yazi: "Hocasının elini\ntuttuğunu da." },
      { tip: "kanca", t: 6.7, b: 9.8, y: 280, yazi: "Ama yüzmeyi\nhiç unutmayacak 💙" },
      { tip: "altyazi", t: 10.6, b: 13.6, y: 1330, yazi: "Sana yüzmeyi öğreten\nkişiyi etiketle", renk: "mavi" },
    ],
    ses: [{ t: 10.6, f: "pop", v: 0.25 }],
  },
  r11: {
    sure: 15.8, kesim: [2.4, 5.4, 8.0, 10.4, 12.8],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.35, y: 280, yazi: "Doğal ortamında\nbir köpekbalığı 🦈" },
      { tip: "etiket", t: 2.5, b: 15.8, y: 290, yazi: "🎥 BELGESEL" },
      { tip: "altyazi", t: 2.6, b: 5.3, y: 1290, yazi: "Tehlike sezince\nsuyun altına saklanır." },
      { tip: "altyazi", t: 5.5, b: 7.9, y: 1290, yazi: "Sonra hiç beklemediğiniz\nyerden çıkar." },
      { tip: "altyazi", t: 8.1, b: 10.3, y: 1290, yazi: "Avını asla bırakmaz.\n(Av: karton bardak)" },
      { tip: "altyazi", t: 10.5, b: 12.7, y: 1290, yazi: "İnsana alışması\nbir “çak” sürer." },
      { tip: "altyazi", t: 12.9, b: 15.8, y: 1290, yazi: "Ders biter.\nO bitmesini istemez." },
    ],
    ses: [{ t: 0.05, f: "boom", v: 0.4 }, { t: 5.5, f: "whoosh_giris", v: 0.3 }, { t: 8.1, f: "pop", v: 0.35 }, { t: 10.5, f: "pop", v: 0.35 }, { t: 12.9, f: "pop", v: 0.3 }],
  },
  r12: {
    sure: 10.8, kesim: [2.5, 4.5, 6.0],
    olaylar: [
      { tip: "kanca", t: 0, b: 2.4, y: 270, yazi: "Görev:\nkaydırak 🚀" },
      { tip: "etiket", t: 2.6, b: 4.4, y: 300, yazi: "Astronot kapsüle girdi" },
      { tip: "etiket", t: 4.6, b: 5.95, y: 300, yazi: "Son kontroller yapılıyor" },
      { tip: "damga", t: 6.1, b: 6.8, y: 290, yazi: "3", renk: "beyaz" },
      { tip: "damga", t: 6.85, b: 7.55, y: 290, yazi: "2", renk: "beyaz" },
      { tip: "damga", t: 7.6, b: 8.3, y: 290, yazi: "1", renk: "beyaz" },
      { tip: "damga", t: 8.35, b: 9.45, y: 290, yazi: "FIRLATMA!", renk: "sari" },
      { tip: "damga", t: 9.6, b: 10.8, y: 290, yazi: "İNİŞ BAŞARILI", renk: "yesil" },
    ],
    ses: [{ t: 0.05, f: "bildirim", v: 0.4 }, { t: 2.6, f: "blip1" }, { t: 4.6, f: "blip2" }, { t: 6.1, f: "blip1" }, { t: 6.85, f: "blip1" }, { t: 7.6, f: "blip1" }, { t: 8.35, f: "whoosh_giris", v: 0.6 }, { t: 9.6, f: "basari", v: 0.45 }],
  },
};
