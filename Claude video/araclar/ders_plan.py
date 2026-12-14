#!/usr/bin/env python3
"""Eğitim dersi kurgu planı (Etkileşim Sihirbazı Merdiven eğitimleri — referans: projeler/2026-12-03_es-ib-0-1).
Girdi: proje klasöründe
  calisma/stt.json        ElevenLabs Scribe kelime zamanları (words: text/start/end/type)
  calisma/ses_temiz.wav   temizlenmiş konuşma (44.1 kHz)
  calisma/ders_ayar.json  dersin ayarları (kartlar, kamera, hariç bölgeler) — örnek: İB-0.1
Çıktı:
  girdiler/ses_kurgu.wav  kesilmiş konuşma (tek dosya, kesmelerde 6 ms yumuşatma)
  src/ders.json           Remotion verisi (bilesenler/Ders.tsx)
Kesme kuralı (doğal): konuşma bölgeleri arası boşluk > BOSLUK_MAX ise BOSLUK_HEDEF'e indirilir (iki yana eşit pay);
kısa duraklar olduğu gibi kalır. Kelimesiz uzun bölgeler (nefes, ıı) boşluk sayılır.
Kullanım: python3 araclar/ders_plan.py projeler/<proje>"""
import sys, json, re, wave, numpy as np

P = sys.argv[1].rstrip("/")
AYAR = json.load(open(f"{P}/calisma/ders_ayar.json"))
FPS = 30
BOSLUK_MAX = AYAR.get("bosluk_max", 0.34)     # bundan uzun sessizlik kısaltılır
BOSLUK_HEDEF = AYAR.get("bosluk_hedef", 0.24)  # kısaltılmış sessizlik (doğal nefes payı)

# ---------- ses ----------
# "ses": "calisma/ham.wav" -> işlenmemiş ses; "kesme": false -> kesmesiz
w = wave.open(f"{P}/" + AYAR.get("ses", "calisma/ses_temiz.wav")); SR = w.getframerate(); KN = w.getnchannels()
SES = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, KN) / 32768
MONO = SES.mean(1)
def rms_db(a, b):
    x = MONO[int(a * SR):int(b * SR)]
    return 20 * np.log10(float(np.sqrt((x ** 2).mean())) + 1e-9) if len(x) else -99
ADIM = 0.01
cer = np.array([rms_db(i * ADIM, i * ADIM + 0.02) for i in range(int(len(MONO) / SR / ADIM))])
ESIK = max(-42.0, float(np.percentile(cer, 10)) + 8)

# ---------- kelimeler ----------
STT = json.load(open(f"{P}/calisma/stt.json"))
KEL = [{"w": x["text"], "s": x["start"], "e": x["end"]} for x in STT["words"] if x["type"] == "word"]
def norm(s):
    s = s.replace("İ", "i").replace("I", "ı").lower()
    return re.sub(r"[^\wçğıöşü]", "", s)
NK = [norm(k["w"]) for k in KEL]

HARIC = AYAR.get("haric", [])  # kaynak saniye aralıkları (yarım kalan denemeler vb.)
def harici(t): return any(a <= t < b for a, b in HARIC)

# konuşma bölgeleri (eşik üstü, kelimeye değen)
kon = cer > ESIK
bolg = []; i = 0
while i < len(kon):
    if kon[i]:
        j = i
        while j < len(kon) and kon[j]: j += 1
        bolg.append([i * ADIM, j * ADIM + 0.02]); i = j
    else: i += 1
def kelimeli(a, b): return any(k["s"] < b and k["e"] > a for k in KEL)
bolg = [b for b in bolg if kelimeli(*b) and not harici((b[0] + b[1]) / 2)]
# kelimelerin tamamı kapsansın (sessiz ünsüz başları kaybolmasın)
for k in KEL:
    if harici(k["s"]): continue
    if not any(a - 0.02 <= k["s"] and k["e"] <= b + 0.02 for a, b in bolg):
        bolg.append([k["s"], k["e"]])
bolg.sort()
birles = []
for a, b in bolg:
    if birles and a - birles[-1][1] <= BOSLUK_MAX: birles[-1][1] = max(birles[-1][1], b)
    else: birles.append([a, b])
# her bölgeye boşluk payı: iki yana BOSLUK_HEDEF/2 (ilk ve son bölgede dış pay 0.12)
pay = BOSLUK_HEDEF / 2
SURE = len(MONO) / SR
araliklar = []
for n, (a, b) in enumerate(birles):
    a2 = max(0, a - (0.12 if n == 0 else pay)); b2 = min(SURE, b + (0.25 if n == len(birles) - 1 else pay))
    if araliklar and a2 <= araliklar[-1][1]: araliklar[-1][1] = b2
    else: araliklar.append([a2, b2])

# çok kısa kesim (< MIN_KESIM) kazanç sağlamaz, sadece görüntü sıçratır: birleştir
MIN_KESIM = AYAR.get("min_kesim", 0.18)
tmp = []
for a, b in araliklar:
    if tmp and a - tmp[-1][1] < MIN_KESIM: tmp[-1][1] = b
    else: tmp.append([a, b])
araliklar = tmp
if AYAR.get("kesme", True) is False: araliklar = [[0, SURE]]  # kesmesiz kurgu: tüm çekim tek parça

# kare hizası: baş floor, son ceil
parcalar = []; tl = 0
for a, b in araliklar:
    fa = int(np.floor(a * FPS)); fb = int(np.ceil(b * FPS))
    parcalar.append({"bas": fa, "kare": fb - fa, "tl": tl}); tl += fb - fa
TOPLAM = tl

def kaynak2tl(t):
    for p in parcalar:
        a = p["bas"] / FPS; b = a + p["kare"] / FPS
        if t < a: return p["tl"] / FPS
        if t <= b: return p["tl"] / FPS + (t - a)
    return TOPLAM / FPS

# ---------- kurgu sesi ----------
FADE = int(0.006 * SR)
out = []
for p in parcalar:
    x = SES[int(p["bas"] / FPS * SR): int((p["bas"] + p["kare"]) / FPS * SR)].copy()
    n = int(round(p["kare"] / FPS * SR))
    if len(x) < n: x = np.vstack([x, np.zeros((n - len(x), KN), np.float32)])
    x = x[:n]
    r = np.linspace(0, 1, FADE)[:, None]
    if len(parcalar) > 1: x[:FADE] *= r; x[-FADE:] *= r[::-1]
    out.append(x)
ses = np.vstack(out)
wo = wave.open(f"{P}/girdiler/ses_kurgu.wav", "wb"); wo.setnchannels(KN); wo.setsampwidth(2); wo.setframerate(SR)
wo.writeframes((np.clip(ses, -1, 1) * 32767).astype(np.int16).tobytes()); wo.close()

# ---------- ifade bulma ----------
imlec = 0
def bul(ifade, bitis=False, bastan=False):
    """ifadenin kaynak zamanı (baş ya da son). Sırayla aranır (aynı ifade tekrar ederse sonrakini bulur)."""
    global imlec
    hedef = [norm(x) for x in ifade.split()]
    for i in range(0 if bastan else imlec, len(NK) - len(hedef) + 1):
        if all(NK[i + j].startswith(h) for j, h in enumerate(hedef)):
            if not bastan: imlec = i
            return KEL[i + len(hedef) - 1]["e"] if bitis else KEL[i]["s"]
    raise SystemExit(f"ifade bulunamadı: {ifade!r}")

# ---------- altyazı (öbekler) ----------
DUZ = AYAR.get("duzelt", {})
kel_tl = []
DOLGU = re.compile(r"^(e{2,}|ı{2,}|ee+m|hı+)$")  # "eee", "ıı": altyazıya yazılmaz (ses aynen kalır)
buyut = True
for k in KEL:
    if harici(k["s"]): continue
    if DOLGU.match(norm(k["w"])): continue
    m = DUZ.get(k["w"], k["w"])
    if buyut and m[:1].islower(): m = (m[0].replace("i", "İ").upper() if m[0] == "i" else m[0].upper()) + m[1:]
    buyut = bool(re.search(r"[.?!]$", m))
    kel_tl.append({"w": m, "s": round(kaynak2tl(k["s"]), 3), "e": round(kaynak2tl(k["e"]), 3)})
MAKS = AYAR.get("altyazi_karakter", 42)
# önce cümlelere (ve uzun duraklara) ayır, sonra her cümleyi dengeli parçalara böl (virgül tercihli)
cumleler, cur = [], []
for k in kel_tl:
    if cur and k["s"] - cur[-1]["e"] > 0.6: cumleler.append(cur); cur = []
    cur.append(k)
    if re.search(r"[.?!]$", k["w"]): cumleler.append(cur); cur = []
if cur: cumleler.append(cur)
def uz(ws): return len(" ".join(x["w"] for x in ws))
def bol(ws):
    if uz(ws) <= MAKS or len(ws) < 3: return [ws]
    n = -(-uz(ws) // MAKS); hedef = uz(ws) / n
    en_iyi, puan = None, 1e9
    for i in range(1, len(ws)):
        sol = uz(ws[:i])
        p = abs(sol - hedef) - (14 if re.search(r"[,;:]$", ws[i - 1]["w"]) else 0) + (10 if len(ws[i - 1]["w"]) <= 3 else 0)
        if len(ws[i - 1]["w"].strip(",.")) <= 3 and i < len(ws) and ws[i - 1]["w"].lower() in ("ve", "bir", "bu", "ile", "da", "de", "hoş"): p += 20
        if p < puan: en_iyi, puan = i, p
    return bol(ws[:en_iyi]) + bol(ws[en_iyi:])
obek = [p for c in cumleler for p in bol(c)]
altyazi = []
for o in obek:
    metin = " ".join(x["w"] for x in o)
    metin = re.sub(r"[.,;:]$", "", metin)
    altyazi.append({"m": metin, "s": o[0]["s"], "e": o[-1]["e"]})
for i in range(len(altyazi) - 1):  # kısa boşlukta bir sonrakine kadar uzat (titreme olmasın)
    if altyazi[i + 1]["s"] - altyazi[i]["e"] < 0.35: altyazi[i]["e"] = altyazi[i + 1]["s"]

# ---------- olaylar ----------
olaylar = []
for o in AYAR["olaylar"]:
    o = dict(o)
    s = kaynak2tl(bul(o.pop("ifade"))) - o.pop("once", 0.15)
    for alt in o.get("ogeler", []):   # öğeler bitişten önce aranır (sıra korunur)
        if "ifade" in alt: alt["s"] = round(kaynak2tl(bul(alt.pop("ifade"))) - 0.1, 3)
    if "bitis" in o: son = kaynak2tl(bul(o.pop("bitis"), bitis=True)) + o.pop("sonra", 0.6)
    else: son = s + o.pop("sure", 4.0)
    o["s"] = round(max(0, s), 3); o["son"] = round(min(TOPLAM / FPS, son), 3)
    olaylar.append(o)
# çakışma: bir olay bitmeden sonraki başlamasın (aralarında en az 0.35 sn)
olaylar.sort(key=lambda o: o["s"])
for a, b in zip(olaylar, olaylar[1:]):
    if b["s"] < a["son"] + 0.35: a["son"] = round(max(a["s"] + 1.0, b["s"] - 0.35), 3)

# ---------- B-roll (kaynak saniye; kart çakışma kuralına girmez, kartlar üstte kalır) ----------
for b in AYAR.get("broll", []):
    b = dict(b); b["tip"] = "broll"
    b["s"] = round(kaynak2tl(b["s"]), 3); b["son"] = round(kaynak2tl(b["son"]), 3)
    olaylar.append(b)
olaylar.sort(key=lambda o: o["s"])

# ---------- kamera ----------
# temel planlar ifadelere bağlı; yan kart olan olaylarda kamera kartın karşı tarafına kayar
temel = [{"t": 0.0, "mod": AYAR.get("ilk_plan", "genis")}]
imlec = 0
for k in AYAR.get("kamera", []):
    temel.append({"t": round(kaynak2tl(bul(k["ifade"])) - 0.05, 3), "mod": k["mod"]})
kamera = []
def temel_mod(t):
    m = temel[0]["mod"]
    for x in temel:
        if x["t"] <= t: m = x["mod"]
    return m
for o in olaylar:
    if o.get("taraf") in ("sag", "sol"):
        kamera.append({"s": round(o["s"] - 0.35, 3), "e": o["son"], "mod": "kisi_sol" if o["taraf"] == "sag" else "kisi_sag"})
# ---------- ekran kaydı (kesmesiz derslerde kaynak sn = ders sn) ----------
EKRAN = AYAR.get("ekran")
if EKRAN:
    EKRAN = json.loads(json.dumps(EKRAN))
    for x in EKRAN["parcalar"]:
        x["a"] = round(kaynak2tl(x["a"]), 3); x["b"] = round(kaynak2tl(x["b"]), 3)
    for o in EKRAN.get("oklar", []):
        o["s"] = round(kaynak2tl(o["s"]), 3); o["son"] = round(kaynak2tl(o["son"]), 3)
    # yan modda kamera kişiyi sola alır (telefon sağda)
    p = sorted(EKRAN["parcalar"], key=lambda x: x["a"]); bloklar = []
    for x in p:
        if bloklar and x["a"] - bloklar[-1][1] < 0.05: bloklar[-1][1] = x["b"]
        else: bloklar.append([x["a"], x["b"]])
    for a_, b_ in bloklar: kamera.append({"s": round(a_ - 0.35, 3), "e": round(b_ + 0.2, 3), "mod": "kisi_sol"})
veri = {
    "kod": AYAR["kod"], "baslik": AYAR["baslik"], "seri": AYAR["seri"], "etiket": AYAR.get("etiket"),
    "video": AYAR.get("video", "derin_1440.mp4"), "yuz": AYAR.get("yuz", [940, 480]),
    "parcalar": parcalar, "altyazi": altyazi, "olaylar": olaylar,
    "temel": temel, "kamera": kamera, "toplamKare": TOPLAM,
    "kanal": AYAR.get("kanal"), "jenerikT": AYAR.get("jenerik_t"), "muzik": AYAR.get("muzik"), "muzikSes": AYAR.get("muzik_ses", 0.05), "ekran": EKRAN,
}
json.dump(veri, open(f"{P}/src/ders.json", "w"), ensure_ascii=False, indent=1)
kesilen = SURE - TOPLAM / FPS
print(f"eşik {ESIK:.1f} dB | {len(parcalar)} parça | {SURE:.1f} sn -> {TOPLAM / FPS:.1f} sn (kesilen {kesilen:.1f} sn) | {len(altyazi)} altyazı | {len(olaylar)} olay")
for o in olaylar: print(f"  {o['tip']:10s} {o['s']:6.2f}-{o['son']:6.2f} {o.get('taraf', '')}")
