# Sosyal medya puanlama uygulaması
10 soru -> puan ekranda (mail istemeden) -> rapor için firma, Instagram, e-posta -> Google tablosu + otomatik rapor maili.
- Puan firmanın kendi cevaplarından hesaplanır, Instagram hesabı okunmaz.
- Kaynak: ortak.js (sorular, puan, rapor), sayfa.kaynak.html, sunucu.kaynak.gs. `node yap.js` üretir, `node dene.js <klasör>` dener.
- onizleme/index.html kayıt yapmaz. yayin/index.html ancak ayar.json'da sunucu, unvan, iletisim doluysa çıkar.
## Yayına alma
1. Google E-Tablosu aç > Uzantılar > Apps Script > yayin/sunucu.gs yapıştır > Dağıt > Web uygulaması (Yürüten: ben, Erişim: herkes). Mailler bu Google hesabından gider; ücretsiz hesapta günlük sınır yaklaşık 100 alıcı.
2. Verilen /exec adresini ayar.json "sunucu"ya, resmi unvan+adresi "unvan"a, e-postayı "iletisim"e yaz; node yap.js.
3. yayin/index.html'i alan adına koy, kendi adresinle bir deneme yap (tabloya satır + mail).
## Mail marketing kuralı
Kampanya maili sadece "Tanıtım izni = Evet" ve "Listeden çıktı" boş olanlara. İlk kampanyadan önce İYS kaydı ve her mailde çıkış bağlantısı. Aydınlatma metni bir uzmana okutulmalı.
