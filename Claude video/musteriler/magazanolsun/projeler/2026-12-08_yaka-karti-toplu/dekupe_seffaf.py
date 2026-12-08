# Arka planı zaten kesilmiş (saydam) gelen fotoğraflar: gri zemine basıp modeli çalıştır,
# sonucu orijinal alfanın 3 px aşındırılmış hali ile kesiştir (beyaz pürüzlü kenar gider), hafif yumuşat.
import sys, json, numpy as np, onnxruntime as ort
from PIL import Image, ImageOps, ImageFilter
from huggingface_hub import hf_hub_download
sess = ort.InferenceSession(hf_hub_download("onnx-community/BiRefNet_lite-ONNX", "onnx/model.onnx"), providers=["CPUExecutionProvider"])
SEC = sys.argv[1:]
for k in json.load(open('kisisel/kisiler.json')):
    if SEC and str(k['no']) not in SEC: continue
    src = ImageOps.exif_transpose(Image.open(k['foto']))
    if src.mode not in ('RGBA', 'LA', 'P'): continue
    src = src.convert('RGBA'); oa = src.getchannel('A')
    if (np.array(oa) < 128).mean() < 0.05: continue
    gri = Image.new('RGB', src.size, (128, 128, 128)); gri.paste(src, mask=oa)
    inp = np.asarray(gri.resize((1024, 1024), Image.BILINEAR), dtype=np.float32) / 255.0
    inp = ((inp - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)[None].astype(np.float32)
    out = sess.run(None, {sess.get_inputs()[0].name: inp})[-1][0, 0]
    if out.min() < 0 or out.max() > 1: out = 1 / (1 + np.exp(-out))
    m = np.array(Image.fromarray((out * 255).clip(0, 255).astype(np.uint8)).resize(src.size, Image.BILINEAR))
    er = np.array(oa.point(lambda v: 255 if v > 200 else 0).filter(ImageFilter.MinFilter(7)))
    a = Image.fromarray(np.minimum(m, er)).filter(ImageFilter.GaussianBlur(1.2))
    rgb = src.convert('RGB'); rgb.putalpha(a); rgb.save(f"kisisel/dekupe/{k['slug']}.png"); print(k['no'])
