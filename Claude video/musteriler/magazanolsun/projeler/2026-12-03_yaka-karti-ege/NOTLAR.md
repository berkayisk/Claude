# Ege Işık yaka kartı (2026-12-03)
- Referans: referanslar/ege_isik_eski.jpg. İstek: yerleşim ve detaylar aynı, yazı tipi/bannerlar profesyonel.
- Ölçü bizim kartlarla aynı: 100x140 mm + 3 mm taşma → 1252x1724 @300 dpi. kart.html → `node cek.js` → ciktilar/Yaka_Karti_Ege_Isik.png/.pdf
- Fotoğraf: referanstan BiRefNet dekupe (girdiler/ege_dekupe.png, 2x büyütülmüş _2x). Kaynak düşük çözünürlüklü; baskıda net olsun diye orijinal fotoğraf istenebilir.
- Logo: m_harf → magenta M (girdiler/m_magenta.png) + logo_beyaz'ın yazı kısmı (girdiler/logo_yazi.png). Font Poppins.
- Askı deliği yeri üst ortada koyu yuva olarak bırakıldı.
- v2: yan dalgalar 'kanat' gibi bulundu → radyal degrade (kenarda magenta, içe doğru şeffaf) + 14 px bulanıklık; üstte solan ince parlak çizgi.
- v3 (kullanıcı: 'o kısmı buradaki gibi yap'): dalgalar ilk referanstaki gibi dolgun magenta yüzeyler (sol üst 865'ten, sağ 1150'den), üst kenarda parlak çizgi, aşağı doğru dikey degrade ile isim panelinin altında şeffaflaşır.
- v4: kırmızılık kartın en altına kadar (dalgalar + isim panelinin arkasından başlayan tam genişlik magenta taban, koyu magentaya iner).
- v5: magenta tek parça saydam katman (opaklık 0.42→0.62, lacivert ve M filigranı altından görünür), parlak kenar çizgileri hafifletildi.
