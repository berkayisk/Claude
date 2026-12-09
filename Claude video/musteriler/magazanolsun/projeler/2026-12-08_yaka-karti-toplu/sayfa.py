# Toplu önizleme sayfaları: python3 sayfa.py 4  (2x2)  /  python3 sayfa.py 8 (4x2). Net PNG'lerden, QR'lar her sayfada doğrulanır.
import json, sys, os, zxingcpp
from PIL import Image
N = int(sys.argv[1]); C = 2 if N == 4 else 4; W = 1000 if N == 4 else 600
H = round(W * 3071 / 2126); G = 50 if N == 4 else 40
O = os.environ.get('OUT', 'ciktilar'); HARIC = [int(x) for x in os.environ.get('HARIC_NO', '').split()]
K = sorted([k for k in json.load(open('kisisel/kisiler.json')) if k['no'] not in HARIC], key=lambda k: k['no'])
d = f'{O}/onizleme_{N}li' if N == 8 else f'{O}/onizleme_{N}lu'; os.makedirs(d, exist_ok=True)
ok = 0
for s in range(0, len(K), N):
    sub = K[s:s + N]; S = Image.new('RGB', (C * W + (C + 1) * G, 2 * H + 3 * G), '#EDEDED')
    for i, k in enumerate(sub):
        ad = k['slug'].split('_', 1)[1]; x, y = G + (i % C) * (W + G), G + (i // C) * (H + G)
        S.paste(Image.open(f'{O}/png/Yaka_Karti_{ad}_90x130_net_600dpi.png').convert('RGB').resize((W, H), Image.LANCZOS), (x, y))
        r = zxingcpp.read_barcodes(S.crop((x + W - int(W * .3), y, x + W, y + int(W * .3))), try_invert=True); ok += bool(r) and r[0].text == k['link']
    p = f'{d}/Yaka_Kartlari_{N}{"li" if N == 8 else "lu"}_{s // N + 1:02d}_({s + 1}-{s + len(sub)}).jpg'; S.save(p, quality=95)
print(len(K), 'kart, QR doğru:', ok)
