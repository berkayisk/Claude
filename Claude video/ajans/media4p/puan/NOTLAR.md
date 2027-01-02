# Sosyal medya puanlama uygulaması
10 soru -> ad, firma, e-posta formu -> puan ekranda + Google tablosu + otomatik rapor maili (Berkay'ın kararı: mail puandan önce).
- Puan firmanın kendi cevaplarından hesaplanır, Instagram hesabı okunmaz.
- Kaynak: ortak.js (sorular, puan, rapor), sayfa.kaynak.html, sunucu.kaynak.gs. `node yap.js` üretir, `node dene.js <klasör>` dener.
- onizleme/index.html kayıt yapmaz. yayin/index.html ancak ayar.json'da sunucu, unvan, iletisim doluysa çıkar.
## Yayına alma
1. Google E-Tablosu aç > Uzantılar > Apps Script > yayin/sunucu.gs yapıştır > Dağıt > Web uygulaması (Yürüten: ben, Erişim: herkes). Mailler bu Google hesabından gider; ücretsiz hesapta günlük sınır yaklaşık 100 alıcı.
2. Verilen /exec adresini ayar.json "sunucu"ya, resmi unvan+adresi "unvan"a, e-postayı "iletisim"e yaz; node yap.js.
3. yayin/index.html'i alan adına koy, kendi adresinle bir deneme yap (tabloya satır + mail).
## Hukuk
metinler.html: aydınlatma metni, tanıtım onayı, kullanım koşulları (üç ayrı metin; KVKK 2026/347 ilke kararı). Tanıtım onayı isteğe bağlı ve boş gelir; puan için şart KOŞULAMAZ. Metin değişirse ayar.json "surum" artırılır.
Açık işler: Google'a yurt dışı aktarım için KVKK m.9 dayanağı (standart sözleşme) uzmana sorulacak; onaylar 3 iş günü içinde İYS'ye girilecek, girilmeyen geçersiz; 1 yılı dolan kayıtlar silinecek.
## Mail marketing kuralı
Kampanya maili sadece "Tanıtım izni = Evet" ve "Listeden çıktı" boş olanlara. İlk kampanyadan önce İYS kaydı ve her mailde çıkış bağlantısı. Aydınlatma metni bir uzmana okutulmalı.
