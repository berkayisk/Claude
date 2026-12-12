# Sıfırdan Satışa YouTube fikir havuzu (satışın aşamaları + sosyal medya, Merdiven'e köprü) -> PDF
import pathlib
from playwright.sync_api import sync_playwright
F = pathlib.Path("/home/user/Claude/Claude video/node_modules/@fontsource")
def ff(fam, f, w): return f"@font-face{{font-family:'{fam}';src:url('file://{F}/{f}') format('woff2');font-weight:{w}}}"
FONTS = "".join(ff("Inter", f"inter/files/inter-{s}-{w}-normal.woff2", w) for s in ("latin","latin-ext") for w in (400,600,800))
FONTS += "".join(ff("Anton", f"anton/files/anton-{s}-400-normal.woff2", 400) for s in ("latin","latin-ext"))

# (başlık, videoda verilen, Merdiven'de devamı, format, öncelik)
GRUPLAR = [
 ("1 · Başlangıç ve model seçimi", "Satışa hangi yoldan girileceği", [
  ("Sıfır sermayeyle e-ticaret olur mu? 4 modelin dürüst karşılaştırması", "Stoksuz, kendi üretim, toptan al-sat ve hizmet satışı: her birinin sermaye, risk ve zaman ihtiyacı tek tabloda.", "İB-1.1 Hangi ürünle başlamalısın", "Tek", True),
  ("E-ticarete başlayanların ilk 90 günde yaptığı 7 hata", "Her hata bir cümle, yerine ne yapılmalı bir cümle. İzleyici kendi listesini işaretler.", "İB Modül 0", "Tek", False),
  ("Pazaryeri mi, kendi site mi, sosyal medya mı? İlk satış kanalını seçmek", "Komisyon, kontrol, trafik ve güven açısından üç kanalın karşılaştırması; kime hangisi.", "İB-0.2 Satışa giden yol", "Tek", False),
  ("Şirketsiz satış nereye kadar? Ne zaman şirket kurmalı?", "Konuk mali müşavir anlatır: hangi durumda şirket gerekir, ilk görüşmede sorulacak sorular. Rakamları uzman verir.", "Kanal içeriği (eğitimde yok)", "İlk Ağızdan", False),
 ]),
 ("2 · Ürün, fiyat ve kâr", "Satılan şeyin para kazandırıp kazandırmadığı", [
  ("Bu ürünü satarsan zarar edersin: 5 dakikada kâr hesabı", "Maliyet, kargo, komisyon, iade payı ve reklam payıyla tek bir örnek hesap; izleyici kendi ürününe uygular.", "İB-1.1, Yükseliş (reklam bütçesi)", "Tek", True),
  ("Ucuz satmak seni neden batırır? Fiyat belirlemenin 3 yolu", "Maliyet artı kâr, rakibe göre ve değere göre fiyat; hangisi ne zaman.", "İB-1.1", "Tek", False),
  ("Çok satanı satmak neden tuzak? Kalabalık ürün yerine doğru ürün", "Herkesin sattığı üründe yalnızca fiyatla yarışırsın; ürünü bir kitleye göre seçmenin mantığı.", "İB-1.1, İB-1.2", "Tek", False),
  ("Telefonla satan ürün fotoğrafı: 5 kural", "Işık, zemin, ölçek, kullanım anı, detay; her kural için önce ve sonra karesi.", "İB-4.3 Ürün fotoğrafından Reels", "Tek", False),
 ]),
 ("3 · Müşteri", "Kim alıyor, neden almıyor", [
  ("Müşteri neden almaz? Satın almanın önündeki 5 engel", "Güven, fiyat, zamanlama, ihtiyaç ve risk; her engel için tek cümlelik çözüm.", "İB-6.4 İtirazlar", "Tek", True),
  ("\"Herkes alır\" diyen kimseye satamaz: müşterini tek sayfada tanımla", "Müşteri tanımının 5 sorusu; izleyici kendi sayfasını doldurur.", "İB-1.2 Müşterini tanı", "Tek", False),
 ]),
 ("4 · Satış süreci", "Bir siparişin baştan sona yolculuğu", [
  ("Satışın 5 aşaması: bir siparişin anatomisi", "Dikkat, ilgi, güven, teklif, takip. Kanalın omurga videosu; diğer videolar bu aşamalardan birine bağlanır.", "Merdiven'in tamamı (yol haritası)", "Tek", True),
  ("\"Fiyat ne?\" diye soran müşteriye ilk cümle", "Fiyatı söylemeden önce kurulacak tek cümle ve \"fiyat DM'de\" demenin neden müşteri kaçırdığı.", "İB-6.3 4 adımlı satış görüşmesi", "Tek", False),
  ("\"Düşüneyim\" diyen müşteriye ne yazmalı?", "Israr etmeden takip: ne zaman ve hangi tonda; tek bir örnek mesaj.", "İB-6.5 Almayana takip", "Tek", False),
  ("İndirim yapmadan satış kapatmak", "Dürüst aciliyet (gerçek stok, gerçek kargo günü) ve güvence (iade, değişim); sahte geri sayımın neden ters teptiği.", "İB-6.3, İB-6.4", "Tek", False),
  ("Bu mesajda satış nerede kaçtı?", "Onur izinli, isimleri gizlenmiş gerçek mesaj konuşmalarını açar; Berkay kaçan anı gösterir.", "İB Modül 6", "Onur", True),
 ]),
 ("5 · Sipariş sonrası", "Kargo, iade, yorum ve ikinci sipariş", [
  ("İkinci siparişi getiren 3 mesaj", "Teşekkür, kullanım ipucu ve 30 gün sonraki mesajın ne zaman, ne amaçla atıldığı.", "İB-7.3 Tekrar satış mesajları", "Tek", True),
  ("Müşteriden yorum nasıl istenir?", "Doğru zaman ve doğru cümle; yorumun içeriğe nasıl dönüştüğü.", "İB-3.1, İB-5.2", "Tek", False),
  ("Kötü yorum geldi: şikâyeti müşteriye çevirmek", "Cevabın 3 adımı ve herkesin gördüğü yerde nasıl davranılacağı.", "İB Modül 6–7", "Tek", False),
 ]),
 ("6 · Sosyal medya", "Satışın trafik ve vitrin ayağı", [
  ("Instagram satıcıdan ne istiyor? Değişen ve değişmeyen", "Takipçi değil izlenme, izlenme değil mesaj: satıcının bakması gereken sinyaller.", "İB Modül 3", "Tek", False),
  ("TikTok mu, Instagram mı, Shorts mu? Satıcı için platform seçimi", "Her platformda kim var, ne satılıyor; başlangıçta neden tek platform.", "İB Modül 3", "Tek", False),
  ("Yüzünü göstermeden satış hesabı kurulur mu?", "Mümkün olan 3 içerik türü ve bedeli: güven daha yavaş gelir.", "İB-4.4 Yüz göstermeden seslendirme", "Tek", False),
  ("Günde 3 story ile satış: düzen", "Sabah, öğle ve akşam story'sinin görevi; biri her gün satış istemeli mi.", "İB-5.1 Story ile satış", "Tek", False),
  ("WhatsApp Business'ı satış aracına çeviren 3 ayar", "Katalog, karşılama mesajı, etiketler: ne işe yaradıkları.", "İB-2.4, İB-6.2", "Tek", False),
 ]),
 ("7 · Büyüme: reklam, otomasyon, rakamlar", "İlk siparişten sonrası", [
  ("Reklam vermeden önce sorman gereken 3 soru", "Ürün kâr bırakıyor mu, profil satışa hazır mı, mesajlara yetişebilir misin; reklamın boş hesaba neden para yaktığı.", "Yükseliş", "Tek", True),
  ("Satıcının takip etmesi gereken 5 rakam", "Mesaj sayısı, mesajdan siparişe oran, ortalama sepet, tekrar alım, ürün başı kâr; görüntülenme neden listede yok.", "İB Modül 8, Yükseliş", "Tek", True),
  ("Sen uyurken mesaja cevap: otomasyona giriş", "Otomasyon ne işe yarar, ne zaman gerekir, ne zaman müşteriyi soğutur.", "Zirve", "Tek", False),
  ("İlk 100 siparişten sonra: büyümeli mi, durmalı mı?", "Kargo, stok ve mesaj yükü büyümeden önce çözülmesi gerekenler.", "Yükseliş, Zirve", "Tek", False),
 ]),
 ("8 · Röportajlar", "Kanalın İlk Ağızdan formatı ve Onur'la sohbetler", [
  ("İlk Ağızdan: ilk siparişini alan satıcılar", "Gerçek satıcı anlatır: nereden başladı, neyi değiştirdi, ilk sipariş nasıl geldi. Rakam şişirilmez.", "İB (mezunlar çıkınca)", "İlk Ağızdan", True),
  ("İlk Ağızdan: işin mutfağı (kargo, tedarikçi, mali müşavir)", "Satıcının bilmediği tarafı uzman anlatır: kargo anlaşması, tedarikçi seçimi, vergi.", "Kanal içeriği", "İlk Ağızdan", False),
  ("1000 TL ile sıfırdan başlasan ne yaparsın?", "Onur bütçeyi verir, Berkay ilk 30 günü adım adım değil, öncelik sırasıyla anlatır.", "İB-8.1 30 günlük plan", "Onur", False),
  ("Mağaza röntgeni: kâr hesabı ve profil birlikte", "İzinli bir izleyicinin mağazası incelenir: ürün kâr bırakıyor mu, profil satıyor mu, mesaj nasıl karşılanıyor.", "İB Modül 1–2, 6", "Onur", False),
 ]),
]
CSS = f"""{FONTS}
@page{{size:A4}} *{{box-sizing:border-box}}
body{{font-family:Inter;color:#14213d;font-size:9.6pt;line-height:1.42;margin:0}}
h1{{font-family:Anton;font-weight:400;font-size:28pt;margin:0;line-height:1.1}}
.alt{{color:#5b6275;margin:4px 0 12px}}
.kural{{background:#FFF1E6;border-left:5px solid #F67102;padding:9px 13px;border-radius:4px;margin-bottom:6px}}
h2{{font-family:Anton;font-weight:400;font-size:15pt;margin:18px 0 2px;color:#14213d}}
.ga{{color:#F67102;font-weight:600;font-size:8.8pt;margin-bottom:4px}}
table{{width:100%;border-collapse:collapse}}
th{{text-align:left;font-size:7.8pt;text-transform:uppercase;letter-spacing:.06em;color:#5b6275;border-bottom:2px solid #14213d;padding:5px}}
td{{vertical-align:top;padding:7px 5px;border-bottom:1px solid #e0e3ea}}
tr{{page-break-inside:avoid}} h2{{page-break-after:avoid}}
.b{{font-weight:800}} .yildiz{{color:#F67102;font-weight:800}}
.f{{display:inline-block;font-size:7.4pt;font-weight:600;padding:1px 7px;border-radius:9px;background:#14213d;color:#fff;white-space:nowrap}}
.f.onur{{background:#F67102}} .f.ia{{background:#6b4fbb}}
.k{{color:#334;font-size:8.8pt}}
ol{{margin:6px 0 0 18px;padding:0}} li{{margin:3px 0}}
"""
n = 0; bolumler = ""; oncelikler = []
for bas, ac, vids in GRUPLAR:
    rows = ""
    for t, v, m, fm, o in vids:
        n += 1
        cls = {"Onur": "onur", "İlk Ağızdan": "ia"}.get(fm, "")
        if o: oncelikler.append((n, t))
        rows += f"<tr><td style='width:22px' class='b'>{n}</td><td style='width:33%'><span class='b'>{t}</span>{' <span class=yildiz>★</span>' if o else ''}</td><td>{v}</td><td style='width:19%' class='k'>{m}</td><td style='width:68px'><span class='f {cls}'>{fm}</span></td></tr>"
    bolumler += f"<div style='page-break-inside:avoid'><h2>{bas.upper()}</h2><div class='ga'>{ac}</div><table><tr><th></th><th>Video</th><th>Videoda verilen</th><th>Merdiven'de devamı</th><th>Format</th></tr>{rows}</table></div>"
onc = "".join(f"<li><b>{i}.</b> {t}</li>" for i, t in oncelikler)
html = f"""<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<h1>SIFIRDAN SATIŞA · YOUTUBE FİKİR HAVUZU</h1>
<div class="alt">{n} video önerisi, satışın aşamalarına göre · 12 Aralık 2026 · ★ önce çekilmesi önerilenler</div>
<div class="kural"><b>Kurgu:</b> Kanal satışın tamamını konuşur: model, ürün ve kâr, müşteri, satış görüşmesi, sipariş sonrası, büyüme. Sosyal medya bu yolun bir ayağı. Her video tek başına işe yarar bir şey verir (bir tablo, bir hesap, bir kural, bir örnek mesaj); adım adım sistem Merdiven'de kalır ve video, konusunun Merdiven'deki yerine bağlanarak biter.</div>
<div class="kural" style="background:#EEF1F8;border-color:#14213d"><b>Önce çekilmesi önerilenler (★):</b><ol>{onc}</ol></div>
{bolumler}
</body></html>"""
p = pathlib.Path(__file__).with_name("youtube_fikirleri.html"); p.write_text(html, encoding="utf-8")
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    pg = b.new_page(); pg.goto(p.resolve().as_uri()); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500)
    pg.pdf(path=str(p.with_name("Sifirdan_Satisa_YouTube_Fikirleri.pdf")), format="A4", print_background=True, margin={"top":"14mm","bottom":"14mm","left":"12mm","right":"12mm"})
    b.close()
print("ok", n)
