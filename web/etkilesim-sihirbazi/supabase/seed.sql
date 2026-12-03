-- Başlangıç verisi: ürünler, Satış Merdiveni müfredatı, İlk Basamak ödevleri, ilk dönem.
-- schema.sql'den sonra bir kez çalıştır. Fiyatlar ve metinler sonradan yönetim panelinden değişir.

insert into public.products (slug, kind, category, title, tagline, description, bullets, price, old_price, price_note, level, has_league, sort) values
('ilk-basamak', 'merdiven', null, 'İlk Basamak', 'Vitrinini kur, ilk satışını yap',
 'Reklama para vermeden hesaplarını kur, satış getiren içerikleri üret, gelen mesajı siparişe çevir. 28 kısa ders, hazır kit ve 4 haftalık Merdiven Ligi.',
 array['Instagram, Facebook ve WhatsApp Business kurulumu','ChatGPT + Canva + ElevenLabs ile içerik üretimi','Mesajdan siparişe 4 adımlı satış görüşmesi','Müşteri havuzu ve tekrar satış','Hazır kit: 50 komut, Canva şablonları, mesaj kalıpları'],
 500, 1000, 'tek seferlik', 1, true, 10),
('yukselis', 'merdiven', null, 'Yükseliş', 'Organik satışını reklamla çoğalt',
 'Mesaj reklamı kur, ürününü 3 günde test et, havuzunu reklam kitlesine çevir, Claude ve Canva ile 20 dakikada 10 reklam videosu üret.',
 array['WhatsApp ve DM''e mesaj getiren reklam','3 günlük ürün testi','Özel ve benzer kitleler','Claude + Canva kreatif makinesi','"Kapat / bekle / artır" karar kartı'],
 750, 1500, 'tek seferlik', 2, true, 20),
('zirve', 'merdiven', null, 'Zirve', 'Kendi kendine işleyen satış sistemini kur',
 'Yorum yazana otomatik DM, WhatsApp otomasyonu, ürünlerini bilen bir Claude satış asistanı, ayda bir günde 30 günlük içerik ve 15 dakikalık haftalık rapor.',
 array['ManyChat ile yorum → DM','WhatsApp otomasyonu','Claude satış asistanı','İçerik fabrikası','Haftalık rapor ve ölçekleme'],
 1000, 2000, 'tek seferlik', 3, true, 30),
('merdiven-paketi', 'paket', null, 'Merdiven Paketi', 'Üç basamak birden',
 'İlk Basamak, Yükseliş ve Zirve bir arada. Her basamağın Merdiven Ligi''ne katılırsın.',
 array['3 basamak, 74 ders','Tüm kitler','Her basamakta Merdiven Ligi'],
 1999, 2250, 'tek seferlik', null, false, 40),

('claude-ile-sosyal-medya', 'atolye', null, 'Sosyal Medya için Claude', 'Yapay zekâyı içerik ekibin yap',
 'Claude ile içerik takvimi, senaryo, reklam metni ve müşteri cevabı. Tek oturum, hazır komutlarla.',
 array['Proje kurulumu','20 hazır komut','Kendi ürününle uygulama'], 400, null, 'tek oturum', null, false, 50),
('telefonla-reels', 'atolye', null, 'Telefonla Reels Kurgusu', '15 dakikada paylaşılabilir video',
 'CapCut ve Edits ile çekimden paylaşıma: kesme, yazı, ses, kapak.', array['Çekim açıları','Kurgu adımları','Kapak ve açıklama'], 300, null, 'tek oturum', null, false, 51),
('yuz-gostermeden-satis', 'atolye', null, 'Yüz Göstermeden Satış', 'Kameraya çıkmadan içerik',
 'Seslendirme, el çekimi ve metin videolarıyla satış getiren içerik.', array['ElevenLabs seslendirme','El çekimi teknikleri','Metin videoları'], 300, null, 'tek oturum', null, false, 52),
('ozel-gun-kampanyalari', 'atolye', null, 'Özel Gün Kampanyaları', 'Takvimi satışa çevir',
 'Anneler Günü, Black Friday, yılbaşı: kampanya takvimi, içerik ve mesaj planı.', array['Yıllık kampanya takvimi','Hazır içerik fikirleri','Kampanya mesajları'], 300, null, 'tek oturum', null, false, 53),
('fiyatlama-ve-kar', 'atolye', null, 'Fiyatlama ve Kâr Hesabı', 'Gerçekte ne kazandığını bil',
 'Komisyon, kargo ve reklam maliyeti sonrası gerçek kâr; doğru fiyat.', array['Kâr hesap tablosu','Reklam maliyetini fiyata katma','Kampanya fiyatlaması'], 250, null, 'tek oturum', null, false, 54),

('partnerlik-haftalik', 'icerik', 'Partnerlik', 'Partnerlik · Haftalık', '7 hazır içerik',
 'E-ticaret paketi satan partnerler için bir haftalık hazır içerik.', array['3 Reels','2 kaydırmalı post','2 story dizisi','Açıklama metinleri ve takvim'], 500, null, 'haftalık', null, false, 60),
('partnerlik-aylik', 'icerik', 'Partnerlik', 'Partnerlik · Aylık', '30 hazır içerik',
 'Bir aylık hazır içerik ve takvim.', array['12 Reels','8 kaydırmalı post','10 story dizisi','4 "kendin çek" senaryosu'], 1000, null, 'aylık', null, false, 61),
('partnerlik-aylik-markali', 'icerik', 'Partnerlik', 'Partnerlik · Aylık Markalı', '30 içerik, logon ve numaranla',
 'Aylık paketin tamamı; logo, mağaza adı ve WhatsApp numaran her içeriğe yerleşmiş.', array['Aylık paketin tamamı','Logo ve iletişim bilgisi yerleşik','Herkesten farklı dosya'], 1500, null, 'aylık', null, false, 62),
('dogal-urunler-haftalik', 'icerik', 'Doğal Ürünler', 'Doğal Ürünler · Haftalık', '7 hazır içerik',
 'Takviye gıda ve doğal ürün satanlar için bir haftalık hazır içerik.', array['3 Reels','2 kaydırmalı post','2 story dizisi','Açıklama metinleri ve takvim'], 500, null, 'haftalık', null, false, 63),
('dogal-urunler-aylik', 'icerik', 'Doğal Ürünler', 'Doğal Ürünler · Aylık', '30 hazır içerik',
 'Bir aylık hazır içerik ve takvim.', array['12 Reels','8 kaydırmalı post','10 story dizisi','4 "kendin çek" senaryosu'], 1000, null, 'aylık', null, false, 64),
('dogal-urunler-aylik-markali', 'icerik', 'Doğal Ürünler', 'Doğal Ürünler · Aylık Markalı', '30 içerik, logon ve numaranla',
 'Aylık paketin tamamı; logo, mağaza adı ve WhatsApp numaran her içeriğe yerleşmiş.', array['Aylık paketin tamamı','Logo ve iletişim bilgisi yerleşik','Herkesten farklı dosya'], 1500, null, 'aylık', null, false, 65),

('sosyal-medya-yonetimi', 'hizmet', null, 'Sosyal Medya Yönetimi', 'Hesabını biz yönetelim',
 'İçerik planı, üretim, paylaşım, yorum ve mesaj takibi, aylık rapor.', array['Aylık içerik planı','Reels ve post üretimi','Paylaşım ve topluluk yönetimi','Aylık rapor'], null, null, 'teklif', null, false, 70),
('reklam-yonetimi', 'hizmet', null, 'Reklam Yönetimi', 'Meta reklamlarını biz kuralım',
 'Kampanya kurulumu, kreatif, kitle, haftalık optimizasyon ve rapor.', array['Kampanya kurulumu','Kreatif üretimi','Haftalık optimizasyon'], null, null, 'teklif', null, false, 71),
('reels-uretimi', 'hizmet', null, 'Reels Çekim ve Kurgu', 'Markana özel video',
 'Senaryo, çekim yönlendirmesi, kurgu, kapak ve açıklama.', array['Senaryo','Kurgu ve altyazı','Kapak ve açıklama'], null, null, 'teklif', null, false, 72)
on conflict (slug) do nothing;

-- Müfredat yardımcısı (dersler 'KOD|Başlık' biçiminde)
create or replace function pg_temp.modul(p_slug text, p_sort int, p_title text, p_lessons text[]) returns void
language plpgsql as $$
declare v_mod uuid; v_i int := 0; v_l text;
begin
  insert into public.modules (product_id, title, sort)
    select id, p_title, p_sort from public.products where slug = p_slug returning id into v_mod;
  foreach v_l in array p_lessons loop
    v_i := v_i + 1;
    insert into public.lessons (module_id, code, title, sort)
      values (v_mod, split_part(v_l, '|', 1), split_part(v_l, '|', 2), v_i);
  end loop;
end $$;

do $$ begin
  if exists (select 1 from public.modules m join public.products p on p.id = m.product_id where p.slug = 'ilk-basamak') then
    return;
  end if;
  -- İlk Basamak
  perform pg_temp.modul('ilk-basamak', 0, 'Giriş', array['İB-0.1|Hoş geldin','İB-0.2|Satışa giden yol']);
  perform pg_temp.modul('ilk-basamak', 1, 'Ürün ve müşteri', array['İB-1.1|Hangi ürünle başlamalısın','İB-1.2|Müşterini tanı']);
  perform pg_temp.modul('ilk-basamak', 2, 'Hesap kurulumu', array['İB-2.1|Instagram profesyonel hesap','İB-2.2|Satış yaptıran profil','İB-2.3|Facebook sayfası ve Business Suite','İB-2.4|WhatsApp Business']);
  perform pg_temp.modul('ilk-basamak', 3, 'Ne üreteceğim', array['İB-3.1|Satış getiren 5 içerik türü','İB-3.2|Yorum getiren tek taktik: iki seçenek','İB-3.3|Haftalık ritim']);
  perform pg_temp.modul('ilk-basamak', 4, 'Nasıl üreteceğim', array['İB-4.1|ChatGPT ile senaryo, kanca ve açıklama','İB-4.2|Canva ile post ve story','İB-4.3|Ürün fotoğrafından Reels','İB-4.4|Yüz göstermeden: ElevenLabs seslendirme','İB-4.5|10 dakikada sıfırdan bir Reels']);
  perform pg_temp.modul('ilk-basamak', 5, 'Story ve Instagram kanalı', array['İB-5.1|Story ile satış','İB-5.2|Öne çıkanlar ve yayın kanalı']);
  perform pg_temp.modul('ilk-basamak', 6, 'Mesajdan siparişe', array['İB-6.1|İlk cevap: 5 dakika kuralı','İB-6.2|WhatsApp karşılama ve hızlı yanıtlar','İB-6.3|4 adımlı satış görüşmesi','İB-6.4|İtirazlar','İB-6.5|Almayana takip ve etiketler']);
  perform pg_temp.modul('ilk-basamak', 7, 'Havuz', array['İB-7.1|Havuz: en değerli varlığın','İB-7.2|WhatsApp kanalı','İB-7.3|Tekrar satış mesajları']);
  perform pg_temp.modul('ilk-basamak', 8, 'Kapanış', array['İB-8.1|30 günlük aksiyon planı','İB-8.2|Sırada ne var: Yükseliş']);
  -- Yükseliş
  perform pg_temp.modul('yukselis', 0, 'Giriş', array['YK-0.1|Hoş geldin']);
  perform pg_temp.modul('yukselis', 1, 'Reklam altyapısı', array['YK-1.1|Öne çıkar butonu mu, gerçek reklam mı?','YK-1.2|Reklam Yöneticisi kurulumu','YK-1.3|Kampanya, reklam seti, reklam']);
  perform pg_temp.modul('yukselis', 2, 'Mesaj reklamı', array['YK-2.1|WhatsApp''a mesaj getiren kampanya','YK-2.2|Instagram DM kampanyası','YK-2.3|Reklamın reddedilirse']);
  perform pg_temp.modul('yukselis', 3, 'Ürün testi', array['YK-3.1|3 günlük ürün testi']);
  perform pg_temp.modul('yukselis', 4, 'Kitle', array['YK-4.1|Geniş kitle mi, ilgi alanı mı?','YK-4.2|Havuzdan özel kitle','YK-4.3|Benzer kitle']);
  perform pg_temp.modul('yukselis', 5, 'Kreatif makinesi', array['YK-5.1|İyi reklam videosunun anatomisi','YK-5.2|Claude''a giriş','YK-5.3|Claude ile 10 reklam metni ve senaryo','YK-5.4|Canva''da toplu üretim']);
  perform pg_temp.modul('yukselis', 6, 'Yeniden hedefleme', array['YK-6.1|İzleyip yazmayana, yazıp almayana']);
  perform pg_temp.modul('yukselis', 7, 'Bütçe ve okuma', array['YK-7.1|Hangi rakama bakılır','YK-7.2|Kapat, bekle, artır']);
  perform pg_temp.modul('yukselis', 8, 'Organik büyütme', array['YK-8.1|Reels serileri ve ortak gönderi','YK-8.2|Mikro influencer ile barter']);
  perform pg_temp.modul('yukselis', 9, 'Kapanış', array['YK-9.1|30 günlük reklam planı','YK-9.2|Sırada ne var: Zirve']);
  -- Zirve
  perform pg_temp.modul('zirve', 0, 'Giriş', array['ZR-0.1|Hoş geldin']);
  perform pg_temp.modul('zirve', 1, 'Yorum → DM otomasyonu', array['ZR-1.1|Otomasyon nasıl çalışır','ZR-1.2|ManyChat kurulumu','ZR-1.3|Reels için yorum → DM akışı','ZR-1.4|Story yanıtı ve DM anahtar kelimeleri']);
  perform pg_temp.modul('zirve', 2, 'WhatsApp otomasyonu', array['ZR-2.1|WhatsApp Business''ı otomatiğe almak','ZR-2.2|WhatsApp API''ye ne zaman geçilir']);
  perform pg_temp.modul('zirve', 3, 'Claude satış asistanı', array['ZR-3.1|Asistan dosyasını hazırlamak','ZR-3.2|Claude projesini kurmak','ZR-3.3|Gerçek mesajlarla deneme']);
  perform pg_temp.modul('zirve', 4, 'İçerik fabrikası', array['ZR-4.1|Ayda bir gün, 30 günlük içerik','ZR-4.2|Claude ile takvim ve senaryolar','ZR-4.3|Canva toplu tasarım ve ElevenLabs','ZR-4.4|Metricool ile zamanlama']);
  perform pg_temp.modul('zirve', 5, 'Müşteri takibi ve tekrar satış', array['ZR-5.1|Havuzu etiketlerle ayırmak','ZR-5.2|Satış sonrası mesaj dizisi','ZR-5.3|Tekrar satış kampanyası','ZR-5.4|Tavsiye ve arkadaşını getir']);
  perform pg_temp.modul('zirve', 6, 'Rapor', array['ZR-6.1|15 dakikalık haftalık rapor','ZR-6.2|Rakamları otomatik toplamak']);
  perform pg_temp.modul('zirve', 7, 'Ölçekleme', array['ZR-7.1|Kazanan reklamı büyütmek','ZR-7.2|İş bölümü','ZR-7.3|Kendi markana giden yol']);
  perform pg_temp.modul('zirve', 8, 'Kapanış', array['ZR-8.1|Merdivenin tepesi ve Zirve Kulübü']);
end $$;

-- İlk Basamak ödevleri (Merdiven Ligi)
insert into public.assignments (product_id, module_id, code, title, description, proof_hint, proof_kind, points, required, due_week, sort)
select p.id, m.id, v.code, v.title, v.description, v.proof_hint, v.proof_kind, v.points, v.required, v.due_week, v.sort
from public.products p
join (values
  ('Ö0',  'Giriş',              'Kendini tanıt',            'Grupta kendini tanıt ve 30 günlük hedefini yaz.', 'Grup mesajının ekran görüntüsü', 'herhangi', 5, false, 1, 1),
  ('Ö1',  'Ürün ve müşteri',    'Ürün ve müşteri kartı',     'Kitteki kartı doldur: vitrin ürünün, fiyatı, çözdüğü sorun; müşterin kim ve en çok neyi soruyor.', 'Kartın fotoğrafı ya da açıklama alanına metin', 'herhangi', 10, false, 1, 2),
  ('Ö2a', 'Hesap kurulumu',     'Satış yaptıran profil',     'Profesyonel hesap, bio formülü, tek link (WhatsApp, site ya da mağaza), en az 2 öne çıkan.', 'Profil ekran görüntüsü', 'dosya', 10, true, 1, 3),
  ('Ö2b', 'Hesap kurulumu',     'Hesapları bağla',           'Business Suite''te Instagram + Facebook + WhatsApp Business bağlı.', 'Bağlı hesaplar ekranının görüntüsü', 'dosya', 10, true, 1, 4),
  ('Ö3',  'Ne üreteceğim',      '7 günlük içerik takvimi',   'Gelecek 7 günün içeriğini yaz: her gün 1 içerik + 3 story fikri.', 'Takvim dosyası ya da linki', 'herhangi', 10, false, 2, 5),
  ('Ö4a', 'Nasıl üreteceğim',   'İlk Reels',                 'ChatGPT + Canva ile ürettiğin ilk Reels''i paylaş.', 'Reels linki', 'link', 15, true, 2, 6),
  ('Ö5',  'Story ve Instagram kanalı', 'Satış story serisi', 'Bir günde 5 story: ürün, kullanım, yorum/sonuç, anket ya da soru kutusu, nasıl sipariş. Seriyi öne çıkana ekle.', '5 story''nin ekran görüntüleri', 'dosya', 10, false, 3, 8),
  ('Ö6a', 'Mesajdan siparişe',  'Hazır yanıtlar',            'Instagram hazır yanıtlar ve WhatsApp karşılama mesajı kurulu.', 'Ekran görüntüleri', 'dosya', 10, false, 3, 9),
  ('Ö6b', 'Mesajdan siparişe',  'İlk satış görüşmesi',       'Gerçek bir müşteriyle 4 adımlı satış görüşmesi yap.', 'Müşteri adı ve numarası kapatılmış ekran görüntüsü', 'dosya', 15, true, 3, 10),
  ('Ö7',  'Havuz',              'WhatsApp kanalı ve ilk 3 duyuru', 'WhatsApp kanalı aç, ilk 10 üyeye ulaş, 3 duyuru paylaş.', 'Kanal ekranının görüntüsü', 'dosya', 10, false, 4, 11),
  ('Ö8',  'Kapanış',            'Sonraki 30 günün içerik planı', 'Şablonda 30 günlük plan: içerik türleri, günlük story, kanal duyuruları, sipariş hedefi.', 'Plan dosyası ya da linki', 'herhangi', 5, false, 4, 12)
) as v(code, module_title, title, description, proof_hint, proof_kind, points, required, due_week, sort) on true
left join public.modules m on m.product_id = p.id and m.title = v.module_title
where p.slug = 'ilk-basamak'
  and not exists (select 1 from public.assignments a where a.product_id = p.id);

-- İlk dönem (tarihi yönetim panelinden değiştir)
insert into public.cohorts (product_id, name, starts_on)
select id, 'İlk Basamak · 1. Dönem', date '2027-01-04' from public.products
where slug = 'ilk-basamak' and not exists (select 1 from public.cohorts c join public.products p on p.id = c.product_id where p.slug = 'ilk-basamak');
