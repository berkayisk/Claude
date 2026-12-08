# Murat Ünlü: gönderilen (önceden dekupe edilmiş) fotoğrafta sağ yanak (izleyicinin sağı) kesik gelmiş.
# Saç bitiminden (306,108) çeneye (269,184) doğal bir yanak eğrisi (doğrusal + sinüs çıkıntı) çizilir,
# mevcut kenar ile eğri arası yalnızca ten piksellerinden beslenen inpaint ile doldurulur, alfa tamamlanır.
import numpy as np, cv2, sys
from PIL import Image
D = float(sys.argv[1]) if len(sys.argv) > 1 else 11
o = np.array(Image.open('kisisel/foto/02_MURAT_UNLU.png').convert('RGBA'))
a = o[..., 3].copy(); h, w = a.shape; m = a > 128
(YA, XA), (YB, XB) = (106, 306), (186, 269)
dolgu = np.zeros_like(m)
for y in range(YA, YB + 1):
    t = (y - YA) / (YB - YA)
    xt = XA + (XB - XA) * t + D * np.sin(np.pi * t) ** 0.8
    xs = np.where(m[y, 200:])[0]; xe = 200 + xs.max() if len(xs) else XA
    if xt > xe: dolgu[y, xe - 5:int(round(xt)) + 1] = True     # eski yarı saydam kenarı da kapat
print('doldurulan px:', int(dolgu.sum()))
yakin = cv2.dilate(dolgu.astype(np.uint8), np.ones((31, 31), np.uint8)) > 0
ic = cv2.erode(m.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0          # kesik kenarın koyu saçağını da yeniden boya
bil = yakin & ~ic
bgr = cv2.cvtColor(o[..., :3], cv2.COLOR_RGB2BGR)
bgr = cv2.inpaint(bgr, bil.astype(np.uint8) * 255, 6, cv2.INPAINT_TELEA)
o[..., :3] = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
a2 = np.where(dolgu, 255, a).astype(np.uint8)
yum = cv2.GaussianBlur(a2, (5, 5), 1.0); kenar = cv2.dilate(dolgu.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
a2[kenar & ~m] = yum[kenar & ~m]; o[..., 3] = a2
Image.fromarray(o).save('kisisel/foto/02_MURAT_UNLU_yanak.png')
bg = Image.new('RGBA', (w, h), (190, 30, 90, 255)); bg.alpha_composite(Image.fromarray(o))
bg2 = Image.new('RGBA', (w, h), (190, 30, 90, 255)); bg2.alpha_composite(Image.open('kisisel/foto/02_MURAT_UNLU.png').convert('RGBA'))
S = Image.new('RGB', (1000, 500)); S.paste(bg2.convert('RGB').crop((150, 0, 400, 250)).resize((500, 500)), (0, 0))
S.paste(bg.convert('RGB').crop((150, 0, 400, 250)).resize((500, 500)), (500, 0)); S.save('kisisel/murat_yanak.jpg')
