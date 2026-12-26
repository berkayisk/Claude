# @eticaretteperdearkasi — 30 günlük yayın (1–30 Aralık 2026; takvim 1 gün öne kaydı)

## ⚠ KALICI ONAY (kullanıcı, 2026-12-14): "onay yazmamı beklemeden her akşam 6'da paylaş"
- 18.00 görevi: bugünün durumu "uretildi" veya "onaylandi" ise ONAY BEKLEMEDEN paylaş (AI etiketi yine zorunlu).
- 12.30 görevi: dosyaları yine SendUserFile ile gönder ama onay İSTEME; "18.00'de otomatik paylaşılacak, değişiklik istersen yaz" de.
- Kullanıcı bir günü durdurursa/değişiklik isterse durum "beklet" yap → o gün paylaşma.

## ⚠ İLK KARE KURALI (analiz 2, kullanıcı onayı 2026-12-14)
Veri: 5 yorum Reels'inde "+%270" 2,2. sn'de geldi → %72 geçme, 47 erişim; üstü çizili fiyatta sonuç ilk karede → %39 geçme, 1.326 erişim.
- **Kancanın en büyük rakamı/sonucu 0. karede, tam boy ekranda olsun** (ör. "$111M KÂR", "+%270"). Animasyon sadece hafif
  (ölçek 0.9→1 ya da nabız); spring ile 0'dan büyüme, gecikmeli giriş, "önce/sonra" sırası YOK. Önce sonuç, sonra hikâye.
- Kapaktaki büyük yazı ile ilk kare aynı mesajı versin. Ekranda ilk karede en az 2 güçlü öğe: rakam + bağlam (ör. "5 yılda").
- Kontrol: render öncesi kare 0 ve kare 15'i (0,5 sn) mutlaka çıkar ve bak; ana rakam okunmuyorsa düzelt.
- Biyografi bağlantısı (@sifirdansatisa) BİLİNÇLİ: hesabın amacı oraya trafik çekmek (kullanıcı 2026-12-14). Değiştirmeyi önerme.
- En iyi 3 Reels kullanıcı tarafından sabitlendi (2026-12-14).

## ⚠ ZAMAN AŞIMI KURALI (2026-12-25 kopya paylaşım dersi)
create_video_post zaman aşımına düşerse aynı isteği KÖRÜ KÖRÜNE TEKRAR GÖNDERME. Önce ~3 dk bekle, Windsor get_data (media_id, timestamp, media_caption; bugünün tarihi) ile bugün paylaşım var mı bak. Varsa o media id'yi kullan; yoksa ve en az 10 dk geçtiyse bir kez tekrar gönder. 25 Aralık'ta tekrar gönderim ikinci (kopya) Reels yarattı.

## YENİ CONTAINER
Proje kopyalandıktan sonra `./araclar/reels_hazirla.sh projeler/<proje>` (fontlar, müzik mk-721, whoosh, torch/transformers/faster-whisper). download.pytorch.org kapalı; torch PyPI'den gelir.

## ⚠ MARKA HİKÂYESİ AĞIRLIĞI (kullanıcı, 2026-12-16)
"Marka hikâyelerine ağırlık ver." Konu seçiminde önce küçük para/sıfırdan büyük sonuca giden marka hikâyesi (X dolarla başladı → Y oldu).
Kanca: en büyük başarı rakamı 0. karede. Uyarı/yasak/ipucu tipi konular yapılmaz; bir ders gerekiyorsa da bir markanın hikâyesi üzerinden anlatılır.
Rakamlar mutlaka kaynaklı (tercihen markanın kendi açıklaması veya büyük yayın); doğrulanamayan rakam kullanılmaz.

## ⚠ GÜNCEL KURALLAR (analiz, kullanıcı onayı 2026-12-12) — aşağıdaki eski kuralların ÖNÜNE geçer
Veri (30 gün): Reels ort. erişim ~1.040 (%95 takip etmeyen), karusel ort. ~13; 20 takipçi (dönüşüm %0,13).
İlk 3 sn geçme oranı ≤%40 olan Reels ~1.150–1.500 erişim; ≥%48 olanlar 180–600. En iyiler: marka hikâyesi + para/rakam kancası
(Spanx, REI, Dollar Shave Club, Zappos, Warby Parker) ve merak sorusu (99,99, 10 sepetten 7'si). En kötüler: ders/ipucu açılışı.
1. **Karusel YOK** (takipçi 500–1.000 olana kadar). Her gün sadece Reels.
2. **Her Reels marka hikâyesi ya da şaşırtıcı rakamla açılır.** İlk cümle: rakam + çelişki ("X şunu yaptı, Y oldu"). İpucu konuları da
   bir markanın hikâyesi üzerinden anlatılır. "Sen şunu yapıyorsun..." / "N hata" / "N yol" diye açılış YAPMA.
3. **Süre 20–25 sn** (≈7 satır, HIZ 1.25). Sonuç (rakam/değerleme) ilk yarıda görünür.
4. **Takip çağrısı ortada**, gerekçeyle: "Her gün bir markanın satış sırrı için takip et" (~%40–50 noktasında kısa satır + Takip rozeti);
   sondaki çağrı kalabilir ama kısa.
5. **Soru A/B ya da tek kelime**: "Sen olsan: A mı B mi? Yorumlara yaz." (açık uçlu soru yorum getirmedi).

Kullanıcı kararı (2026-12-01): her gün 18.00 (İstanbul) paylaşım; tek günler Reels + karusel, çift günler sadece Reels
(ızgara: Reels · Karusel · Reels). Her gün 15.00'a kadar hazır → kullanıcıya onaya gönder → onay gelirse 18.00'da paylaş.
Onay yoksa PAYLAŞMA, kullanıcıya bildir. Takvim: `takvim.json` (durum: plan → uretildi → onaylandi → paylasildi / atlandi).

## Günlük üretim (12.30 görevi)
1. `takvim.json`'dan bugünün kaydı. Konu araştırması (WebSearch), her rakam kaynaklı (SENARYO.md'ye kaynak listesi).
2. Reels: 25–30 sn (ilk rapor dersi: izleme 13–19 sn), ilk 1 sn rakam/çatışma, tek kolay yorum sorusu + "satıcı arkadaşına gönder".
   Şablon: `projeler/2026-11-28_spanx-tek-urun` (Berkay karakteri, CEKIMLER + kam, GUVENLI güvenli bölge, calisma/yap.py).
   Proje klasörü: `projeler/<tarih>_g<NN>-<kısa-ad>/`. Ses: **Doğa** (ElevenLabs, kullanıcı kararı 2026-12-01: "benim klonu kullanmayalım")
   (`python3 araclar/eleven_ses.py satirlar.json calisma/vo --ses Doga`, yap.py hizli HIZ=1.1 → ~30 sn). Miks: alimiter + loudnorm2 (tepe ≤ -1 dBTP).
3. Kapak: Hesap.tsx tarzı Reels kapağı (1080x1920) → JPEG.
4. Karusel günleri: `projeler/2026-11-30_karusel-3-model/karusel.html` şablonu, 6–9 slayt 1080x1350, kanal renkleri değil
   perde arkası hesabının renkleri; **JPEG** (Instagram karusel JPEG ister). Handle: @eticaretteperdearkasi.
5. Açıklama + sabitlenmiş yorum (3 hashtag), `yayin/<tarih>/paket.json` (reels_caption, karusel_caption, yorum).
6. Yayın dosyaları `yayin/<tarih>/` (reel.mp4 ≤ ~15 MB, kapak.jpg, k01.jpg…) → commit + push (depo herkese açık;
   Instagram için genel URL: https://raw.githubusercontent.com/berkayisk/claude/claude/remotion-ffmpeg-video-wnswa7/Claude%20video/yayin/<tarih>/<dosya>).
7. SendUserFile ile video + kapak + karusel + açıklamaları gönder, "onay" iste. takvim durum=uretildi.

## Paylaşım (18.00 görevi)
- **AI etiketi ZORUNLU (kullanıcı kararı 2026-12-07):** create_video_post ve create_carousel_post çağrılarına her zaman `is_ai_generated: true` ekle. Etiketsiz paylaşım YAPMA (Instagram etiketi sadece paylaşım anında kabul eder, sonradan eklenemez).
- Windsor zaman aşımı (60 sn) olursa: aynı isteği tekrar gönder (10 dk içinde ilk isteğin sonucunu bildirir, ikinci kez paylaşmaz); parametre değiştirme (yeni paylaşım başlar).
- durum=onaylandi ise: Windsor instagram create_video_post (video_url, cover_url, caption) → karusel günü create_carousel_post
  (image_urls, caption) → sabitlenmiş yorumu create_comment ile ekle (sabitleme API'de yok: kullanıcıya hatırlat). durum=paylasildi.
- Değilse paylaşma; kullanıcıya "onay gelmedi, paylaşılmadı" de.

## Zamanlanmış görevler (bu oturuma bağlı)
- Üretim: trig_014owYWEV5f9VjQ9d2E7VPZW — her gün 12.31 İstanbul, 2–31 Aralık
- Paylaşım: trig_01CoLrQCbWZzQaQowQA53ntR — her gün ~18.00 İstanbul (sunucu 18.02 olarak planladı), 2–31 Aralık
- ElevenLabs kotası: 40.000 karakter/ay, 1 Aralık itibarıyla 4.725 kullanıldı, sıfırlanma 26 Aralık.

## Ses kararı (2026-12-01)
Kullanıcı 66 sn temiz kayıt gönderdi → ElevenLabs IVC "Berkay Işık (klon)" voice_id lPN1bl0fmYkwfPrYJaMk (kredi harcamaz). eleven_ses.py varsayılanı Berkay. Sonra vazgeçildi: yayın sesi Doğa (2026-12-01).

## Takvim kayması (2026-12-01)
Kullanıcı karuseli 1 Aralık'ta paylattı, Reels'i de 1 Aralık 18.00'de istedi → gün N = (1 Aralık + N−1). takvim.json tarihleri güncellendi; 31 Aralık boş.
Klasör: her günün yayın klasörü takvim.json "klasor" alanında (gün 1 = yayin/2026-12-02, gün 2 = yayin/2026-12-02_g02; sonrakiler yayin/<tarih>).
Gün 1 Reels paylaşımı: tek seferlik hatırlatma (send_later) 1 Aralık 18.00.
