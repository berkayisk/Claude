# YuNet (OpenCV Zoo, MIT) ile yüz kutusu + göz noktaları. Dekupe RGBA'yı beyaz zemine basıp arar.
import cv2, numpy as np, sys, glob
from PIL import Image
M = glob.glob('/root/.cache/huggingface/hub/models--opencv--face_detection_yunet/snapshots/*/face_detection_yunet_2023mar.onnx')[0]
def yuz(path):
    a = np.array(Image.open(path).convert('RGBA'))
    al = a[..., 3:4] / 255.0
    comp = (a[..., :3] * al + 255 * (1 - al)).astype(np.uint8)
    bgr = cv2.cvtColor(comp, cv2.COLOR_RGB2BGR)
    h, w = bgr.shape[:2]; s = 1024 / max(h, w)
    small = cv2.resize(bgr, (int(w * s), int(h * s)))
    d = cv2.FaceDetectorYN_create(M, '', (small.shape[1], small.shape[0]), 0.6)
    _, f = d.detect(small)
    ys = np.where(a[..., 3].max(1) > 128)[0]
    top = int(ys.min()) if len(ys) else 0
    if f is None: return None, top, (w, h)
    f = max(f, key=lambda r: r[2] * r[3]) / s
    x, y, fw, fh = f[:4]; re, le = f[4:6], f[6:8]
    return dict(x=x, y=y, w=fw, h=fh, gozx=(re[0] + le[0]) / 2, gozy=(re[1] + le[1]) / 2, gozmesafe=float(np.hypot(*(le - re))), skor=float(f[14])), top, (w, h)
if __name__ == '__main__':
    for p in sys.argv[1:]: print(p, yuz(p))
