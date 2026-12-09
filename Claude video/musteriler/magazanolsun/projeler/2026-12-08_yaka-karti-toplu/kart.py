# Her kişi için B2 (Ege son hali, beyaz QR) kartının HTML'ini üretir.
# Fotoğraf katmanı PIL ile 600 ppi'de hazırlanır (göz mesafesi + yüz yüksekliği Ege'ye göre normalize).
import json, re, sys, os, numpy as np, qrcode
from PIL import Image
from yuz import yuz
SAB = os.path.abspath('../2026-12-04_yaka-karti-10-ornek')
T = open(f'{SAB}/kart_ege_vektor.html', encoding='utf-8').read(); T = re.sub(r'url\((girdiler/[^)]*)\)', lambda m: 'url("file://' + SAB + '/' + m.group(1) + '")', T)
K = json.load(open('kisisel/kisiler.json'))
GOZ_M, YUZ_H, GX, GY = 100.0, 283.0, 567.0, 462.0      # Ege kartından ölçüldü (kart px, 300 dpi)
TOP, BOT, X2 = 240, 990, 2                            # foto katmanı: y 240–990, 2x çözünürlük (600 ppi)
TR = str.maketrans('iı', 'İI')
def buyuk(s): return s.translate(TR).upper()
def tel(t): t = t[-10:]; return f'+90 {t[:3]} {t[3:6]} {t[6:8]} {t[8:]}'
def qr_svg(url):
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0); q.add_data(url); q.make(fit=True)
    m = q.get_matrix(); n = len(m)
    d = ''.join(f'M{x},{y}h1v1h-1z' for y in range(n) for x in range(n) if m[y][x])
    return n, d
rapor = []
sec = sys.argv[1:]
for k in K:
    if sec and str(k['no']) not in sec: continue
    if not k.get('foto') and not k.get('dekupe'): print('foto yok, atlandı:', k['no']); continue
    if 'r_sonum' in dir(): del r_sonum
    src = k.get('dekupe') or f"kisisel/dekupe/{k['slug']}.png"
    f, top, (w, h) = yuz(src)
    im = Image.open(src).convert('RGBA'); a = np.array(im)[..., 3]
    s = np.sqrt((GOZ_M / f['gozmesafe']) * (YUZ_H / f['h']))
    s *= k.get('olcek_carpan', 1.0)                     # elle ince ayar (kisiler.json)
    ox, oy = GX - f['gozx'] * s, GY - f['gozy'] * s
    alt_kesik = a[-3:].max() > 128
    if alt_kesik and oy + h * s < BOT + 4:             # gövde katman bitmeden kesiliyorsa göz noktası etrafında büyüt
        gy = min(GY + 70, BOT + 4 - (h - f['gozy']) * s)       # önce en fazla 70 px aşağı kaydır
        s2 = max(s, (BOT + 4 - gy) / (h - f['gozy']))           # yetmezse göz noktası etrafında büyüt
        ox = GX - f['gozx'] * s2; oy = gy - f['gozy'] * s2; s = s2
    ppi = 300 / (s * 96 / 300 * 0 + 1) if False else (min(w, h) and 300 * (1 / s))  # kaynak px başına kart px → efektif ppi
    ox += k.get('x_kaydir', 0)                         # elle yatay ince ayar
    lay = Image.new('RGBA', (1134 * X2, (BOT - TOP) * X2), (0, 0, 0, 0))
    big = im.resize((max(1, round(w * s * X2)), max(1, round(h * s * X2))), Image.LANCZOS)
    lay.alpha_composite(big, (round(ox * X2), round((oy - TOP) * X2))) if ox >= 0 and oy >= TOP else lay.paste(big, (round(ox * X2), round((oy - TOP) * X2)), big)
    lp = os.path.abspath(f"kisisel/katman/{k['slug']}.png"); lay.save(lp)
    kel = buyuk(k['ad']).split(); ns = k.get('soyad_kelime', 1); ad = ' '.join(kel[:-ns]); soy = ' '.join(kel[-ns:])
    n, d = qr_svg(k['link'])
    html = re.sub(r'<svg class="a" style="right:100px; top:76px; width:150px; height:150px" viewBox="0 0 37 37"[^>]*><path fill="white" d="[^"]*"/></svg>',
                  f'<svg class="a" style="right:100px; top:76px; width:150px; height:150px" viewBox="0 0 {n} {n}" shape-rendering="crispEdges"><path fill="white" d="{d}"/></svg>', T)
    html = re.sub(r'<div class="a" style="left:167px; top:280px;[^>]*></div>',
                  f'<img class="a" style="left:0; top:{TOP}px; width:1134px; height:{BOT-TOP}px" src="file://{lp}">', html)
    html = html.replace('<div class="a orta" style="top:1114px"><div class="ad" style="font-size:114px">EGE <b>IŞIK</b></div></div>',
                        f'<div class="a orta" id="adk" style="top:1114px"><div class="ad" id="ad" style="font-size:114px; white-space:nowrap; display:inline-block">{ad} <b>{soy}</b></div></div>')
    html = html.replace('<div class="a orta" style="top:1275px">', '<div class="a orta" id="hapk" style="top:1275px">')
    if k['tel']: html = html.replace('+90 507 878 48 81', tel(k['tel']))
    else: html = re.sub(r'<div class="a" style="left:0; width:1134px; bottom:60px;.*?</div>', '', html, flags=re.S)   # telefon yoksa satırı kaldır
    html = html.replace('</body>', '''<script>
document.fonts.ready.then(() => { const A = document.getElementById('ad'), MAX = 930;
  let fs = 114; while (A.scrollWidth > MAX && fs > 88) { fs -= 2; A.style.fontSize = fs + 'px'; }
  if (A.scrollWidth > MAX) { const b = A.querySelector('b'); const ilk = A.firstChild.textContent.trim();
    A.innerHTML = ilk + '<br><b>' + b.textContent + '</b>'; A.style.lineHeight = '1.08'; fs = 92; A.style.fontSize = fs + 'px';
    while (A.scrollWidth > MAX && fs > 60) { fs -= 2; A.style.fontSize = fs + 'px'; }
    document.getElementById('hapk').style.top = (1114 + A.offsetHeight + 40) + 'px'; }
  document.body.dataset.hazir = fs; });
</script></body>''')
    assert 'id="ad"' in html and 'file://' in html and f'viewBox="0 0 {n} {n}"' in html
    open(f"kisisel/html/{k['slug']}.html", 'w', encoding='utf-8').write(html)
    r = dict(no=k['no'], ad=k['ad'], olcek=round(float(s), 3), kaynak_ppi=round(600 / (s * X2) * 300 / 300 * X2 / 2 * 300 / 300 * 1, 0), yuz_skor=round(float(f['skor']), 2), qr_n=n, alt_kesik=bool(alt_kesik))
    r['sonum'] = 'r_sonum' in dir(); r['kaynak_ppi'] = int(round(300 / float(s)))   # kart 300 dpi; kaynak 1 px = s kart px
    rapor.append(r); print(r)
json.dump(rapor, open('kisisel/rapor.json', 'w'), ensure_ascii=False, indent=0)
