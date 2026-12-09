"""Gün 9 karuseli: Terk edilen sepeti geri kazanmanın 5 yolu -> karusel.html (g03 şablonunun stili)"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open("../../2026-12-03_g03-sepet-terki/karusel/karusel.html").read()
head = src[:src.index("</style>")] + """
.adim { font-weight: 900; font-size: 40px; color: var(--tur); letter-spacing: 3px; }
p b { color: var(--tur); }
</style></head><body>
"""


def alt(i):
    return f'<div class="alt"><span>@eticaretteperdearkasi</span><span class="no">{i}/7{" →" if i == 1 else ""}</span></div>'


kural = [
    ("1", "İlk hatırlatma<br><span class='vurgu'>1 saat içinde</span>",
     "Müşteri sepeti bıraktıktan sonra ilk mesajı <b>sıcakken</b> gönder. Ertesi gün çoğu çoktan unutmuş olur.",
     "E-posta, SMS ya da WhatsApp: sadece ticari ileti izni veren müşteriye (İYS)."),
    ("2", "Tek değil<br><span class='vurgu'>3 mesaj</span>",
     "1 saat, 24 saat, 48 saat. Omnisend verisinde 3 mesajlık seri, tek mesaja göre <b>yaklaşık %69 daha fazla</b> sipariş getirdi.",
     "Her mesaj farklı bir şey söylesin: hatırlat → ikna et → son şans."),
    ("3", "Ürünü göster,<br><span class='vurgu'>yolu kısalt</span>",
     "Mesajda ürünün fotoğrafı, adı ve fiyatı olsun. Düğme müşteriyi <b>dolu sepete</b> geri götürsün.",
     "Tekrar ürün aratmak zorunda kalan müşteri ikinci kez kaybolur."),
    ("4", "Asıl itirazı<br><span class='vurgu'>cevapla</span>",
     "Sepet terkinin bir numaralı sebebi <b>sürpriz ek ücretler</b>. İkinci mesajda kargo ücretini, teslim gününü ve iade şartını açıkça yaz.",
     "“Kargo ücretsiz · Perşembe kapında · 14 gün iade” gibi."),
    ("5", "İndirimi<br><span class='vurgu'>sona sakla</span>",
     "İlk mesajda indirim verirsen müşteri sepeti <b>bilerek bırakmayı</b> öğrenir. Küçük bir teşviki üçüncü mesaja koy.",
     "Önce güven ver, kupon en son gelsin."),
]
S = [f"""<section>
  <div class="rozet">KAYDET 📌</div>
  <h1 style="margin-top:50px;">TERK EDİLEN<br>SEPETİ GERİ<br>KAZANMANIN<br><span class="vurgu">5 YOLU</span></h1>
  <p>Her 10 sepetten 7'si yarım kalıyor.<br>Bir kısmını geri alabilirsin.</p>
  {alt(1)}</section>"""]
for i, (no, h, p, ip) in enumerate(kural):
    S.append(f"""<section>
  <div class="num">{no}</div>
  <div class="adim">YOL {no}</div>
  <h2>{h}</h2>
  <p style="font-size:44px;">{p}</p>
  <div class="ipucu">{ip}</div>
  {alt(i + 2)}</section>""")
S.append("""<section class="tur">
  <h2 style="margin-top:0; color:#141a2e;">HATIRLATMA<br>SERİN HAZIR MI?</h2>
  <div class="liste">
    <div><span>1</span>1 saat: “Sepetinde unuttun”</div>
    <div><span>2</span>24 saat: kargo, teslim, iade</div>
    <div><span>3</span>48 saat: son şans + küçük teşvik</div>
  </div>
  <p style="font-weight:900; font-size:46px; margin-top:28px;">Sen terk edilen sepete<br>mesaj atıyor musun?<br>Yorumlara yaz 💬</p>
  <div class="kaynak" style="color:#141a2e; opacity:.7;">Kaynak: Baymard Institute (sepet terki %70,22) · Omnisend (3 mesajlık seri)</div>
  <div class="alt" style="color:#141a2e;"><span>@eticaretteperdearkasi</span><span class="no">7/7</span></div></section>""")
open("karusel.html", "w").write(head + "\n".join(S) + "\n</body></html>")
print("karusel.html", len(S))
