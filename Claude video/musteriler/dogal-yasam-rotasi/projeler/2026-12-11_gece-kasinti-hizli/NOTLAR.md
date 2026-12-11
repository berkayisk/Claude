# Gece kaşıntısı — HIZLI KESİM denemesi (11.12.2026)
- Amaç: aynı içerik, daha dinamik/akıcı. Eski: 39 sn, 12 sahne, 0,18 sn boşluk, blok altyazı. Yeni: 25,7 sn, 17 alt çekim (~1,5 sn), 0,05 sn boşluk, kelime kelime altyazı.
- Senaryo 61 kelime (senaryo/satirlar.json). Kanca/s02/CTA eski ölçülmüş kayıtlar; yeni satırlar ElevenLabs İrem ELEVEN_HIZ=1.08 (eleven_ses.py yeni ayar).
- Kelime zamanları: kelime_zaman.py (telaffuz.Denetci.harf_zamanlari, zorunlu hizalama) → src/zaman.ts.
- Video.tsx: PLAN (satır → [kelime indeksi, çekim, sfx]), JETON (rakam gösterimi 241, %43, 20.00), ANAHTAR kelimeler → turuncu vurgu + tüm kadraj 0,35 sn yumruk zoom; ilerleme çubuğu; müzik 100 bpm.
- Çıktı ciktilar/gece-kasinti-hizli-kesim.mp4 (-14,0 LUFS).
