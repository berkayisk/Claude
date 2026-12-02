# Etkileşim Sihirbazı web sitesi

Satış sayfaları, üye paneli (video eğitim, izleme yüzdesi, ödev yükleme), Merdiven Ligi (otomatik puan, herkese açık sıralama)
ve yönetim paneli tek bir Next.js uygulamasında. Veritabanı, giriş ve dosyalar Supabase'te.

```
src/app/               sayfalar
  page.tsx             ana sayfa
  merdiven, egitim/[slug], atolyeler, hazir-icerik, hizmetler   satış sayfaları
  lig                  herkese açık sıralama
  hukuki/[slug]        sözleşme taslakları (src/lib/hukuki.ts)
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
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP` (905xxxxxxxxx biçiminde).
4. Deploy. Birkaç dakikada `xxx.vercel.app` adresinde açılır.
5. Vercel'in ücretsiz (Hobby) planı ticari kullanıma izin vermez; satış yapan site için **Pro (20 $/ay)**. Netlify de aynı kodu çalıştırır.
6. Sonraki her `git push` siteyi otomatik günceller.

### 4. Alan adı
1. Alan adını al (ör. `etkilesimsihirbazi.com`; isimtescil, natro, godaddy, cloudflare).
2. Vercel → Project → Settings → Domains → alan adını ekle. Vercel'in verdiği DNS kayıtlarını (A `76.76.21.21` ve
   `www` için CNAME) alan adı panelinde gir. SSL kendiliğinden gelir.
3. `NEXT_PUBLIC_SITE_URL` ve Supabase Site URL'yi yeni adresle güncelle, Vercel'de Redeploy.

### 5. Ödeme
Site kart bilgisi almaz; her ürün için ödeme kuruluşunun **ödeme linki** kullanılır:
- **Shopier**: şahıs için en hızlı açılan; ürün başına link.
- **iyzico Link** veya **PayTR Link**: şirket/şahıs işletmesi ister, komisyon daha düşük.
Linki oluştur → Yönetim → Ürünler ve fiyatlar → ürünün "Ödeme linki" alanına yapıştır. Link boşsa "Satın al" butonu WhatsApp'a gider.

### 6. Satış geldiğinde
1. Ödeme bildirimi gelir (e-posta / panel).
2. Yönetim → Üyeler → ad, e-posta, telefon, ürün(ler) → **Üyeyi oluştur**.
3. Çıkan şifreyi **WhatsApp'tan gönder** butonuyla yolla. Üye en son aktif döneme otomatik eklenir; Merdiven Paketi alana üç basamak birden açılır.
4. Faturayı e-arşivden kes.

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
| Ödeme kuruluşu | satış başına %3–5 komisyon |
| E-arşiv fatura / mali müşavir | duruma göre |
