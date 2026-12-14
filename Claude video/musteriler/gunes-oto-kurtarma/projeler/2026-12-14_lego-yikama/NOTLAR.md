# Lego yıkama → gerçek çekici geçişi
- Girdiler: lego.mov (AI Lego yıkama, 15 sn, 1078x1920) ve gercek.mov (otoyolda çekici, 32.6 sn, 478x850 → 1080x1920 lanczos + hafif keskinleştirme).
- SESSİZ: kullanıcı sesi sonradan ekleyecek (çıktıda ses izi yok).
- Kurgu: Lego 0–12.7 sn (yıkama 11.7'de biter, araç 12.1'den itibaren ileri çıkar) → SERT KESME → gerçek 14.0–31.0 sn.
- Eşleşen açı (match cut): gerçek videoda 14.0 sn'de çekici önden 3/4, Lego'nun son karesiyle aynı açı. Lego son 0.6 sn'de
  hızlanan yakınlaştırma (1.0→1.45, odak x 0 / y 0.84); son Lego karesinde Mercedes yıldızı ve plaka gerçek videodakiyle
  aynı noktada (calisma/hiza.jpg ile doğrulandı). Ayarlar: src/ayar.json
- Gerçek videonun sonundaki kabin içi / siyah kare (31.0 sonrası) atıldı.
