# Reels, story ve gönderi paketi (2026-12-25)
Kaynak: kullanıcının Drive klasörü (27 klip, 24.10.2026 çekimi, 4K HLG HDR). Ham dosyalar git'te yok.
1. `python3 src/kes.py <ham> girdiler` : 4K'dan kadrajlı taban videolar (HLG → SDR zscale, gamma 1.08)
2. `npx remotion bundle` + `node src/render.mjs <bundle> <cikti> video r1 …` : yazı ve efektler (`src/veri.ts` zamanlamalar)
3. `araclar/loudnorm2.py` : -14 LUFS
4. `bash src/foto.sh <ham> <g>/foto` + `node src/gorsel.mjs <g>` : kapak, story, gönderi
Metinler ve takvim: `PAYLASIM-PLANI.md`. IMG_6818 klibi daha önce paylaşıldığı için kullanılmadı.
