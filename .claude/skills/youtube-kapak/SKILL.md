---
name: youtube-kapak
description: Sıfırdan Satışa (ve istenirse Etkileşim Sihirbazı) için YouTube thumbnail ve Reels kapağı yapar; videonun kendi çekiminden ifadesi güçlü kareyi seçer, kişiyi keser, her seferinde farklı bir düzenle (rakam, kelime, karşılaştırma, nesne) 3 YouTube kapağı + her Reels için kapak üretir ve telefon boyutunda okunurluğu test eder. Kullanıcı "kapak", "thumbnail", "küçük resim", "kapak görseli", "Reels kapağı", "YouTube'a yükleyeceğiz başlık/kapak" dediğinde ya da bir YouTube videosu/Reels bitip yayına hazırlanırken mutlaka kullan.
---

# YouTube / Reels kapağı

Amaç: kaydırırken durdurup tıklatan, telefonda 168 px genişlikte bile okunan, videonun vaadini dürüstçe gösteren kapak.
Yapay zekâ ile yüz/sahne ÜRETME: kişi her zaman gerçek çekimden kesilir (kanal güveni + Berkay'ın yüzü değişmesin).

## Araçlar (Claude video/ klasöründen)
| Adım | Araç |
|---|---|
| Aday kareler | `python3 araclar/kapak_kare.py girdiler/asil.mp4 calisma/kapak_kare --n 18 --ara 3` → `temas.jpg` (numaralı yüz kırpımları) + `adaylar.json` |
| Kişiyi kes | `python3 araclar/dekupe.py kare.jpg girdiler/kapak_kisi_NN.png x y w h` (kırpma kutusu: yüz kutusundan baş üstü −0.9·h, yükseklik 4·h, genişlik 5.2·h → baştan bele; bacak/sandalye girerse yüz küçük kalır) |
| Zemin | aynı kareyi `girdiler/kapak_arka_NN.jpg` olarak kopyala (bileşen bulanık + karartılmış kullanır) |
| Tasarım | `bilesenler/Kapak.tsx` → projede `src/Kapaklar.tsx` + Root'ta `Still` (yatay 1920x1080, dikey 1080x1920) |
| Küçük boyut testi | `python3 araclar/kapak_kontrol.py kontrol.jpg --yatay t1.png t2.png t3.png --dikey k1.png k2.png k3.png --sure 4:39` |
| Çıktı | YouTube: 1280x720 JPG (<2 MB) `ciktilar/kapaklar/YouTube-Kapak-N.jpg`; Reels: 1080x1920 JPG `Reels-N-Kapak.jpg` |

Örnek proje: `projeler/2026-12-14_yt-ucuz-satmak` (`src/Kapaklar.tsx`, `calisma/kapak_kare/`).

## İş akışı
1. **Vaadi bul.** Videonun tek cümlelik vaadi ve en somut detayı (rakam, karşıtlık, nesne) nedir? Transkriptten al.
   Kapak yazısı başlığı TEKRAR ETMEZ, tamamlar: başlık "Ucuza Satmak Seni Neden Batırır?" ise kapak "500 ₺ → 350 ₺ ZARAR!".
2. **Kareyi seç.** `temas.jpg`'ye bak; mesajın duygusuna uyan ifadeyi seç (uyarı → parmak kaldırma / kaşlar; şaşkınlık → açık ağız;
   olumlu çözüm → gülümseme; "dur" → iki el havada). Gözler açık, yüz net, kameraya dönük. Üç kapak için 2–3 farklı kare kullan.
3. **Düzen + renk seç (çeşitlilik).** `marka/sifirdan-satisa/kapak_gecmisi.json`'a bak; son videoda kullanılan ana düzen ve renkle
   aynısını ilk kapakta tekrarlama (kullanıcı: "birebir aynı stil olmasın"). 3 YouTube kapağı = 3 FARKLI düzen (YouTube "Test ve karşılaştır").
4. **Yazı.** Toplam 2–4 kelime (rakamlar dahil). Bir vurgu kutusu, en fazla bir emoji. Türkçe büyük harf (`İ`, `Ş`) bileşen yapar.
5. **Render + bak.** Her kapağı tam boyda gör: yazı yüzü/ağzı kapatmasın, kişi kesimi temiz olsun.
6. **Küçük boyut testi.** `kapak_kontrol.py` çıktısına bak: 168x94'te ana kelime/rakam okunuyor mu, sağ alttaki süre rozeti
   önemli bir şeyi kapatıyor mu, Reels kapağında yazı ortadaki 3:4 alanda (profil ızgarası) kalıyor mu. Okunmuyorsa kelimeyi azalt/büyüt.
7. **Kaydet.** JPG'leri `ciktilar/kapaklar/`e yaz, `kapak_gecmisi.json`'a bu videonun düzen/renklerini ekle, kullanıcıya gönder.

## Düzenler (`Kapak` bileşeni, `duzen` prop'u)
- **rakam** — eski rakam üstü çizili + yeni rakam dev + kırmızı not kutusu ("500 ₺ / 350 ₺ / ZARAR!"). Para, yüzde, süre, adım sayısı olan videolar.
- **kelime** — 2–3 kelime dev, biri vurgu kutusunda ("UCUZA SATAN / BATAR!"). Güçlü bir hüküm/uyarı cümlesi olan videolar.
- **karsi** — ekran ikiye bölünür, kırmızı ✗ / yeşil ✓, kişi ortada ("350 ₺ ZARAR | 500 ₺ KÂR"). Doğru–yanlış, önce–sonra, A vs B.
- **nesne** — gerçek ürün/B-roll karesi eğik kartta + ok + kısa yazı. Somut bir ürün, ekran, belge gösteren videolar.
Renk: vurgu rengi videoya göre değişsin (sarı `#FFD400`, turuncu `#FF8A00`, yeşil `#2BD46A`, camgöbeği `#00D1FF`, pembe `#E6245E`);
kırmızı/yeşil anlamı (zarar/kâr) sabit kalır. Yeni bir düzen gerekiyorsa `Kapak.tsx`'e ekle ve bu listeye yaz.

## Neden bu kurallar
- Telefonda kapak ~168 px genişlikte görünür; 5+ kelime orada okunmaz, tek dev öğe okunur.
- Yüz + net duygu tıklamayı artırır, ama yazı yüzü kapatırsa duygu kaybolur.
- Sağ alt köşeyi YouTube süre rozeti kapatır; oraya önemli bir şey koyma.
- Instagram profil ızgarası Reels kapağını ortadan 3:4 kırpar (üstten/alttan ~240 px gider).
- Aynı kalıp her videoda tekrarlanınca kanal sayfası tek tip görünür ve izleyici yeni videoyu eskisi sanar.
- Kapak, videoda olmayan bir şeyi vaat etmez (tık tuzağı kanal güvenini bitirir).

## Teslim
Kullanıcıya: 3 YouTube kapağı (hangisinin neyi denediği tek cümle) + Reels kapakları + küçük boyut önizlemesi. Başlık/açıklama/etiket
istenirse proje kökünde `YOUTUBE.md`; Reels açıklamaları `REELS_ACIKLAMA.md` (bkz. `projeler/2026-12-08_es-youtube-1/`).
