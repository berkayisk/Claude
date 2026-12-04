# İB-0.2 Satışa giden yol (2026-12-03)

Ders kurgusu İB-0.1 boru hattıyla (../2026-12-03_es-ib-0-1/NOTLAR.md). Çekim: 4 Aralık, `IB-0.2.mov`.

## Yol haritası görseli
- Kaynak: `yol-haritasi/yol-haritasi.html` (`?v=yatay` 1920x1080, `?v=dikey` 1080x1920). Veri (9 modül, 28 ders, 12 ödev) dosyanın içindeki `H` dizisinde;
  ders/ödev kodları web/etkilesim-sihirbazi/supabase/seed.sql ile birebir.
- Çıktılar `ciktilar/`: yol-haritasi_yatay.png (3840x2160, videoya), yol-haritasi_dikey.png (2160x3840, afiş/story), yol-haritasi_dikey.pdf.
- Videoya eklerken: "8 basamak / 4 hafta" anlatılırken tam ekran; Remotion'da haftalar sırayla (merdiven gibi soldan sağa) açılabilir.
- Harita versiyonu: `yol-haritasi/harita.html` → `ciktilar/harita_yatay.png` (3840x2160). Tek kıvrımlı yol, her hafta bir bölge (Kurulum Ovası, İçerik Ormanı, Mesaj Tepeleri, Havuz Gölü), dersler durak, ödevler bayrak, sonda İlk Sipariş zirvesi. Videoda yol çizilerek (stroke-dashoffset) animasyonlanabilir.
- Ödev belgesi: "İlk Basamak Ödev Planı" https://claude.ai/artifact/VdH6eEYUSsa1Da2JsFYeeR
