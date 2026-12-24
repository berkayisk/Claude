# Video 1: Anlatamıyorsanız
Metin: Yirmi yıldır bu işi yapıyorsunuz. Kimsenin haberi yok. / En zorunu siz çözüyorsunuz, en temizini siz çıkarıyorsunuz. / Peki bunu kim biliyor? / Siz. Bir de eski müşterileriniz. / Yan sokaktaki bilmiyor. Şu an sizi arayan da bilmiyor. / (sessizlik) Anlatamıyorsanız, ne yaptığınızın önemi yok. / (ses yok) Biz anlatalım, herkes duysun + logo.
Görsel: gece, petrol mavisi karanlık şehirde ışığı yanan tek dükkân; ışık söner, sonra bütün şehre yayılır.
Kurallar: siz dili; markayı anlatma, sektör yok, "şöyle çekin" öğüdü yok, kaybı göster.
Ses adayları (ElevenLabs, multilingual_v2): 1 Kadir j82ax9yhzfYwq9lDvRWL, 2 Emrullah DpEiQMnL9WxMsymCsjPY, 3 Mehmet LCHGt3rsPMP50Vs28amI, 4 İrem uvU9jrgGLWNPeNA4NgNT, 5 Eda mBUB5zYuPwfVE6DTcEjf, 6 Duygu MzfWWOj9g3sIKex1YFMV. Doga Sıfırdan Satışa'nın sesi, burada kullanılmaz.
Kullanıcı ilk 6 sesi gerçekçi bulmadı. 2. tur (eleven_v3, stability .5; `<break>` yerine "..." ve boş satır; hesaba "Media4P aday" adıyla eklendi): 1 Hasan Yasin tILIOdKERNNbBHVEXk7I, 2 Yunus Q5n6GDIjpN0pLOlycRFT, 3 Orçun c9eIhSvMHBxtYhLX4oBt, 4 Can rSuyucEH95GpZEfLV0AM, 5 Elif 4XsbOSxQHw4NUVaEeo2o ("yan sokaktaki" → "ya sokaktaki" duyuldu, kontrol et), 6 Dilara D2dHiTSPRx6l2bhKGmyJ. Bu turda "anlatamıyosanız" okutuldu. Seçilmeyenleri kullanıcıya sorup hesaptan çıkar.
3. tur (en çok kullanılanlar, eleven_v3, kısa metin): 1 Gökçe oPC5I9GKjMReiaM29gjY, 2 Adam J17lijyP1BHYcM7ld0Rg, 3 Mia PdYVUd1CAGSXsTvZZTNn (2x kredi), 4 Fatih 7VqWGAWwo2HMrylfKrcm, 5 Derya NNn9dv8zq2kUo7d3JSGG, 6 Belma KbaseEXyT9EE0CQLEfbB (2x kredi), 7 Ahu xyqF3vGMQlPk3e7yA4DI, 8 Gözde aEJD8mYP0nuof1XHShVY, 9 Mert z2ObNnp0E5ZGeTlSXkX0, 10 Seyfullah mF7tIc9VLrznhGooGjaT.
**SEÇİLEN KADIN SES: Gökçe Deniz oPC5I9GKjMReiaM29gjY (eleven_v3).** Tam metin okuması: gokce-tam-metin.mp3. 
**SEÇİLEN ERKEK SES: Muhammer Arabacı GLHtjkeLJ9Rxcv9JhLmh (eleven_v3).** Sonraki videolar ve karşılıklı konuşmalar için.
Erkek adayları: 1 Cavit Pancar Y2T2O1csKPgWgyuKcU0a, 2 Muhammer GLHtjkeLJ9Rxcv9JhLmh, 3 Adam (sakin) RXCCWbOxP7Hisa63Xsv5, 4 Ozan Karaca 5nr6ATQepuidiLb6OT3B, 5 Mustafa Silici fg8pljYEn5ahwjyOQaro, 6 Fatih Çetinkaya DM4ogDUNaqwcuIIRkVZK, 7 Alex KediIz7pebzt5TaDHiiZ (2x kredi), 8 Emin j9K9HnBcmgA6xNWqjlX0, 9 Cavit (enerjik) lxZLq5dcyw12UangGJgN, 10 Cem D1xRw7f8ZHedI7xJgfvz.

## Metin v4, Reels için (onay bekliyor)
Az önce bir müşteri kaybettiniz, haberiniz bile olmadı. / Telefonundan sizin yaptığınız işi aradı, karşısına üç işletme çıktı. Siz yoktunuz. / Halbuki üçünden de iyisiniz. Ama o bunu bilmiyordu, gitti başkasına yaptırdı. / İşiniz ne kadar iyi olursa olsun, kimse bilmiyorsa müşteri başkasına gidiyor. / Bakın, biri daha gitti.
Son cümle başa bağlanır (döngü). Ekranda son kart: Biz anlatalım, herkes duysun. Okuma: gokce-reels-v4.mp3, kelimeler.json
**Metin v4 ONAYLANDI.** Animasyon 2D (3D değil): kız robot (Gökçe'nin sesi) ve erkek robot (Muhammer'in sesi) anlatır, sahne ~2 saniyede bir değişir. Karakterler: ../karakter/robot.js (pozlu SVG), görsel: ../karakter/robotlar.png — kullanıcı onayı bekliyor.
Robotlar onaylandı. **1. sürüm: media4p-reels-1.mp4** (22,8 sn). Yeniden üretim: `python3 ses.py` (yalnızca metin değişirse) → `python3 karisim.py` → `node render.js <fontsource> tam <klasör> 0..3 4` → ffmpeg. Sahneler sahne.js; müzik kendi sentezimiz (telifsiz). Sora'da "ı" (U+0131) latin dosyasında, unicode-range'e dikkat.
2. sürüm: müzik kaldırıldı (yalnız ses + efekt), son yazı "Biz anlatalım, herkes duysun."
Müzik: kullanıcı sentez/yapay müzik İSTEMİYOR; ticari kullanıma açık, insan bestesi olacak. Kaynak incompetech.com (Kevin MacLeod, CC BY 4.0, ağ izni verildi). Adaylar muzik/: 1 Investigations, 2 Hep Cats, 3 Happy Alley. Karışım: `python3 karisim.py "muzik/<ad>.mp3" cikti.wav`.
Açıklamaya zorunlu satır: Müzik: "<parça>" Kevin MacLeod (incompetech.com), Lisans: CC BY 4.0 creativecommons.org/licenses/by/4.0
KARAR: üç müzik adayı da elendi. Son sürüm müziksiz media4p-reels-1.mp4; müziği kullanıcı Instagram içinden ekler. Son 2 saniye sessiz kalacak (kullanıcı kararı).

# Sıradakiler (metin onayı bekliyor)
Video 2 "Kapandı sandı": K Müşteri sizi kapandı sandı, o yüzden aramadı. / E Önce profilinize baktı, son gönderiniz sekiz ay önceki bayram mesajıydı. / K "Burası kapanmış herhâlde" dedi, sıradakine geçti. / E Siz o sırada içeride telefonun çalmasını bekliyordunuz. / K Kapınız her gün açık ama profiliniz sizi kapalı gösteriyor. / E Bakın, biri daha profilinize giriyor.
Video 3 "Bizim yeğen": E Instagram'ınıza yeğeniniz bakıyorsa, sonunu biz anlatalım. / K İlk hafta çok hevesli, her gün bir video atıyor. / E İkinci hafta sınavları başlıyor, video işi hafta sonuna kalıyor. / K Üçüncü hafta şifreyi unutuyor, hesap öylece duruyor. / E Yeğenin suçu yok, bu iş boş vakitte yürümüyor. / K Merak etmeyin, şimdi de kuzeni bakacakmış.
Karusel 1 hazır: ../karusel1/ (8 slayt, karusel.js).
