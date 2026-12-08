# Tüm fotoğrafları BiRefNet-lite ile dekupe eder (kisisel/dekupe/NN.png), modeli tek sefer yükler.
import json, os, sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageOps
from huggingface_hub import hf_hub_download
K = json.load(open('kisisel/kisiler.json'))
sess = ort.InferenceSession(hf_hub_download("onnx-community/BiRefNet_lite-ONNX", "onnx/model.onnx"), providers=["CPUExecutionProvider"])
for k in K:
    dst = f"kisisel/dekupe/{k['slug']}.png"
    if os.path.exists(dst) and str(k["no"]) not in sys.argv[1:]: continue
    img = ImageOps.exif_transpose(Image.open(k['foto'])).convert("RGB")
    inp = np.asarray(img.resize((1024, 1024), Image.BILINEAR), dtype=np.float32) / 255.0
    inp = ((inp - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)[None].astype(np.float32)
    out = sess.run(None, {sess.get_inputs()[0].name: inp})[-1][0, 0]
    if out.min() < 0 or out.max() > 1: out = 1 / (1 + np.exp(-out))
    mask = Image.fromarray((out * 255).clip(0, 255).astype(np.uint8)).resize(img.size, Image.BILINEAR)
    rgba = img.copy(); rgba.putalpha(mask); rgba.save(dst); print(k['no'], img.size, flush=True)
