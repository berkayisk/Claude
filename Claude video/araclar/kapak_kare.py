#!/usr/bin/env python3
"""Kapak için videodan aday kareler seçer: yüz net, kameraya dönük, ifadesi canlı (ağız açık/gülümseme, kaşlar).
Puan = yüz netliği × yüz boyutu × önden bakış × ifade. Birbirine en az --ara sn uzak en iyi N kareyi tam çözünürlükte kaydeder
ve numaralı bir temas sayfası (temas.jpg) yazar; Claude temas sayfasına bakıp mesaja uyan ifadeyi seçer.
Kullanım: python3 araclar/kapak_kare.py video.mp4 cikti_klasoru/ [--adim 0.5] [--n 12] [--ara 4] [--bas 0] [--son 0]"""
import argparse, os, json, subprocess, numpy as np, cv2
from huggingface_hub import hf_hub_download

ap = argparse.ArgumentParser()
ap.add_argument("video"); ap.add_argument("cikti")
ap.add_argument("--adim", type=float, default=0.5); ap.add_argument("--n", type=int, default=12)
ap.add_argument("--ara", type=float, default=4.0); ap.add_argument("--bas", type=float, default=0); ap.add_argument("--son", type=float, default=0)
a = ap.parse_args()
os.makedirs(a.cikti, exist_ok=True)

W, H = map(int, subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", a.video],
                               capture_output=True, text=True).stdout.strip().split(",")[:2])
k = max(1, W // 1280); w, h = W // k, H // k
det = cv2.FaceDetectorYN.create(hf_hub_download("opencv/face_detection_yunet", "face_detection_yunet_2023mar.onnx"), "", (w, h), 0.7, 0.3, 5000)
cmd = ["ffmpeg", "-v", "error", "-ss", str(a.bas)] + (["-to", str(a.son)] if a.son else []) + ["-i", a.video, "-vf", f"fps={1 / a.adim},scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"]
p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
adaylar = []; i = 0
while True:
    b = p.stdout.read(w * h * 3)
    if len(b) < w * h * 3: break
    img = np.frombuffer(b, np.uint8).reshape(h, w, 3)
    t = round(a.bas + i * a.adim, 2); i += 1
    _, yz = det.detect(img)
    if yz is None or not len(yz): continue
    f = max(yz, key=lambda r: r[2] * r[3])
    x, y, fw, fh = [int(v) for v in f[:4]]
    if fw < 40: continue
    goz_sag, goz_sol, burun, agiz_sag, agiz_sol = f[4:14].reshape(5, 2)
    goz_ara = np.linalg.norm(goz_sol - goz_sag) + 1e-6
    # önden bakış: burun gözlerin ortasında
    onden = max(0.0, 1 - abs(burun[0] - (goz_sag[0] + goz_sol[0]) / 2) / (goz_ara * 0.5))
    # ifade: ağız genişliği / göz arası (gülümseme ve açık ağız büyütür)
    ifade = np.linalg.norm(agiz_sol - agiz_sag) / goz_ara
    yuz = cv2.cvtColor(img[max(0, y):y + fh, max(0, x):x + fw], cv2.COLOR_BGR2GRAY)
    net = cv2.Laplacian(yuz, cv2.CV_64F).var() if yuz.size else 0
    adaylar.append({"t": t, "net": float(net), "boyut": fw / w, "onden": float(onden), "ifade": float(ifade), "guven": float(f[14]),
                    "kutu": [x * k, y * k, fw * k, fh * k]})
p.wait()
if not adaylar: raise SystemExit("yüz bulunamadı")
netler = np.array([c["net"] for c in adaylar]); ifadeler = np.array([c["ifade"] for c in adaylar])
for c in adaylar:
    c["puan"] = round(float(np.clip(c["net"] / np.percentile(netler, 90), 0, 1.2) * c["onden"] ** 0.7 * c["guven"]
                            * (0.6 + 0.8 * (c["ifade"] - ifadeler.min()) / (np.ptp(ifadeler) + 1e-6))), 4)
secilen = []
for c in sorted(adaylar, key=lambda c: -c["puan"]):
    if all(abs(c["t"] - s["t"]) >= a.ara for s in secilen): secilen.append(c)
    if len(secilen) >= a.n: break
secilen.sort(key=lambda c: c["t"])
kucuk = []
for n, c in enumerate(secilen, 1):
    yol = os.path.join(a.cikti, f"kare_{n:02d}_{c['t']:.1f}.jpg"); c["dosya"] = yol
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(c["t"]), "-i", a.video, "-frames:v", "1", "-q:v", "2", yol], check=True)
    tam = cv2.imread(yol); x, y, fw, fh = c["kutu"]; cx = x + fw // 2
    # yüz + omuzlar kırpımı (4:5): ifade temas sayfasında okunur
    kh = int(fh * 3.2); kw = int(kh * 0.8); x0 = max(0, cx - kw // 2); y0 = max(0, y - int(fh * 0.7))
    im = cv2.resize(tam[y0:y0 + kh, x0:x0 + kw], (320, 400))
    cv2.rectangle(im, (0, 0), (150, 34), (0, 0, 0), -1)
    cv2.putText(im, f"{n}  {c['t']:.1f}s", (6, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 230, 255), 2)
    kucuk.append(im)
while len(kucuk) % 6: kucuk.append(np.zeros_like(kucuk[0]))
temas = np.vstack([np.hstack(kucuk[r:r + 6]) for r in range(0, len(kucuk), 6)])
cv2.imwrite(os.path.join(a.cikti, "temas.jpg"), temas)
json.dump(secilen, open(os.path.join(a.cikti, "adaylar.json"), "w"), ensure_ascii=False, indent=1)
print(f"{len(secilen)} aday → {a.cikti}/temas.jpg")
