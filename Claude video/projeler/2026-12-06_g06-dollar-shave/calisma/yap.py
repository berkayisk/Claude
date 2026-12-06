"""99,99 videosu: VO süreleri -> src/plan.json, dudak senkronu -> src/vizem.json, ses miksi -> girdiler/ses.wav
Kullanım (proje kökünden): python3 calisma/yap.py [plan|dudak|miks|hepsi]"""
import sys, os, json, subprocess, numpy as np, soundfile as sf

SR = 48000
BOSLUK = {"n2": 0.15, "n3": 0.1, "n4": 0.12, "n5": 0.15, "n6": 0.15, "n7": 0.2, "n8": 0.25, "n9": 0.2}  # satırdan önceki boşluk
VARSAYILAN = 0.12
VO = "calisma/vo_hizli"   # seslendirme 1,18x (kullanıcı: daha hızlı anlatmalı)

def hizli(HIZ=1.25):   # Doğa sesi (kullanıcı kararı 2026-12-01), 30 sn hedefi için hafif hızlandırma
    os.makedirs(VO, exist_ok=True); D = json.load(open("calisma/vo/sureler.json")); Y = {}
    for k, v in D.items():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"calisma/vo/{k}.wav", "-af", f"atempo={HIZ}", "-ar", "48000", f"{VO}/{k}.wav"], check=True)
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{VO}/{k}.wav"], capture_output=True, text=True).stdout)
        Y[k] = [v[0], round(d, 3)] + v[2:]
    json.dump(Y, open(f"{VO}/sureler.json", "w"), ensure_ascii=False, indent=1)

def plan():
    D = json.load(open(f"{VO}/sureler.json")); S = json.load(open("senaryo/satirlar.json"))
    t, vo = 0.12, []
    for i, s in enumerate(S):
        if i: t += BOSLUK.get(s["k"], VARSAYILAN)
        du = D[s["k"]][1]
        vo.append({"k": s["k"], "metin": s["metin"], "bas": round(t, 3), "son": round(t + du, 3)}); t += du
    P = {"vo": vo, "bitis": round(t + 0.7, 2), "ses": "ses.wav"}
    # takip tıklaması: n12'de "takip" kelimesi
    try:
        sys.path.insert(0, "../../araclar"); from telaffuz import Denetci, oku16
        son = vo[-1]; hz = Denetci().harf_zamanlari(oku16(f"{VO}/{son['k']}.wav"), son["metin"])
        tk = [h[0][1] for w, h in hz if w.startswith("takip") and h]
        P["takipTik"] = round(son["bas"] + (tk[-1] if tk else 2.0), 2)
    except Exception as e:
        print("takip zamanı bulunamadı:", e); P["takipTik"] = round(vo[-1]["bas"] + 2.0, 2)
    json.dump(P, open("src/plan.json", "w"), ensure_ascii=False, indent=1)
    for v in vo: print(f"{v['k']:4s} {v['bas']:6.2f}-{v['son']:6.2f} {v['metin']}")
    print("bitiş", P["bitis"], "takip", P["takipTik"])

def dudak():
    subprocess.run(["python3", "../../araclar/dudak.py", "src/plan.json", VO, "src/vizem.json"], check=True)

def oku(p, mono=True):
    a = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1" if mono else "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(a, np.float32).copy()
    return x if mono else x.reshape(-1, 2)

def db(x): return 10 ** (x / 20)

def miks():
    P = json.load(open("src/plan.json")); V = {v["k"]: v for v in P["vo"]}
    N = int((P["bitis"] + 0.1) * SR); out = np.zeros((N, 2), np.float32)
    def koy(sig, t, g=0.0, pan=0.0):
        i = int(t * SR)
        if i >= N: return
        s = sig[: N - i] * db(g)
        out[i:i + len(s), 0] += s * (1 - max(0, pan)); out[i:i + len(s), 1] += s * (1 + min(0, pan))
    # seslendirme
    vo_bus = np.zeros(N, np.float32)
    for k, v in V.items():
        s = oku(f"{VO}/{k}.wav"); i = int(v["bas"] * SR); s = s[: N - i]; vo_bus[i:i + len(s)] += s
    # müzik: Mixkit "New Bass 02" (Lily J) ritimli bölüm, konuşmada -5 dB kısılır
    m = oku("audio/muzik/mk-721.mp3", mono=False)[int(16.63 * SR):][:N]
    zarf = np.full(N, db(-17.0), np.float32)
    konus = np.zeros(N, bool)
    for v in V.values(): konus[int((v["bas"] - 0.1) * SR):int((v["son"] + 0.15) * SR)] = True
    hedef = np.where(konus, db(-21.0), db(-16.0)).astype(np.float32)
    # yumuşak geçiş (~120 ms)
    k = int(0.12 * SR); ker = np.ones(k, np.float32) / k
    zarf = np.convolve(hedef, ker, mode="same")
    fo = int(1.2 * SR); zarf[-fo:] *= np.linspace(1, 0, fo)
    zarf[: int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR))
    out[: len(m)] += m * zarf[: len(m), None]
    # efektler
    fx = {n: oku(f"audio/sfx/{n}.wav") for n in ["pop", "whoosh", "click", "coin", "ding", "swoosh_down", "tick"]}
    E = [("swoosh_down", max(0, V["n1"]["bas"] - 0.1), -12), ("pop", V["n1"]["bas"] + 0.5, -12)]
    gecis = {"n2": "whoosh", "n3": "whoosh", "n4": "whoosh", "n6": "whoosh", "n7": "whoosh", "n8": "whoosh", "n9": "whoosh"}
    for k, ses in gecis.items(): E.append((ses, V[k]["bas"] - 0.08, -13))
    E += [("pop", V["n1"]["bas"] + 0.2, -9), ("coin", V["n1"]["bas"] + 2.4, -12), ("ding", V["n1"]["bas"] + 2.6, -15),
          ("pop", V["n2"]["bas"] + 0.1, -10), ("pop", V["n2"]["bas"] + 1.5, -10), ("ding", V["n2"]["bas"] + 2.8, -15),
          ("pop", V["n3"]["bas"] + 0.1, -10), ("tick", V["n3"]["bas"] + 1.2, -10), ("pop", V["n3"]["bas"] + 2.0, -10),
          ("pop", V["n4"]["bas"] + 0.2, -10), ("swoosh_down", V["n4"]["bas"] + 2.2, -12), ("pop", V["n4"]["bas"] + 2.6, -9),
          ("pop", V["n5"]["bas"] + 0.1, -8)] + [("tick", V["n5"]["bas"] + 1.4 + i * 0.1, -11) for i in range(12)] + [
          ("ding", V["n5"]["bas"] + 2.8, -13),
          ("pop", V["n6"]["bas"] + 0.2, -10), ("coin", V["n6"]["bas"] + 2.6, -11),
          ("whoosh", V["n7"]["bas"] + 0.8, -14), ("whoosh", V["n7"]["bas"] + 2.3, -14), ("ding", V["n7"]["bas"] + 2.5, -16),
          ("pop", V["n8"]["bas"] + 0.2, -10), ("pop", V["n8"]["bas"] + 1.0, -12),
          ("click", P["takipTik"], -6), ("ding", P["takipTik"] + 0.1, -17)]
    for n, t, g in E: koy(fx[n], max(0, t), g)
    out[:, 0] += vo_bus * db(2.0); out[:, 1] += vo_bus * db(2.0)
    sf.write("calisma/ham_miks.wav", out, SR)
    # tepe koruması: loudnorm (linear) tepeyi tutturamazsa -1 dBTP aşılır → önce yumuşak sınırlayıcı
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "calisma/ham_miks.wav", "-af", "alimiter=limit=0.4:attack=5:release=60:level=disabled", "calisma/ham_miks_l.wav"], check=True)
    subprocess.run(["python3", "../../araclar/loudnorm2.py", "calisma/ham_miks_l.wav", "calisma/ses_norm.m4a"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "calisma/ses_norm.m4a", "-ar", str(SR), "girdiler/ses.wav"], check=True)
    os.remove("calisma/ses_norm.m4a"); print("ses -> girdiler/ses.wav")

if __name__ == "__main__":
    k = sys.argv[1] if len(sys.argv) > 1 else "hepsi"
    if k in ("hizli", "hepsi"): hizli()
    if k in ("plan", "hepsi"): plan()
    if k in ("dudak", "hepsi"): dudak()
    if k in ("miks", "hepsi"): miks()
