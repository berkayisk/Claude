# yt-ucuz-satmak  (2026-12-14)

## B-roll (kullanıcı onayı: ilk 4 madde, internetten; yapay/yabancı hissi vermeyenler)
Mixkit (ücretsiz, ticari serbest), `girdiler/broll/`. `ders_ayar.json` → `"broll"` (kaynak sn), Ders.tsx `tam: true` = tam ekran ara görüntü,
kartlar ve altyazı üstte kalır, efekt sesi yok; dikey kaynakta bulanık dolgu + solda keskin kare.
- 36.9–40.6 kargo-bant (Mixkit 42137, sadece eller, dikey)
- 85.0–89.2 beyaz-tisort (Mixkit 45045, mağazada askıda beyaz tişörtler)
- 136.1–140.6 icerik-cekimi (Mixkit 50410, ring ışık + telefonla ürün çekimi)
- 194.0–198.2 terzi-emek (Mixkit 12525, dikiş makinesinde eller)

## Reels B-roll
Reels-1: kargo-bant 36.9–40.6 (dikey, tam ekran); Reels-2: beyaz-tisort 85.0–89.2 (bulanık dolgu + ortada kare). DersReels.tsx `stok` olayı: kartların altında, kartları kesmez, efekt sesi yok.

## Reels küçük ekran (kullanıcı isteği)
`kucuk` olayı: arka konuşmacı bulanık, üstte kutuda konuşmacı (640x760), altında üst/başlık/öğeler; altyazı 1640. Reels-1 17.8–22.08 (AZ KÂR, ÇOK SATIŞ), Reels-2 103.3–111.2 (ZARARIN İÇİNDE), Reels-3 150.52–157.0 (500E SATIP ZARAR ETME).
`stok` + `kutu: true`: B-roll bulanık konuşmacının önünde kutu (Reels-2 atlet); kart üstte kalır.

## Reels dinamik düzen (kullanıcı isteği)
R1: kanca → yuvarlak küçük ekran → tam+kart → kargo stok tam → yarım (DAĞ GİBİ MALİYET) → panel. R2: kanca → tam+kart + atlet kutu → anim_kar (kâr sütunları, %60 daha az) → yarım (ZARARIN İÇİNDE). R3: kanca → tam+kart (3 SORU) → yarım (İÇERİKLER) → kare küçük ekran → rakam.

## Reels v3 (kullanıcı isteği)
Tek kesintisiz kesit: R1 11.72–45.06, R2 82.18–114.68, R3 111.56–161.50. Altyazı sabit (y 1330). R3: icerik-cekimi kutu B-roll 147.3–150.45.
