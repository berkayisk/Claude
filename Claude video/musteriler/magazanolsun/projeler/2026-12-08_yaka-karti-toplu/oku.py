# Excel'den kişi listesi (kisisel/kisiler.json) üretir ve fotoğrafları indirir. Kişisel veriler git'e girmez.
import openpyxl, json, re, sys, urllib.request, os, unicodedata
ws = openpyxl.load_workbook('kisisel/basvurular.xlsx').active
def slug(s):
    t = s.translate(str.maketrans('çğıöşüÇĞİÖŞÜ', 'cgiosuCGIOSU'))
    return re.sub(r'[^A-Za-z0-9]+', '_', unicodedata.normalize('NFKD', t)).strip('_')
K = []
for r in range(2, ws.max_row + 1):
    ad = ws.cell(r, 2).value
    if not ad: continue
    ad = ' '.join(ad.split())
    foto = ws.cell(r, 4).hyperlink.target; link = ws.cell(r, 5).hyperlink.target
    tel = re.sub(r'\D', '', str(ws.cell(r, 3).value))
    n = len(K) + 1; s = f'{n:02d}_{slug(ad)}'
    ext = os.path.splitext(foto.split('?')[0])[1].lower()
    K.append(dict(no=n, ad=ad, tel=tel, link=link, foto=f'kisisel/foto/{s}{ext}', slug=s))
    if not os.path.exists(K[-1]['foto']):
        req = urllib.request.Request(foto, headers={'User-Agent': 'Mozilla/5.0'})
        open(K[-1]['foto'], 'wb').write(urllib.request.urlopen(req, timeout=60).read())
    print(n, ad, tel, link[-36:], ext)
json.dump(K, open('kisisel/kisiler.json', 'w'), ensure_ascii=False, indent=1)
