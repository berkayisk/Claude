"""Gün 7 karuseli: Ürün fotoğrafının 6 kuralı -> karusel.html (g03 şablonunun stili)"""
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


kural = [
    ("1", "Ana görselde<br><span class='vurgu'>sade zemin</span>",
     "Beyaz ya da açık, düz bir zemin. Arkada eşya, yazı, logo olmasın. Gözü <b>sadece ürün</b> yakalasın.",
     "Pazaryerleri ana görselde genelde beyaz zemin ister."),
    ("2", "Ürün kadrajı<br><span class='vurgu'>doldursun</span>",
     "Ürün küçük kalırsa listede kaybolur. Kadrajın <b>yaklaşık %85'ini</b> ürün kaplasın.",
     "Telefonda küçük bir karede görüneceğini unutma."),
    ("3", "Yüksek<br><span class='vurgu'>çözünürlük</span>",
     "En uzun kenar <b>en az 1000 piksel</b> olsun. Müşteri yakınlaştırıp detaya bakabilsin.",
     "Bulanık fotoğraf, ucuz ürün izlenimi verir."),
    ("4", "Yumuşak<br><span class='vurgu'>ışık</span>",
     "Pencere önünde gün ışığı yeter. Flaşı kapat, <b>sert gölgeden</b> kaçın.",
     "Renk gerçeğe yakın çıkarsa iade azalır."),
    ("5", "Boyutu<br><span class='vurgu'>göster</span>",
     "Ürünü elde, masada ya da üzerinde göster. Müşteri <b>ne kadar büyük</b> olduğunu tahmin edebilsin.",
     "“Bu kadar küçük mü?” iadesinin önüne geçer."),
    ("6", "Detay ve<br><span class='vurgu'>kullanım</span>",
     "Doku, dikiş, etiket, ambalaj ve kullanım anı. Sık gelen soruları <b>fotoğrafla</b> cevapla.",
     "En az 5–6 fotoğraf: her biri ayrı bir soruyu yanıtlasın."),
]
S = [f"""<section>
  <div class="rozet">KAYDET 📌</div>
  <h1 style="margin-top:50px;">ÜRÜN<br>FOTOĞRAFININ<br><span class="vurgu">6 KURALI</span></h1>
  <p>Telefonla çekerken bile işe yarar.</p>
  {alt(1)}</section>"""]
for i, (no, h, p, ip) in enumerate(kural):
    S.append(f"""<section>
  <div class="num">{no}</div>
  <div class="adim">KURAL {no}</div>
  <h2>{h}</h2>
  <p style="font-size:44px;">{p}</p>
  <div class="ipucu">{ip}</div>
  {alt(i + 2)}</section>""")
S.append("""<section class="tur">
  <h2 style="margin-top:0; color:#141a2e;">ÇEKMEDEN<br>ÖNCE KONTROL</h2>
  <div class="liste">
    <div><span>✓</span>Sade zemin</div>
    <div><span>✓</span>Ürün kadrajı dolduruyor</div>
    <div><span>✓</span>1000 px ve üstü</div>
    <div><span>✓</span>Yumuşak ışık</div>
    <div><span>✓</span>Boyut ve detay</div>
  </div>
  <p style="font-weight:900; font-size:46px; margin-top:28px;">Ürün fotoğrafını neyle çekiyorsun?<br>Yorumlara yaz 💬</p>
  <div class="alt" style="color:#141a2e;"><span>@eticaretteperdearkasi</span><span class="no">8/8</span></div></section>""")
open("karusel.html", "w").write(head + "\n".join(S) + "\n</body></html>")
print("karusel.html", len(S))
