#!/usr/bin/env python3
"""Telifsiz, dinamik yılbaşı müziği: Jingle Bells nakaratı (1857, kamu malı) — çan (glockenspiel) melodisi,
bas, kızak zilleri ve hafif davul. Kodla üretilir.
Kullanım: python3 araclar/yilbasi_muzik.py cikti.wav [sure_sn=30] [bpm=150]"""
import sys, wave, numpy as np

out = sys.argv[1]
SURE = float(sys.argv[2]) if len(sys.argv) > 2 else 30
BPM = float(sys.argv[3]) if len(sys.argv) > 3 else 150
SR = 44100
beat = 60 / BPM
n = int(SURE * SR)
L = np.zeros(n); R = np.zeros(n)
rng = np.random.default_rng(7)

def f(m): return 440 * 2 ** ((m - 69) / 12)

# nakarat: (midi, vuruş)
E, Fn, G, C, D, Gh = 76, 77, 79, 72, 74, 79
MEL = [(E,1),(E,1),(E,2), (E,1),(E,1),(E,2), (E,1),(G,1),(C,1.5),(D,.5), (E,4),
       (Fn,1),(Fn,1),(Fn,1.5),(Fn,.5), (Fn,1),(E,1),(E,1),(E,.5),(E,.5), (E,1),(D,1),(D,1),(E,1), (D,2),(G,2),
       (E,1),(E,1),(E,2), (E,1),(E,1),(E,2), (E,1),(G,1),(C,1.5),(D,.5), (E,4),
       (Fn,1),(Fn,1),(Fn,1.5),(Fn,.5), (Fn,1),(E,1),(E,1),(E,.5),(E,.5), (G,1),(G,1),(Fn,1),(D,1), (C,4)]
# ölçü başına akor kökü (16 ölçü)
AKOR = [48, 48, 48, 48, 53, 48, 50, 43, 48, 48, 48, 48, 53, 48, 43, 48]
DONGU = 16 * 4 * beat

def ekle(buf, t0, sig, gain=1.0):
    i = int(t0 * SR)
    if i >= n: return
    j = min(n, i + len(sig))
    buf[i:j] += sig[: j - i] * gain

def glock(m, dur):
    t = np.arange(int((dur + 0.6) * SR)) / SR
    fr = f(m)
    s = (np.sin(2*np.pi*fr*t) + 0.45*np.sin(2*np.pi*fr*2.76*t)*np.exp(-t*9) + 0.25*np.sin(2*np.pi*fr*5.4*t)*np.exp(-t*14))
    return s * np.exp(-t * 3.2) * np.minimum(1, t * 400)

def bas(m, dur):
    t = np.arange(int(dur * SR)) / SR
    ph = (f(m) * t) % 1
    tri = 4 * np.abs(ph - 0.5) - 1
    return tri * np.exp(-t * 2.5) * np.minimum(1, t * 200)

def zil():
    t = np.arange(int(0.12 * SR)) / SR
    x = rng.standard_normal(len(t))
    x = np.diff(np.concatenate([[0], x]))          # yüksek geçiren
    return x * np.exp(-t * 45) * 0.5

def kick():
    t = np.arange(int(0.25 * SR)) / SR
    return np.sin(2*np.pi*(55 + 90*np.exp(-t*30))*t) * np.exp(-t * 14)

d0 = 0.0
while d0 < SURE:
    t = d0
    for m, b in MEL:
        g = glock(m, b * beat)
        ekle(L, t, g, 0.32); ekle(R, t + 0.012, g, 0.28)
        t += b * beat
    for k, kok in enumerate(AKOR):
        tb = d0 + k * 4 * beat
        for v in (0, 2):
            s = bas(kok, 2 * beat); ekle(L, tb + v * beat, s, 0.35); ekle(R, tb + v * beat, s, 0.35)
        for v in range(4):
            ekle(L, tb + v * beat, kick(), 0.45); ekle(R, tb + v * beat, kick(), 0.45)
    for k in range(int(DONGU / (beat / 2))):        # sekizlik kızak zilleri, vuruş arası güçlü
        tz = d0 + k * beat / 2
        g = 0.55 if k % 2 else 0.3
        z = zil(); ekle(L, tz, z, g); ekle(R, tz + 0.006, z, g * 0.9)
    d0 += DONGU

mx = max(np.abs(L).max(), np.abs(R).max()) + 1e-9
L, R = L / mx * 0.85, R / mx * 0.85
fade = int(0.8 * SR)
L[-fade:] *= np.linspace(1, 0, fade); R[-fade:] *= np.linspace(1, 0, fade)
data = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
print("ok", out, round(SURE, 1), "sn")
