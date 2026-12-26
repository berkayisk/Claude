# İş paneli

`index.html` tek sayfalık paneldir; claude.ai artifact'i olarak çalışır (slug `029e2838-b5e8-46be-ae96-ff3d11fc4024`).
Kayıtlar sayfada değil artifact veritabanındadır; firma ve telefon bilgisi bu depoya konmaz.

- Koleksiyonlar: `isler`, `firmalar`, `yayin` (kimlik = tarih), `urunler`, `oneriler`, `aramalar` (arama kaydı), `teslimler` (kimlik = firma_ay), `ayarlar/metinler` (arama metinleri ve günlük hedef)
- Yetki: okuma ve yazma yalnızca Düzenleyen ve sahip (`db.rules`, kök `admin`)
- Asistanlar `sample` ile sayfayı açan kişinin Claude hesabında, düğmeye basınca çalışır
- `yayin` ilk kez `Claude video/yayin/takvim.json`'dan alındı; sabah planı eşitler (`SABAH.md`)
