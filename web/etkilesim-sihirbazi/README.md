# Etkileşim Sihirbazı web sitesi

Vitrin sayfaları (satış Shopier'da), üye paneli (video eğitim, izleme yüzdesi, ödev yükleme), Merdiven Ligi (otomatik puan, herkese açık sıralama)
ve yönetim paneli tek bir Next.js uygulamasında. Veritabanı, giriş ve dosyalar Supabase'te.

```
src/app/               sayfalar
  page.tsx             ana sayfa
  merdiven, egitim/[slug], atolyeler, hazir-icerik, hizmetler   vitrin; butonlar Shopier'a gider
  lig                  herkese açık sıralama
  hukuki/[slug]        KVKK, üyelik, lig ve çerez metinleri (src/lib/hukuki.ts)
  giris                üye girişi
  panel/...            üye alanı: eğitimlerim, dersi izle, ödevler, hesabım
  yonetim/...          yönetim paneli (sadece role = admin)
supabase/schema.sql    tablolar, puan kuralları, güvenlik (RLS), dosya kovaları
supabase/seed.sql      ürünler, fiyatlar, müfredat, ödevler, ilk dönem
```

Supabase ayarı yokken site **demo modunda** açılır: satış sayfaları örnek verilerle görünür, giriş ve panel çalışmaz.

## Bilgisayarda çalıştırma

```bash
npm install
cp .env.example .env.local   # değerleri doldur
npm run dev                  # http://localhost:3000
```

## Yayına alma (adım adım)

### 1. Supabase (veritabanı + giriş + video/ödev dosyaları)
1. supabase.com → New project. Bölge: **Frankfurt (eu-central-1)**. Güçlü bir veritabanı şifresi seç, sakla.
2. SQL Editor → `supabase/schema.sql` dosyasının tamamını yapıştır → Run. Sonra `supabase/seed.sql` → Run.
   (İkisi de tekrar çalıştırılabilir; seed var olan kayıtları güncellemez, eksikleri ekler.)
3. Authentication → Sign In / Providers → **Allow new users to sign up: KAPALI**. Üyeleri sadece yönetim paneli açar.
4. Authentication → URL Configuration → Site URL: `https://www.alanadin.com`.
5. İlk yöneticiyi oluştur: Authentication → Users → Add user (kendi e-postan + şifre, "Auto confirm" işaretli).
   Sonra SQL Editor'da:
   ```sql
   update public.profiles set role = 'admin', full_name = 'Berkay Işık' where email = 'senin@epostan.com';
   ```
   Onur için de aynısını yap.
6. Project Settings → API: `Project URL`, `anon public` ve `service_role` anahtarlarını kopyala.
   `service_role` anahtarı her şeyi açar; kimseyle paylaşma, sadece Vercel'e gir.

**Video için plan:** Supabase ücretsiz planı dosya başına 50 MB ve toplam 1 GB depolama verir. 74 ders için **Pro plan
(25 $/ay, 100 GB)** gerekir; Pro'da dosya sınırını Storage → Settings'ten 500 MB'a çıkar. Alternatif: videoları Bunny Stream
gibi bir servise koyup ders ayarındaki "Video yolu" alanına doğrudan MP4 adresini yapıştırmak (ama o adres herkese açık olur;
Supabase'teki videolar ise sadece üyeye 3 saatlik imzalı linkle açılır).

### 2. Kod GitHub'da
Bu klasör `berkayisk/Claude` deposunun `web/etkilesim-sihirbazi` klasöründe. İstersen ayrı bir depoya da taşıyabilirsin.

### 3. Vercel (sitenin kendisi)
1. vercel.com → GitHub ile giriş → Add New → Project → `berkayisk/Claude` deposunu seç.
2. **Root Directory: `web/etkilesim-sihirbazi`**. Framework: Next.js (otomatik).
3. Environment Variables (`.env.example` ile aynı adlar):
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SHOPIER` (mağaza adresi), `NEXT_PUBLIC_WHATSAPP` (905xxxxxxxxx biçiminde),
   `SHOPIER_OSB_KULLANICI`, `SHOPIER_OSB_ANAHTAR` (6. adım).
4. Deploy. Birkaç dakikada `xxx.vercel.app` adresinde açılır.
5. Vercel'in ücretsiz (Hobby) planı ticari kullanıma izin vermez; satış yapan site için **Pro (20 $/ay)**. Netlify de aynı kodu çalıştırır.
6. Sonraki her `git push` siteyi otomatik günceller.

### 4. Alan adı
1. Alan adını al (ör. `etkilesimsihirbazi.com`; isimtescil, natro, godaddy, cloudflare).
2. Vercel → Project → Settings → Domains → alan adını ekle. Vercel'in verdiği DNS kayıtlarını (A `76.76.21.21` ve
   `www` için CNAME) alan adı panelinde gir. SSL kendiliğinden gelir.
3. `NEXT_PUBLIC_SITE_URL` ve Supabase Site URL'yi yeni adresle güncelle, Vercel'de Redeploy.

### 5. Satış: Shopier
Satış sitede değil Shopier'da yapılır. Site; vitrin, üye girişi, video izleme, ödev ve lig içindir.
1. Shopier'da mağaza aç, her ürünü (İlk Basamak, Yükseliş, Zirve, Merdiven Paketi, atölyeler, içerik paketleri)
   **dijital ürün** olarak ekle. Fiyatları sitedekiyle aynı tut.
2. Shopier'ın satıcı bilgileri ve sözleşme ayarlarını doldur: **Ön Bilgilendirme Formu ve Mesafeli Satış Sözleşmesi orada
   gösterilir**, bu yüzden siteden kaldırıldı.
3. Her ürünün açıklamasına şu cümleyi ekle (cayma hakkı istisnası için önemli):
   > Bu ürün dijital içeriktir. Ödemeden sonra e-posta adresinize giriş linki gönderilir ve eğitime erişim hemen açılır.
   > Mesafeli Sözleşmeler Yönetmeliği md. 15/1-(ğ) uyarınca, erişim açıldıktan sonra cayma hakkı kullanılamaz.
   > Satın alarak bunu kabul etmiş olursunuz.
4. Ürün linklerini Yönetim → Ürünler ve fiyatlar → "Shopier ürün linki" alanına yapıştır.
   Link boşsa buton, `NEXT_PUBLIC_SHOPIER` ortam değişkenindeki mağaza adresine gider.
5. Shopier faturayı senin adına kesmez; e-arşiv faturayı kendin (ya da mali müşavirin) kesersin.

### 6. Otomatik üye açma (Shopier → site)
Ödeme gelince Shopier siteye haber verir; site üyeyi açar, ürünü hesabına ekler ve üyeye **kendi şifresini belirleyeceği bir e-posta** gönderir.

**a) E-posta gönderimi (bir kere):** Supabase'in hazır e-postası sadece proje ekibine gider, müşterilere gitmez. Ücretsiz bir
e-posta servisi bağla: **Resend** (ayda 3.000 ücretsiz) ya da **Brevo** (günde 300 ücretsiz).
1. Servise üye ol, alan adını doğrula (servisin verdiği DNS kayıtlarını alan adı paneline gir).
2. Servisin SMTP bilgilerini al → Supabase → Authentication → Emails → SMTP Settings → Enable custom SMTP.
   Gönderen: `iletisim@alanadin.com`, gönderen adı: `Etkileşim Sihirbazı`.

**b) E-posta şablonları (bir kere):** Supabase → Authentication → Emails → Templates.
- **Invite user** — Konu: `Etkileşim Sihirbazı eğitimine hoş geldin` — İçerik:
  ```html
  <p>Merhaba,</p>
  <p>Shopier siparişin onaylandı, eğitimin hazır. Şifreni belirleyip hemen başlayabilirsin:</p>
  <p><a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=invite&next=/sifre-belirle">Şifremi belirle ve eğitime geç</a></p>
  <p>Link 24 saat geçerli. Süresi dolarsa sitede "Şifremi unuttum" ile yenisini iste.</p>
  ```
- **Reset password** — Konu: `Şifre belirleme linkin` — İçerik:
  ```html
  <p><a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/sifre-belirle">Yeni şifremi belirle</a></p>
  ```
- Authentication → URL Configuration → Site URL alanının sitenin gerçek adresi olduğundan emin ol.

**c) Shopier bağlantısı (bir kere):**
1. Shopier paneli → Entegrasyonlar → **Otomatik Sipariş Bildirimi** (shopier.com/m/notificationaccess.php).
2. Bildirim adresi: `https://www.alanadin.com/api/shopier`. Sayfadaki **kullanıcı adı** ve **anahtarı** Vercel'e
   `SHOPIER_OSB_KULLANICI` ve `SHOPIER_OSB_ANAHTAR` olarak gir → Redeploy.
3. Shopier'ın test butonuna bas → Yönetim → **Shopier siparişleri**'nde "Test" satırı görünürse bağlantı çalışıyor.
   (Test bildirimi üye açmaz.)

**d) Ürün eşleştirme:** Site, Shopier'dan gelen ürün numarasını ürünün "Shopier ürün linki"ndeki numarayla eşleştirir.
Link girdiysen ek bir şey yapma. Eşleşmezse sipariş "Elle bakılacak" olarak düşer ve gelen numara yazar:
o numarayı Ürünler sayfasındaki "Shopier ürün no" alanına gir, siparişte **Tekrar işle**'ye bas.

**Nasıl davranır:**
| Durum | Ne olur |
|---|---|
| Yeni müşteri | Üye açılır, ürün eklenir, en son aktif döneme yazılır, şifre belirleme e-postası gider |
| Zaten üye | Ürün mevcut hesabına eklenir (yeni e-posta gitmez; şifresi aynı) |
| Merdiven Paketi | Üç basamak birden açılır |
| Hazır içerik paketi / hizmet | "Elle bakılacak": paketi WhatsApp'tan teslim et |
| Aynı bildirim tekrar gelirse | İkinci kez işlenmez |
| E-posta gönderilemezse | "Hata" olarak düşer; Üyeler sayfasından elle aç (eski yöntem, şifre WhatsApp'tan) |

Shopier siparişinde müşteri e-postasını yanlış yazarsa davet yanlış adrese gider: müşteri "giriş linki gelmedi" derse
Shopier siparişlerinde e-postayı kontrol et, Üyeler sayfasından doğru e-postayla elle aç.

Faturayı yine e-arşivden kendin kesersin.

### 7. Videoları yükleme
Yönetim → Dersler ve ödevler → ürünü seç → her dersin yanındaki **Video yükle**.
Önerilen dışa aktarım: MP4 (H.264 + AAC), 1080p, ~2–2,5 Mbps (dakikası ~18 MB). Süre ilk izlemede kendiliğinden kaydedilir.

## Puan kuralları (veritabanında, değiştirilemez şekilde çalışır)
- Ödev teslimi anında puanlanır: son güne kadar **tam puan**, sonra **yarım puan**. Son gün: dönem başlangıcı + n. haftanın pazarı 23:59 (İstanbul).
- Kanıt yoksa ya da üye o eğitime kayıtlı değilse teslim kabul edilmez. Yönetici reddederse puan 0 olur, üye yeniden yükler.
- Her ders %90 izlenince ders puanı (varsayılan 1) verilir. İleri sarma sayılmaz: sunucu, gerçekten geçen süreden fazlasını kabul etmez.
- Bonuslar elle eklenir, dönem başına tavan 70.
- Sıralamada ad + soyadın baş harfi görünür; üye panelinden gizlenebilir. Zorunlu ödevleri eksik olan birinci olamaz.

## Aylık maliyet (yaklaşık)
| Kalem | Ücret |
|---|---|
| Vercel Pro | 20 $ |
| Supabase Pro (video için) | 25 $ |
| Alan adı | yılda 300–600 TL |
| E-posta servisi (Resend / Brevo) | ücretsiz plan yeter |
| Shopier | satış başına komisyon (güncel oranı Shopier'dan kontrol et) |
| E-arşiv fatura / mali müşavir | duruma göre |
