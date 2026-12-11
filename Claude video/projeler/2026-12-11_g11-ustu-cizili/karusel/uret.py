"""Gün 11 karuseli: Özellik değil fayda — açıklama örnekleri -> karusel.html (g03 şablonunun stili)"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open("../../2026-12-03_g03-sepet-terki/karusel/karusel.html").read()
head = src[:src.index("</style>")] + """
.adim { font-weight: 900; font-size: 40px; color: var(--tur); letter-spacing: 3px; }
p b { color: var(--tur); }
.kutu { width: 100%; box-sizing: border-box; border-radius: 26px; padding: 28px 34px; margin-top: 26px; }
.kutu .et { font-weight: 900; font-size: 32px; letter-spacing: 3px; }
.kutu .m { font-weight: 700; font-size: 44px; line-height: 1.3; margin-top: 8px; }
.oz { background: var(--kart); color: var(--soluk); }
.oz .et { color: var(--kirmizi); }
.fy { background: var(--krem); color: #141a2e; }
.fy .et { color: #0f9d58; }
.fy .m { font-weight: 800; }
.urun { font-size: 120px; line-height: 1; }
</style></head><body>
"""


def alt(i):
    return f'<div class="alt"><span>@eticaretteperdearkasi</span><span class="no">{i}/8{" →" if i == 1 else ""}</span></div>'


ornek = [
    ("☕", "Termos", "Paslanmaz çelik, çift cidarlı, 500 ml.", "Sabah koyduğun kahve öğlen hâlâ sıcak."),
    ("🔋", "Powerbank", "10.000 mAh kapasite.", "Telefonunu iki kez tam şarj eder; uzun günde prizi aramazsın."),
    ("👟", "Spor ayakkabı", "Memory foam taban.", "Bütün gün ayaktasın, akşam ayağın ağrımıyor."),
    ("🛏️", "Nevresim", "%100 pamuk, 200 tel.", "Nefes alır; yazın terletmez, yıkadıkça yumuşar."),
    ("🎒", "Sırt çantası", "Su itici kumaş, 15,6\" laptop bölmesi.", "Yağmurda laptopun kuru kalır, sırtın rahat eder."),
]
S = [f"""<section>
  <div class="rozet">KAYDET 📌</div>
  <h1 style="margin-top:50px;">ÖZELLİK<br>DEĞİL<br><span class="vurgu">FAYDA</span></h1>
  <p>Ürün açıklamasını satışa çeviren<br>5 önce / sonra örneği.</p>
  {alt(1)}</section>""",
f"""<section>
  <div class="adim">FARK NE?</div>
  <h2>Müşteri ürünü değil,<br><span class='vurgu'>sonucu</span> satın alır.</h2>
  <div class="kutu oz"><div class="et">ÖZELLİK</div><div class="m">Ürün <b style="color:var(--krem)">ne</b>?</div></div>
  <div class="kutu fy"><div class="et">FAYDA</div><div class="m">Müşterinin hayatında <b style="color:#e8650a">ne değişir</b>?</div></div>
  {alt(2)}</section>"""]
for i, (ik, ad, oz, fy) in enumerate(ornek):
    S.append(f"""<section>
  <div class="num">{i + 1}</div>
  <div class="urun">{ik}</div>
  <div class="adim" style="margin-top:20px;">ÖRNEK {i + 1} · {ad.upper()}</div>
  <div class="kutu oz"><div class="et">✗ ÖZELLİK</div><div class="m">{oz}</div></div>
  <div class="kutu fy"><div class="et">✓ FAYDA</div><div class="m">{fy}</div></div>
  {alt(i + 3)}</section>""")
S.append("""<section class="tur">
  <h2 style="margin-top:0; color:#141a2e;">FORMÜL</h2>
  <div class="formul" style="margin-top:30px;">Özellik + <span style="color:#e8650a">“yani”</span> + fayda</div>
  <p style="font-weight:700; font-size:40px; margin-top:30px;">“10.000 mAh, <b style="color:#141a2e">yani</b> telefonun iki kez dolar.”<br>Açıklamandaki her özelliğin yanına bir “yani” ekle.</p>
  <p style="font-weight:900; font-size:46px; margin-top:28px;">Senin ürününün en büyük faydası ne?<br>Yorumlara yaz 💬</p>
  <div class="alt" style="color:#141a2e;"><span>@eticaretteperdearkasi</span><span class="no">8/8</span></div></section>""")
open("karusel.html", "w").write(head + "\n".join(S) + "\n</body></html>")
print("karusel.html", len(S))
