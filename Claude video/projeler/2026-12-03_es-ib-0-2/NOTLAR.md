# İB-0.2 Satışa giden yol (2026-12-03)

Ders kurgusu İB-0.1 boru hattıyla (../2026-12-03_es-ib-0-1/NOTLAR.md). Çekim: 4 Aralık, `IB-0.2.mov`.

## Yol haritası görseli
- Kaynak: `yol-haritasi/yol-haritasi.html` (`?v=yatay` 1920x1080, `?v=dikey` 1080x1920). Veri (9 modül, 28 ders, 12 ödev) dosyanın içindeki `H` dizisinde;
  ders/ödev kodları web/etkilesim-sihirbazi/supabase/seed.sql ile birebir.
- Çıktılar `ciktilar/`: yol-haritasi_yatay.png (3840x2160, videoya), yol-haritasi_dikey.png (2160x3840, afiş/story), yol-haritasi_dikey.pdf.
- Videoya eklerken: "8 basamak / 4 hafta" anlatılırken tam ekran; Remotion'da haftalar sırayla (merdiven gibi soldan sağa) açılabilir.
- Harita versiyonu: `yol-haritasi/harita.html` → `ciktilar/harita_yatay.png` (3840x2160). Tek kıvrımlı yol, her hafta bir bölge (Kurulum Ovası, İçerik Ormanı, Mesaj Tepeleri, Havuz Gölü), dersler durak, ödevler bayrak, sonda İlk Sipariş zirvesi. Videoda yol çizilerek (stroke-dashoffset) animasyonlanabilir.
- Ödev belgesi: "İlk Basamak Ödev Planı" https://claude.ai/artifact/VdH6eEYUSsa1Da2JsFYeeR

## Kurguda harita animasyonu (Berkay onayladı, 2026-12-04)
- Berkay yol haritasını anlatırken harita tam ekran; kamera haritada gezer (yakınlaştırma + kaydırma), anlatılan haftaya/modüle yaklaşır.
- Akış: tüm harita (genel bakış) → Başlangıç'a yakınlaş → yol anlatıma senkron çizilir (stroke-dashoffset) → her modül adı söylenince o durak yanar,
  dersleri ve bayrakları sırayla açılır → "her gün içerik/story" denince turuncu şerit belirir → İlk Sipariş zirvesine çık → geri uzaklaş, tüm harita.
- Zamanlama STT ifadelerinden (ders_plan.py olay mantığı); harita.html'deki SVG/etiketler Remotion bileşenine taşınacak (durak konumları aynı).

## Kurgu (5 Aralık) — teslim edildi
- Berkay'ın isteği: KESME YOK, sese dokunma (temizlik/loudnorm yok). ders_ayar: `"kesme": false`, `"ses": "calisma/ham.wav"`.
- Altyazıda "eee" yazılmaz (ders_plan.py DOLGU), ses aynen kalır.
- Harita paneli `bilesenler/HaritaPanel.tsx` (olay `tip: panel, cesit: harita`, `ciz_bas/ciz_son` kaynak sn, `zum`).
  Zemin: `harita.html?katman=zemin` → girdiler/harita_zemin.png; veri → src/harita/veri.json; CSS .hrt kapsamlı.
- Çıktı: ciktilar/IB-0.2.mp4 (174 sn) + ciktilar/ilk-basamak-yol-haritasi.pdf → Drive "İB - 0.2 Hazır".
