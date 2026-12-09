# YouTube 1: İlk siparişe giden 7 adım (Sıfırdan Satışa kanalı) — 2026-12-08

- Girdi: Drive klasörü (ham.mp4, 4K, 565.6 sn). Kullanıcı kurguyu kendisi yaptı: **kesme yok, sese dokunma** (ham.wav), sadece altyazıda "eee" çıkar.
- Şablon: `bilesenler/Ders.tsx` (etiket "Bölüm 1"), plan `calisma/ders_ayar.json` → `araclar/ders_plan.py`.
- Olaylar: alt bant, 7 adım yol paneli (giriş), adım 2–7 başında panel, adım kartları, sonda "İlk Basamak eğitimi" kartı.
- Kanal öğeleri: Abone Ol (51.2 sn ve 562.4 sn, x 1560, k 0.55, o 1.2), Instagram `sifirdansatisa` (sonda sol üst).
- Kompozisyon `YouTube` = `KanalVideo`: jenerik 15.26 sn'de ("yedi adımı inceleyeceğiz" sonrası) + bitiş ekranı (9.5 sn). Alt bantta sadece isim.
- Niş ürün videosu bağlantısını kullanıcı YouTube'da kendisi ekliyor.
- Çıktı: `ciktilar/YouTube-1.mp4` 1080p, 576.3 sn, 388 MB.

## Reels (YouTube 1'den 5 dikey kesit) — 2026-12-09
- Plan: `calisma/reels_ayar.json` (kaynak saniyeleriyle parçalar + olaylar) → `python3 araclar/reels_plan.py projeler/2026-12-08_es-youtube-1` → `src/reels.json`.
- Şablon: `bilesenler/DersReels.tsx` (1080x1920). Kompozisyonlar Reels-1-Urun … Reels-5-Havuz (Root.tsx).
- Kamera: parça başında sert, cümle başlarında 0.7 sn yumuşak zoom (1.0–1.34) + sağa/sola kaydırma (±90–120 px); üst kart açıkken kişi aşağı iner.
- Olaylar: kanca (ilk 3.4 sn büyük başlık), kart/rakam (üstte), panel (bulanık ekran önünde yazı/liste), broll (bulanık zemin + kodla çizilmiş telefon ekranı:
  profil / sohbet / havuz / takvim — stok görüntü yok), son ("TAMAMI YOUTUBE'DA" son 2.8 sn).
- Planlayıcı çakışmaları çözer: üst kart kancadan sonra başlar, panel/broll gelince biter; kapanıştan önce her şey biter.
- Ses ham, sadece parça birleşimlerinde 2 karelik yumuşatma. Altyazı 3 kelimelik gruplar, aktif kelime sarı; "eee"ler çıkarılmış.
- Render sonrası ses -26 LUFS çıktı → `araclar/loudnorm2.py` ile -14 LUFS / -1.5 dBTP (ham renderlar ciktilar/ham/). ElevenLabs STT ile birleşimler kontrol edildi.
