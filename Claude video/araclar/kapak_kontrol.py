#!/usr/bin/env python3
"""Kapakları izleyicinin gördüğü boyutta önizler: YouTube telefon arama (168x94), telefon ana sayfa (360x202),
masaüstü önerilen (246x138); hem açık hem koyu temada, sağ altta süre rozetiyle. Reels kapakları için profil ızgarası
(ortadan 3:4 kırpım, 200x267) ve akış (9:16, 180x320).
Kullanım: python3 araclar/kapak_kontrol.py cikti.jpg --yatay t1.png t2.png ... [--dikey k1.png ...] [--sure 4:39]"""
import argparse
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument("cikti"); ap.add_argument("--yatay", nargs="*", default=[]); ap.add_argument("--dikey", nargs="*", default=[])
ap.add_argument("--sure", default="4:39")
a = ap.parse_args()
try: F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 11)
except OSError: F = ImageFont.load_default()

def rozet(im):
    d = ImageDraw.Draw(im); w, h = im.size; tw = d.textlength(a.sure, font=F)
    d.rounded_rectangle((w - tw - 10, h - 18, w - 3, h - 3), 3, fill=(0, 0, 0)); d.text((w - tw - 6, h - 17), a.sure, fill="white", font=F)
    return im

satirlar = []
for tema in [(255, 255, 255), (15, 15, 15)]:
    for (bw, bh) in [(168, 94), (246, 138), (360, 202)]:
        if not a.yatay: break
        sat = Image.new("RGB", (len(a.yatay) * (bw + 16) + 16, bh + 16), tema)
        for i, p in enumerate(a.yatay):
            sat.paste(rozet(Image.open(p).convert("RGB").resize((bw, bh), Image.LANCZOS)), (16 + i * (bw + 16), 8))
        satirlar.append(sat)
    if a.dikey:
        sat = Image.new("RGB", (len(a.dikey) * 2 * 216 + 16, 336), tema)
        for i, p in enumerate(a.dikey):
            im = Image.open(p).convert("RGB"); W, H = im.size; c = int(W * 4 / 3)
            izgara = im.crop((0, (H - c) // 2, W, (H - c) // 2 + c)).resize((200, 267), Image.LANCZOS)
            sat.paste(izgara, (16 + i * 432, 8)); sat.paste(im.resize((180, 320), Image.LANCZOS), (16 + i * 432 + 216, 8))
        satirlar.append(sat)
W = max(s.width for s in satirlar); H = sum(s.height for s in satirlar)
out = Image.new("RGB", (W, H), (128, 128, 128)); y = 0
for s in satirlar: out.paste(s, (0, y)); y += s.height
out.save(a.cikti, quality=92); print("kaydedildi:", a.cikti, out.size)
