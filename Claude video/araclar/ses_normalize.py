"""Videonun sesini iki geçişli loudnorm ile hedef LUFS'e getirir (tek geçiş bazen 1–3 dB sapıyor). Görüntü kopyalanır.
Kullanım: python3 araclar/ses_normalize.py girdi.mp4 cikti.mp4 [-14]"""
import sys, json, re, subprocess
gir, cik = sys.argv[1], sys.argv[2]; hedef = float(sys.argv[3]) if len(sys.argv) > 3 else -14.0
temel = f"loudnorm=I={hedef}:TP=-1.5:LRA=11"
o = subprocess.run(["ffmpeg", "-hide_banner", "-i", gir, "-af", temel + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
d = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", o, re.S).group())
f = (f"{temel}:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}"
     f":measured_thresh={d['input_thresh']}:offset={d['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", gir, "-c:v", "copy", "-af", f, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", cik], check=True)
o = subprocess.run(["ffmpeg", "-i", cik, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
print("sonuç:", re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1], "LUFS")
