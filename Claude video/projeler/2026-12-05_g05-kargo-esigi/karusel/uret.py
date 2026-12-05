"""Gün 5 karuseli: İlk 10 müşteriyi bulmanın 5 yolu -> karusel.html (g03 şablonunun stili)"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open("../../2026-12-03_g03-sepet-terki/karusel/karusel.html").read()
head = src[:src.index("</style>")] + """
.adim { font-weight: 900; font-size: 40px; color: var(--tur); letter-spacing: 3px; }
p b { color: var(--tur); }
</style></head><body>
"""


def alt(i):
    return f'<div class="alt"><span>@eticaretteperdearkasi</span><span class="no">{i}/8{" →" if i == 1 else ""}</span></div>'


yol = [
    ("1", "Tanıdığın ama<br>müşterin olmayan<br><span class='vurgu'>herkes</span>",
     "Eski iş arkadaşları, okul grupları, komşular. Bedava verme: <b>tam fiyatla</b> sat, karşılığında dürüst yorum iste.",
     "Hedef: ilk yorumlar ve ilk geri bildirim."),
    ("2", "Müşterin nerede<br><span class='vurgu'>toplanıyor?</span>",
     "Facebook grupları, forumlar, WhatsApp toplulukları. Önce <b>soru yanıtla, yardım et</b>; ürününü sonra söyle.",
     "Reklam değil, sohbet."),
    ("3", "Hazır trafiğe<br><span class='vurgu'>git</span>",
     "Pazaryerinde mağaza aç. İnsanlar zaten <b>alışveriş yapmak için</b> orada; seni aramalarında bulurlar.",
     "Kendi siten hazır olana kadar ilk satışlar buradan gelir."),
    ("4", "Küçük hesaplara<br><span class='vurgu'>ürün gönder</span>",
     "Nişindeki 5–20 bin takipçili hesaplara ücret yerine <b>ürün</b> teklif et. Kitlesi küçük ama güveni yüksek.",
     "Önce 10 hesaba yaz, cevap verenle başla."),
    ("5", "Her siparişi<br><span class='vurgu'>unutulmaz</span> yap",
     "Kutuya <b>el yazısı not</b> koy, teşekkür mesajı at, arkadaşına özel bir indirim kodu ver.",
     "İlk 10 müşterin, sonrakileri getirir."),
]
S = [f"""<section>
  <div class="rozet">KAYDET 📌</div>
  <h1 style="margin-top:50px;">İLK 10<br>MÜŞTERİYİ<br>BULMANIN<br><span class="vurgu">5 YOLU</span></h1>
  <p>Reklam bütçesi olmadan, bu hafta başlayabileceğin yollar.</p>
  {alt(1)}</section>""",
     f"""<section>
  <div class="rozet">ÖNCE MANTIK</div>
  <h2>İlk müşteriler<br><span class="vurgu">elle</span> bulunur.</h2>
  <p>Airbnb'nin kurucuları ilk günlerde New York'taki ev sahiplerini <b>tek tek</b> ziyaret etti, evlerin fotoğraflarını kendileri çekti.</p>
  <div class="ipucu">İlk 10 müşteri ölçeklenmez. <b>Sen</b> gidip bulursun.</div>
  <div class="kaynak">Kaynak: Paul Graham, “Do Things That Don't Scale” (2013)</div>
  {alt(2)}</section>"""]
for i, (no, h, p, ip) in enumerate(yol):
    S.append(f"""<section>
  <div class="num">{no}</div>
  <div class="adim">YOL {no}</div>
  <h2>{h}</h2>
  <p style="font-size:44px;">{p}</p>
  <div class="ipucu">{ip}</div>
  {alt(i + 3)}</section>""")
S.append("""<section class="tur">
  <h2 style="margin-top:0; color:#141a2e;">10 MÜŞTERİN<br>OLUNCA</h2>
  <div class="liste">
    <div><span>?</span>Neden aldıklarını sor</div>
    <div><span>?</span>Neyi beğenmediklerini sor</div>
    <div><span>?</span>Kime önerirlerdi, sor</div>
  </div>
  <p style="font-weight:800; font-size:46px;">Cevaplar, reklam metnin olur.</p>
  <p style="font-weight:900; font-size:46px; margin-top:22px;">İlk müşterini nasıl buldun?<br>Yorumlara yaz 💬</p>
  <div class="alt" style="color:#141a2e;"><span>@eticaretteperdearkasi</span><span class="no">8/8</span></div></section>""")
open("karusel.html", "w").write(head + "\n".join(S) + "\n</body></html>")
print("karusel.html", len(S))
