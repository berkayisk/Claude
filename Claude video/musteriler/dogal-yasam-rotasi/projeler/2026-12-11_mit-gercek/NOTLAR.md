# Mit mi gerçek mi? — sedef & egzama (2026-12-11)
Biçim: oyun şovu. 4 iddia; her iddiada kart + MİT/GERÇEK düğmeleri + ~1,4 sn geri sayım (tık sesi, altyazı gizli),
sonra damga (MİT kırmızı / GERÇEK yeşil) + açıklama çizimleri + kaynak etiketi. Üstte 4'lü skor şeridi, sonda "?/4 — yorumlara yaz".
- Ses: ElevenLabs İrem, ELEVEN_HIZ=1.08, 10 satır hepsi Whisper/GOP'tan geçti; tonlama (vurgu.py) s01/s99/m1s 1.00.
- `kelime_zaman.py 0.08`: satırdaki `"sonra"` alanı, o satırdan sonraki boşluk (geri sayım için 1.4 sn).
- Hızlı kesim altyapısı (kelime altyazı, anahtar kelimede yumruk zoom, ilerleme çubuğu) gece-kasinti-hizli'den.
- Kaynaklar ekranda: AAD, National Psoriasis Foundation.
- Çıktı: ciktilar/mit-gercek-v1.mp4 — 36,6 sn, -14,3 LUFS; son miksin Whisper dökümü metinle birebir.
