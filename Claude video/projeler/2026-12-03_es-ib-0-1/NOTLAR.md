# es-ib-0-1  (2026-12-03) — Merdiven eğitimi İlk Basamak, Ders 0.1 "Hoş geldin"

**TÜM EĞİTİM DERSLERİNİN REFERANS KURGUSU** (kullanıcı kararı). Kaynak: Drive klasörü (public), 1203.mp4, 4K yatay 30 fps,
2:44, kafede tek kişi (Berkay), yaka mikrofonu. Tek parça çekim, yarım deneme yok.

## Kullanıcının istediği stil (2026-12-03)
- Yer kaplamayan, kibar ama okunaklı altyazı (Inter 600 33 px, yarı saydam koyu zemin, alt orta, ≤48 karakter öbek).
- Gerektiğinde anlatımı metin/kart ile destekle, Reels kadar aşırı DEĞİL (bu derste 10 olay / 2:40).
- Kart gelince kamera yaklaşır ve kişiyi karşı tarafa alır (kisi_sol / kisi_sag, z 1.3); kart boş tarafta.
- **STOK GÖRÜNTÜ YOK.** B-roll = tam ekran animasyon paneli (arka plan: kendi görüntüsü bulanık + koyu; üstte o anki sözle
  eşleşen yazı/kart/liste). Bu derste: "yol" (3 adım, söyledikçe yanar) ve "telefon" (profil iskeleti + Profesyonel hesap anahtarı).
- Arka planda HAFİF derinlik: araclar/derinlik.py varsayılanı sigma 3.5, koyu 0.97 (v1 sigma 9 / koyu 0.90 kullanıcıya yapay geldi). Vinyet v1 gibi (kenar 0.42, kullanıcı onaylı).
- Hafif vinyet. Doğal boşluk kesimi (boşluk >0.34 sn → 0.24 sn; kısa duraklar kalır).
- Sadece giriş ve çıkışta sakin geçiş (siyahtan blur ile açılış, sonda kararma). Kısık SFX (earshot: whoosh/soft, thump/appear,
  tick/soft, slide/panel, rise/reverse). Müzik yok (istenirse eklenir).
- Videolar Berkay tek başına; Onur'lu skeç/ikili yok.

## Boru hattı (her ders için aynı)
1. `ffmpeg -i girdiler/X.mp4 -vn -ac 2 -ar 44100 calisma/ham.wav` → `araclar/ses_temizle.sh calisma/ham.wav calisma/ses_temiz.wav`
2. Transkript: ElevenLabs Scribe (`POST api.elevenlabs.io/v1/speech-to-text`, model scribe_v1, tur) → `calisma/stt.json`
3. 1440p kopya: `ffmpeg -i X.mp4 -an -vf scale=2560:1440 ... girdiler/kaynak_1440.mp4` → `araclar/derinlik.py girdiler/kaynak_1440.mp4 girdiler/derin_1440.mp4`
4. `calisma/ders_ayar.json` (kartlar ifadeyle bağlanır; kamera planları; yüz konumu) → `python3 araclar/ders_plan.py projeler/<proje>`
5. Şablon `bilesenler/Ders.tsx`, Root `src/Root.tsx` (Composition "Ders"); SFX `girdiler/sfx/`.
6. Render → `araclar/loudnorm2.py` (-14 LUFS).
