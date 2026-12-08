# İkinci Excel'den yeni kişileri kisiler.json'a ekler (no 46+), fotoğrafları indirir; mevcutlarda değişen link/telefonu raporlar.
import openpyxl, json, re, os, sys, urllib.request
import unicodedata
def slug(s):
    t = s.translate(str.maketrans('çğıöşüÇĞİÖŞÜ', 'cgiosuCGIOSU'))
    return re.sub(r'[^A-Za-z0-9]+', '_', unicodedata.normalize('NFKD', t)).strip('_')
K = json.load(open('kisisel/kisiler.json'))
tels = {k['tel'][-10:]: k for k in K if k['tel']}; links = {k['link']: k for k in K}
ws = openpyxl.load_workbook(sys.argv[1]).active
n = max(k['no'] for k in K)
for r in range(2, ws.max_row + 1):
    ad = ws.cell(r, 2).value
    if not ad: continue
    ad = ' '.join(ad.split()); tel = re.sub(r'\D', '', str(ws.cell(r, 3).value))
    h = ws.cell(r, 5).hyperlink; link = (h.target if h else str(ws.cell(r, 5).value)).replace('%0A', '').replace('\n', '').strip()
    eski = tels.get(tel[-10:]) or links.get(link)
    if eski:
        if eski['link'] != link: print('LİNK FARKI', eski['no'], eski['ad'], eski['link'], '→', link)
        continue
    n += 1; s = f'{n:02d}_{slug(ad)}'
    foto = ws.cell(r, 4).hyperlink.target; ext = os.path.splitext(foto.split('?')[0])[1].lower()
    yol = f'kisisel/foto/{s}{ext}'
    req = urllib.request.Request(foto, headers={'User-Agent': 'Mozilla/5.0'})
    open(yol, 'wb').write(urllib.request.urlopen(req, timeout=60).read())
    K.append(dict(no=n, ad=ad, tel=tel, link=link, foto=yol, slug=s, odeme=ws.cell(r, 8).value))
    print('YENİ', n, ad, tel, link, ext, ws.cell(r, 8).value)
json.dump(K, open('kisisel/kisiler.json', 'w'), ensure_ascii=False, indent=1)
