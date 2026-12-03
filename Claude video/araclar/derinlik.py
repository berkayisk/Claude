#!/usr/bin/env python3
"""Konuşan kişi çekimine sinematik derinlik: kişi net, arka plan (raf, arka oda) yumuşak bulanık ve hafif koyu.
Robust Video Matting (mobilenetv3 ONNX, zamansal tutarlı maske) + halesiz bulanıklık (maske ağırlıklı konvolüsyon:
kişinin rengi arka plana sızmaz).
Kullanım: python3 araclar/derinlik.py girdi.mp4 cikti.mp4 [--genislik 2560] [--sigma 9] [--koyu 0.90] [--bas 0 --sure 0]
Model: ~/.cache/rvm/rvm_mobilenetv3_fp32.onnx (yoksa GitHub sürümünden iner). RVM lisansı GPL-3.0 (araç olarak kullanılır)."""
import argparse, os, subprocess, json, urllib.request, numpy as np, cv2, onnxruntime as ort

ap = argparse.ArgumentParser()
ap.add_argument("girdi"); ap.add_argument("cikti")
ap.add_argument("--genislik", type=int, default=2560)
ap.add_argument("--sigma", type=float, default=3.5, help="arka plan bulanıklığı (çıktı çözünürlüğünde, piksel)")
ap.add_argument("--koyu", type=float, default=0.97, help="arka plan parlaklık çarpanı")
ap.add_argument("--bas", type=float, default=0); ap.add_argument("--sure", type=float, default=0)
ap.add_argument("--maske", default="", help="isteğe bağlı: alfa maskesini ayrıca gri video olarak yaz")
a = ap.parse_args()

MODEL = os.path.expanduser("~/.cache/rvm/rvm_mobilenetv3_fp32.onnx")
if not os.path.exists(MODEL):
    os.makedirs(os.path.dirname(MODEL), exist_ok=True)
    urllib.request.urlretrieve("https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx", MODEL)

pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
                                "-of", "json", a.girdi], capture_output=True, text=True).stdout)["streams"][0]
W = a.genislik; H = round(pr["height"] * W / pr["width"] / 2) * 2
fps = pr["r_frame_rate"]
zaman = (["-ss", str(a.bas)] if a.bas else []) + (["-t", str(a.sure)] if a.sure else [])
oku = subprocess.Popen(["ffmpeg", "-v", "error"] + zaman + ["-i", a.girdi, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"],
                       stdout=subprocess.PIPE)
yaz = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", fps, "-i", "-",
                        "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-g", "15", a.cikti], stdin=subprocess.PIPE)
myaz = None
if a.maske:
    myaz = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W//2}x{H//2}", "-r", fps, "-i", "-",
                             "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", a.maske], stdin=subprocess.PIPE)

so = ort.SessionOptions(); so.intra_op_num_threads = os.cpu_count()
ses = ort.InferenceSession(MODEL, so, providers=["CPUExecutionProvider"])
MW, MH = 1280, round(H * 1280 / W)               # maske çözünürlüğü
rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
oran = np.array([0.4], np.float32)
KW, KH = W // 2, H // 2                           # bulanıklık yarım çözünürlükte (düşük frekans, hız)
sig = a.sigma / 2
n = 0
while True:
    b = oku.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    kare = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    kucuk = cv2.resize(kare, (MW, MH), interpolation=cv2.INTER_AREA)
    src = (kucuk[:, :, ::-1].astype(np.float32) / 255).transpose(2, 0, 1)[None]
    fgr, pha, *rec = ses.run(None, {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": oran})
    alfa_k = pha[0, 0]
    # arka plan bulanıklığı: kişi bölgesi hesaba katılmaz (hale yok)
    ak = cv2.resize(alfa_k, (KW, KH), interpolation=cv2.INTER_LINEAR)
    ak_gen = cv2.dilate(ak, np.ones((5, 5), np.uint8))           # kenar saçağını da dışarıda tut
    bgw = 1 - ak_gen
    kk = cv2.resize(kare, (KW, KH), interpolation=cv2.INTER_AREA).astype(np.float32)
    pay = cv2.GaussianBlur(kk * bgw[..., None], (0, 0), sig)
    payda = cv2.GaussianBlur(bgw, (0, 0), sig)[..., None]
    bul = pay / np.maximum(payda, 1e-3)
    bul = cv2.resize(bul, (W, H), interpolation=cv2.INTER_LINEAR) * a.koyu
    alfa = cv2.resize(alfa_k, (W, H), interpolation=cv2.INTER_LINEAR)[..., None]
    cikis = kare.astype(np.float32) * alfa + bul * (1 - alfa)
    yaz.stdin.write(np.clip(cikis, 0, 255).astype(np.uint8).tobytes())
    if myaz: myaz.stdin.write((cv2.resize(alfa_k, (W // 2, H // 2)) * 255).astype(np.uint8).tobytes())
    n += 1
    if n % 300 == 0: print(f"{n} kare", flush=True)
yaz.stdin.close(); yaz.wait()
if myaz: myaz.stdin.close(); myaz.wait()
print("bitti:", a.cikti, n, "kare")
