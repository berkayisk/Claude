# Karusel: Kepek mi, sedef mi? (30.11.2026)
- 9 sayfa 1080x1350, her sayfada alt "merak bandı" (sonraki sayfaya sebep). Kod src/Karusel.tsx (Still Sayfa1..9). Çıktı ciktilar/sayfa_N.png + aciklama.txt.
- Kaynaklar: Mayo Clinic (scalp psoriasis vs seb. derm: sedef pulları daha kalın/kuru, saç çizgisini aşar, genelde birden fazla bölge, uzman cilt/saçlı deri/tırnağa bakar, ikisi bir arada olabilir); Borda & Wikramanayake 2015 (kepek ~yetişkinlerin yarısı); Clin Exp Dermatol 2016 (sedeflilerde saçlı deri ~%45–56).
- Render: for i in 1..9: npx remotion still <P>/src/index.ts Sayfa$i <P>/ciktilar/sayfa_$i.png
