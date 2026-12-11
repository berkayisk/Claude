# Ezginin Takı Atölyesi örnek hesabı için görseller (İB-2.2 ekran kaydı): logo, 3 öne çıkan story, 3 sabit gönderi.
import pathlib, sys
from playwright.sync_api import sync_playwright
F = pathlib.Path("/home/user/Claude/Claude video/node_modules/@fontsource")
def ff(fam, file, w, st="normal"):
    return f"@font-face{{font-family:'{fam}';src:url('file://{F}/{file}') format('woff2');font-weight:{w};font-style:{st}}}"
FONTS = "".join([
    ff("Playfair", "playfair-display/files/playfair-display-latin-400-normal.woff2", 400),
    ff("Playfair", "playfair-display/files/playfair-display-latin-ext-400-normal.woff2", 400),
    ff("Playfair", "playfair-display/files/playfair-display-latin-600-normal.woff2", 600),
    ff("Playfair", "playfair-display/files/playfair-display-latin-ext-600-normal.woff2", 600),
    ff("Playfair", "playfair-display/files/playfair-display-latin-400-italic.woff2", 400, "italic"),
    ff("Playfair", "playfair-display/files/playfair-display-latin-ext-400-italic.woff2", 400, "italic"),
    ff("Mont", "montserrat/files/montserrat-latin-500-normal.woff2", 500),
    ff("Mont", "montserrat/files/montserrat-latin-ext-500-normal.woff2", 500),
    ff("Mont", "montserrat/files/montserrat-latin-600-normal.woff2", 600),
    ff("Mont", "montserrat/files/montserrat-latin-ext-600-normal.woff2", 600),
])
KREM, YESIL, ALTIN, KOYU = "#F3ECE2", "#22413A", "#C4A062", "#1B2522"
CSS = f"""{FONTS}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{background:{KREM};color:{YESIL};font-family:Mont;overflow:hidden}}
.serif{{font-family:Playfair}}
.c{{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
.cizgi{{width:120px;height:3px;background:{ALTIN};margin:40px auto}}
.etiket{{letter-spacing:.32em;text-transform:uppercase;font-weight:600;color:{ALTIN}}}
"""
def tas(boy, renk=ALTIN):
    # küçük stilize taş / elmas işareti
    return f"""<svg width="{boy}" height="{boy}" viewBox="0 0 100 100"><path d="M50 8 L86 38 L50 92 L14 38 Z" fill="none" stroke="{renk}" stroke-width="4"/><path d="M14 38 H86 M32 38 L50 8 L68 38 L50 92 L32 38" fill="none" stroke="{renk}" stroke-width="3"/></svg>"""
IKON = {
 "Ürünler": tas(260, KREM),
 "Yorumlar": f"""<svg width="260" height="260" viewBox="0 0 100 100"><path d="M14 20 H86 V68 H44 L26 84 V68 H14 Z" fill="none" stroke="{KREM}" stroke-width="5" stroke-linejoin="round"/><path d="M32 40 h36 M32 52 h24" stroke="{KREM}" stroke-width="5" stroke-linecap="round"/></svg>""",
 "Sipariş": f"""<svg width="260" height="260" viewBox="0 0 100 100"><path d="M18 36 H82 L76 86 H24 Z" fill="none" stroke="{KREM}" stroke-width="5" stroke-linejoin="round"/><path d="M36 36 V28 a14 14 0 0 1 28 0 V36" fill="none" stroke="{KREM}" stroke-width="5"/></svg>""",
}
SAYFALAR = {}
SAYFALAR["logo"] = (1080, 1080, f"""<div class="c" style="background:{YESIL};color:{KREM}">
 {tas(150)}<div class="serif" style="font-size:150px;line-height:1;margin-top:34px;font-style:italic">Ezgi</div>
 <div class="etiket" style="font-size:40px;margin-top:30px;color:{ALTIN}">Takı Atölyesi</div></div>""")
def story(ad, alt=""):
    return (1080, 1920, f"""<div class="c" style="background:{KREM}">
 <div style="position:absolute;top:150px;width:100%" class="etiket"><span style="font-size:34px">Ezginin Takı Atölyesi</span></div>
 <div style="width:620px;height:620px;border-radius:50%;background:{YESIL};display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:-180px">
  {IKON[ad]}<div class="serif" style="color:{KREM};font-size:84px;margin-top:20px">{ad}</div></div>
 {alt}</div>""")
SAYFALAR["story-urunler"] = story("Ürünler", f"""<div style="position:absolute;bottom:260px;width:100%;font-size:52px;line-height:1.5">Doğal taş ve 925 ayar gümüş<br>takılarımız burada</div>""")
SAYFALAR["story-yorumlar"] = story("Yorumlar", f"""<div style="position:absolute;bottom:260px;width:100%;font-size:52px;line-height:1.5">Sizden gelen mesajlar<br>burada birikecek</div>""")
SAYFALAR["story-siparis"] = story("Sipariş", f"""<div style="position:absolute;bottom:170px;left:140px;right:140px;font-size:50px;line-height:1.6;left:110px;right:110px;text-align:left">
 <b style="color:{ALTIN}">1.</b> Beğendiğin takıyı seç<br><b style="color:{ALTIN}">2.</b> Profildeki linke dokun<br><b style="color:{ALTIN}">3.</b> Adresini yaz, siparişin 3 günde kargoda</div>""")
def gonderi(ust, baslik, satirlar):
    li = "".join(f'<div style="display:flex;gap:28px;align-items:baseline;margin:22px 0"><span class="serif" style="color:{ALTIN};font-size:56px;min-width:50px">{i+1}</span><span>{s}</span></div>' for i, s in enumerate(satirlar))
    return (1080, 1350, f"""<div class="c" style="background:{KREM};padding:110px">
 <div class="etiket" style="font-size:30px">{ust}</div>
 <div class="serif" style="font-size:96px;line-height:1.12;margin-top:40px">{baslik}</div>
 <div class="cizgi"></div>
 <div style="font-size:42px;line-height:1.4;text-align:left;align-self:stretch;padding:0 30px">{li}</div>
 <div style="position:absolute;bottom:70px;display:flex;gap:18px;align-items:center" class="etiket">{tas(44)}<span style="font-size:28px">Ezginin Takı Atölyesi</span></div></div>""")
SAYFALAR["gonderi-1-merhaba"] = gonderi("Merhaba", "Ben Ezgi,<br><i>takılarımı elimle yapıyorum</i>", ["Doğal taş ve 925 ayar gümüş", "Her parça kişiye özel tasarım", "Sevdiklerine hediye için paketli gönderim"])
SAYFALAR["gonderi-2-siparis"] = gonderi("Sabitlenen gönderi", "Nasıl sipariş<br><i>verilir?</i>", ["Beğendiğin takıyı seç", "Profildeki linke dokun", "Adresini yaz, gerisini biz hallederiz"])
SAYFALAR["gonderi-3-kargo"] = gonderi("Sabitlenen gönderi", "Kargo, ödeme<br><i>ve iade</i>", ["3 gün içinde kargoda", "Kapıda ya da kartla ödeme", "Beğenmezsen 14 gün içinde iade"])
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    for ad, (w, h, html) in SAYFALAR.items():
        pg = b.new_page(viewport={"width": w, "height": h})
        tmp = out.resolve() / f"_{ad}.html"
        tmp.write_text(f"<!doctype html><html lang='tr'><head><meta charset='utf-8'><style>{CSS}</style></head><body style='width:{w}px;height:{h}px;position:relative'>{html}</body></html>", encoding="utf-8")
        pg.goto(tmp.as_uri()); pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(out / f"{ad}.png"))
        pg.close(); tmp.unlink()
    b.close()
print("tamam", sorted(x.name for x in out.glob("*.png")))
