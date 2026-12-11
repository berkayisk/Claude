# İB-2.1 Instagram hesabını kur (11 Ara 2026) — ekran kayıtlı ilk ders

Kaynak Drive 1R4Zf1nc-KnCG5RRnZ2mFPSf0IdTwLuf1: `1211 (1).mp4` → girdiler/asil.mp4 (4K yatay, 8:06, kullanıcı kendisi kesti → KESME YOK, ses ham),
iki iPhone ekran kaydı (1170x2532, HEVC 60 fps, sessiz) → ekran1.mp4 (2:51), ekran2.mp4 (7:05).
İndirme: gdown klasör listesi çalışır ama dosya inişi googleusercontent'e yönlenir (kapalı); doğrudan
`curl -L "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"` çalışıyor (izinli host).

## Kullanıcının kuralları
- Ekran kayıtlarında şifre / diğer Instagram hesaplarının göründüğü anlar kesilir. Gerektiğinde ekran, gerekmediğinde sadece kişi,
  bazen ikisi birlikte; tamamen sessizken ekran kaydı tam ekran. Sese dokunulmaz. Bahsedilen alanlar ok işaretiyle gösterilir.

## Hassas bölgeler (kullanılmadı)
- ekran1 94–171 sn: Meta hesabı seçimi (başka hesap adı + foto), şifre, doğum tarihi, e-posta, onay kodu → hiç gösterilmedi.
- ekran2 0–12 sn: onay kodu + e-posta → gösterilmedi. ekran2 294.8–303.6 sn: iletişim bilgileri ekranındaki e-posta satırı
  ffmpeg'de bulanıklaştırıldı (ekran2_h.mp4'e gömülü; y 1008–1118).
- Profil başlığındaki hesap değiştirici (⌄) hiç açılmıyor; ayarlar ekranında başka hesap adı görünmüyor (kontrol edildi).

## Teknik
- Ekran kayıtları H.264 30 fps 648x1402'ye çevrildi (Chromium HEVC çözmez): ekran1_h.mp4, ekran2_h.mp4.
- Şablon: `bilesenler/EkranKaydi.tsx` (Ders.tsx'e `ekran` alanı). `ders_ayar.json` → `"ekran": {"parcalar": [{a,b,video,x,y,mod}], "oklar": [{s,son,x,y,yon}]}`
  a..b ders saniyesi, x..y kayıt saniyesi (hız = (y-x)/(b-a); anlatımla senkron için parça parça eşlendi), mod yan|tam.
  Ok koordinatları kayıt pikseli (1170x2532), yon = gövdenin olduğu taraf. Yan modda kamera kisi_sol (ders_plan ekler).
- Eşleme: konuşmadaki eylem cümleleri ("İleri deyip", "Kabul ediyoruz", "Adı değiştir", "Takı saat en üste çıktı") ekrandaki dokunuşlara bağlandı.
