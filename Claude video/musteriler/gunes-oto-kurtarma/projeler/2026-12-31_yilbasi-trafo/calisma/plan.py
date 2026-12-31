"""Güneş Oto Kurtarma ilk seri: video planı -> src/<id>.json (GunesReels şablonu).
Sıkı kurgu: kök CLAUDE.md 'Reels / talking-head kuralları' (cümle arası ~0.07 sn, nefesler atılır, video sözle başlar).
Kullanım: python3 calisma/plan.py v3 [v4 v6 ...]"""
import json, sys, wave, numpy as np

FPS = 30
import subprocess, glob as _g
SURE = {p.split("/")[-1][:-4]: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout) for p in _g.glob("girdiler/IMG_*.MOV")}
KEL = json.load(open("calisma/kelimeler.json"))
DUZELT = {"Trafalarımız": "Trafolarımız", "bizdaki": "Bir dahaki", "şefim.": "Şefim.", "arkadaşlarımızla": "arkadaşımız", "savaş": "Savaş", "karşı": "parça", "karşıya": "parça", "toklifimizin": "forkliftimizin", "merdivenlere": "merdivenleri", "ona": "", "Tyson,": "Tyson.", "Mike": "Mike", "Anetme": "", "ölüyor.": "geliyor.", "kaptan,": "kaptan", "minççi,": "vinççi,", "Musa,": "Musa'cım,", "sağa": "sağ", "Arsılah": "Atilla", "Arsıla": "Atilla", "yapıyor": "yapıyoruz", "geçtim": "geçtik.", "trafımızı": "trafomuzu", "başarı": "başarıyla", "ile": "", "Binası": "binasının", "'nın": "", "şantiyesindeydık.": "şantiyesindeydik.", "Ek": "ek", "Hizmet": "hizmet", "Kurtarıcü": "Kurtarıcı...", "Kurtarcı": "Kurtarıcı", "hesabını?": "hesabı?", "ünitleri": "ücretleri", "sığcılık": "tırcılık", "güneşimiz": "Güneş'imiz", "tırf,": "tır,",
          "kokluyuz.": "forklift.", "güvenliliğini": "güvenliğini", "veliahtında": "evveliyatında", "hizmeleri.": "hizmetleri.",
          "hizmit": "hizmet", "çağılmalısınız.": "çağırmalısınız.", "sağlamalısınız": "sağlamalısınız.", "mukavvetini": "mukavemetini", "Zorluk": "Zorlu", "hız": "kış", "baya": "bayağı", "sekman": "segman", "olabiliyoruz.": "olabiliyor.", "havallarda": "havalarda", "aminom": "***", "arzalandığı": "arızalandığı", "tamurumuzun": "tamburumuzun", "Onurumuz": "Onur'umuz", "ediyoruz.": "ediyor.", "sürat": "Sürat", "kargoya": "Kargo'ya", "Berkaycığımla": "Berkay'cığımla", "lobet": "lowbed", "çepçe": "kepçe", "eskavetör": "ekskavatör", "Kurtarıcı": "Kurtarıcı"}
# Whisper'ın yanlış hizaladığı kelimeler (ikinci geçişten): (çekim, yanlış kelime başı) -> doğru (w, s, e)
YAMA = {
    "IMG_Y1": {0.0: None},
    "IMG_M6": {0.34: ("Apo'cum", 0.34, 0.9), 0.98: ("halatları", 0.98, 1.5)},
    "IMG_TRAFO": {29.62: ("görevi", 29.62, 30.02), 29.86: None},
    "IMG_7507": {0.82: ("Kurtarıcı", 0.02, 0.8), 1.5: ("ücretleri", 0.8, 2.0), 16.11: None, 16.33: None, 15.43: ("Kurtarıcı", 15.66, 16.10), 9.24: ("ki.", 9.22, 9.38), "ek": [("ücretleri", 16.10, 16.52)]},
    "IMG_7512": {0.0: ("Tırınız,", 1.08, 1.45)},
    "IMG_7524": {6.08: ("içi", 6.08, 6.24), 6.40: ("şehirler", 6.40, 6.84), 9.73: ("Tabi,", 9.73, 9.91), 39.53: ("içine.", 39.53, 39.83)},
    "IMG_7510": {5.36: ("şimdi?", 5.36, 5.80), 2.82: ("kasa,", 2.80, 3.28), 3.4: ("***", 3.40, 4.40), 3.68: None, 3.96: None, 37.8: ("yokuşu", 37.82, 38.70)},
    "IMG_7497": {31.23: None, 31.99: ("sağlamalısınız.", 31.32, 31.96), 23.6: None, 24.24: ("çağırmalısınız.", 24.30, 25.06), 44.78: ("basıp", 43.52, 43.95), "ek": [("lastiğinizi", 43.95, 46.62)]},
    "IMG_7509": {11.68: ("diferansiyeli", 11.70, 12.18), 12.18: ("dağıtabiliyor.", 12.18, 12.84), 12.54: None},
    "IMG_7511": {2.38: ("Biz", 5.0, 5.58), 10.6: ("4-5", 10.60, 11.52), 11.28: None},
}

S = {}
def ses(n):
    if n not in S:
        w = wave.open(f"calisma/ses_temiz/{n}_16k.wav"); S[n] = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return S[n]
def db(n, t, win=0.02):
    a = ses(n)[max(0, int(t * 16000)): int((t + win) * 16000)]
    return 20 * np.log10(float(np.sqrt((a ** 2).mean())) + 1e-9) if len(a) else -99

MIN_KES, KALAN, KALAN_SON = 0.12, 0.05, 0.10   # kelime sonları yarım kalmasın: sonda 0.10 sn pay
ESIK = {}
def esik(n):
    if n not in ESIK:
        e = [db(n, t, 0.01) for t in np.arange(0, len(ses(n)) / 16000 - 0.01, 0.01)]
        ESIK[n] = max(-38.0, float(np.percentile(e, 10)) + 7)
        print(f"  {n}: konuşma eşiği {ESIK[n]:.1f} dB")
    return ESIK[n]

def kelimeler(n):
    ks = []
    y = YAMA.get(n, {})
    for w in KEL[n]:
        if w["s"] in y:
            if y[w["s"]] is None: continue
            a, s, e = y[w["s"]]; ks.append({"w": a, "s": s, "e": e}); continue
        ks.append({"w": DUZELT.get(w["w"], w["w"]), "s": w["s"], "e": w["e"]})
    for a, s, e in y.get("ek", []): ks.append({"w": a, "s": s, "e": e})
    return sorted(ks, key=lambda w: w["s"])

def alt_araliklar(n, a, b, ks, haric):
    ts = np.arange(a, b, 0.01)
    th = esik(n)
    konusma = np.array([db(n, t, 0.01) > th for t in ts])
    for x, y in haric: konusma[(ts >= x) & (ts < y)] = False
    bolg = []; i = 0
    while i < len(ts):
        if konusma[i]:
            j = i
            while j < len(ts) and konusma[j]: j += 1
            bolg.append([ts[i], ts[j - 1] + 0.01]); i = j
        else: i += 1
    m = []
    for x, y in bolg:
        if m and x - m[-1][1] < MIN_KES: m[-1][1] = y
        else: m.append([x, y])
    def kelimeli(x, y): return any(x - 0.05 <= (w["s"] + w["e"]) / 2 <= y + 0.05 or (w["s"] < y and w["e"] > x and min(y, w["e"]) - max(x, w["s"]) > 0.08) for w in ks)
    m = [(x, y) for x, y in m if kelimeli(x, y)]
    out = []
    for x, y in m:
        x2, y2 = max([a, x - KALAN] + [hy for hx, hy in haric if hy <= x]), min([b, y + KALAN_SON] + [hx for hx, hy in haric if hx >= y])   # pay HARIC bölgesine taşmaz
        if out and x2 - out[-1][1] < 0.2 and not any(hx < x2 and hy > out[-1][1] for hx, hy in haric):   # 0.2 sn altı boşluk kesilmez (saliselik sıçrama olmasın)
            out[-1] = (out[-1][0], y2)
        else: out.append((x2, y2))
    return [(x, y) for x, y in out if y - x >= 0.15]

MIN_SAHNE, MAX_ARA = 1.0, 1.0
def sahne_birlestir(ar, haric):
    """Saliselik sahne olmasın: 1 sn'den kısa parça, arası 0.6 sn'den kısa komşusuyla birleştirilir (aradaki kısa boşluk kalır).
    Arada HARIC (atılan deneme) varsa birleştirilmez."""
    ar = [list(x) for x in ar]
    def engel(x, y): return any(hx < y and hy > x for hx, hy in haric)
    degisti = True
    while degisti:
        degisti = False
        for i, (x, y) in enumerate(ar):
            if y - x >= MIN_SAHNE: continue
            sol = x - ar[i - 1][1] if i > 0 and not engel(ar[i - 1][1], x) else 9
            sag = ar[i + 1][0] - y if i + 1 < len(ar) and not engel(y, ar[i + 1][0]) else 9
            if min(sol, sag) > MAX_ARA: continue
            if sol <= sag: ar[i - 1][1] = y; ar.pop(i)
            else: ar[i + 1][0] = x; ar.pop(i)
            degisti = True; break
    return [tuple(x) for x in ar]

def kurgu(cekimler, haric):
    """cekimler: [(çekim, baş, son)] -> parcalar, altyazi, eşleme (çekim, kaynak sn) -> zaman çizelgesi sn"""
    parcalar, altyazi, harita, tl, zs = [], [], [], 0.0, 0
    for c in cekimler:
        n, a, b = c[:3]; opt = c[3] if len(c) > 3 else {}
        if opt.get("tam"):   # kesmeden tek parça (gürültülü çekim): altyazı kelimelerden otomatik
            opt = dict(opt, dogal=True, ses=opt.get("ses", f"{n}_ses.wav"), seviye=opt.get("seviye", 1.0),
                       kelimeler=[(w["w"], w["s"], w["e"]) for w in kelimeler(n) if a <= (w["s"] + w["e"]) / 2 < b and w["w"]])
        if opt.get("dogal"):   # sözsüz çekim: kesmeden, kendi doğal sesiyle (B-roll sahnesi)
            fa, fb = int(round(a * FPS)), int(round(b * FPS))
            parcalar.append({"src": f"{n}_dikey.mp4", "ses": opt.get("ses", f"{n}_dogal.wav"), "bas": fa / FPS, "kare": fb - fa, "zoom": False, "sesSeviye": opt.get("seviye", 0.6)})
            if opt.get("zoomAnim"): parcalar[-1]["zoomAnim"] = opt["zoomAnim"]
            for (kw, ks_, ke_) in opt.get("kelimeler", []):   # kesilmeyen sahnenin altyazısı
                altyazi.append({"w": kw, "s": round(ks_ - fa / FPS + tl, 3), "e": round(ke_ - fa / FPS + tl, 3), "n": n, "ks": ks_})
            harita.append((n, fa / FPS, fb / FPS, tl)); tl += (fb - fa) / FPS; zs += 1
            continue
        ks = [w for w in kelimeler(n) if a <= (w["s"] + w["e"]) / 2 < b and not any(x <= (w["s"] + w["e"]) / 2 < y for x, y in haric.get(n, []))]
        ar = sahne_birlestir(alt_araliklar(n, a, b, ks, haric.get(n, [])), haric.get(n, []))
        hedef = []
        for w in ks:
            o = [min(y, w["e"]) - max(x, w["s"]) for (x, y) in ar]
            hedef.append(int(np.argmax(o)) if o and max(o) > 0 else -1)
        for j, (x, y) in enumerate(ar):
            fa, fb = int(np.floor(x * FPS)), int(np.ceil(y * FPS))
            if fb - fa < 6: continue
            bas, son = fa / FPS, fb / FPS
            for w, h in zip(ks, hedef):
                if h == j and w["w"]:
                    s2 = min(max(bas, w["s"]), son - 0.1) - bas + tl; e2 = min(son, w["e"]) - bas + tl
                    altyazi.append({"w": w["w"], "s": round(s2, 3), "e": round(max(e2, s2 + 0.1), 3), "n": n, "ks": w["s"]})
            parcalar.append({"src": f"{n}_dikey.mp4", "ses": opt.get("ses", f"{n}_ses.wav"), "bas": bas, "kare": fb - fa, "zoom": (1.13 if (fb - fa) < 30 else (1.07 if zs % 2 else 1.0))})   # birleştirilemeyen kısa parça: vurgu yakınlaştırması
            harita.append((n, bas, son, tl))
            tl += (fb - fa) / FPS
        zs += 1   # açı (zoom) değişimi sadece çekim/konu değişince
    return parcalar, altyazi, harita, tl

def kucuk(x): return x.replace("İ", "i").replace("I", "ı").lower()

def yap(vid):
    V = VIDEOLAR[vid]
    parcalar, altyazi, harita, tl = kurgu(V["cekimler"], V.get("haric", {}))
    def kz(parca, sonra=0.0, n=None):
        for w in altyazi:
            if kucuk(parca) in kucuk(w["w"]) and w["s"] >= sonra and (n is None or w["n"] == n): return w["s"]
        raise SystemExit(f"bulunamadı: {parca}")
    def ke(parca, sonra=0.0):
        for w in altyazi:
            if kucuk(parca) in kucuk(w["w"]) and w["s"] >= sonra: return w["e"]
        raise SystemExit(f"bulunamadı: {parca}")
    if V.get("son_kuyruk"):   # son kelime kesik duyulmasın: son parçayı kaynakta uzat
        ek = int(round(V["son_kuyruk"] * FPS)); parcalar[-1]["kare"] += ek; tl += ek / FPS
    tl_video = tl
    if V.get("ek_siyah"): tl += V["ek_siyah"]   # kararmadan sonra siyah ekranda kapanış
    olaylar, broll = V["olaylar"](kz, ke, tl), V["broll"](kz, ke, tl)
    for b_ in broll:
        if b_["son"] - b_["s"] < 1.2: print(f"  UYARI kısa/ters B-roll atıldı: {b_}")
    for b_ in broll:
        uz = SURE[b_["dosya"].replace("_dikey.mp4", "")] - b_["bas"] - 0.1
        if b_["son"] - b_["s"] > uz: print(f"  B-roll kısaltıldı (kaynak bitiyor): {b_['dosya']} {b_['son'] - b_['s']:.2f} -> {uz:.2f}"); b_["son"] = b_["s"] + uz
    # B-roll sınırları kesme noktalarına yapışır (aradan 1-2 kare yüz sızmasın); art arda B-roll'lar birbirine değer
    kesmeler = [0.0]
    for p_ in parcalar: kesmeler.append(kesmeler[-1] + p_["kare"] / FPS)
    def yapis(t):
        k = min(kesmeler, key=lambda c: abs(c - t))
        return k if abs(k - t) <= 0.35 else t
    broll.sort(key=lambda b_: b_["s"])
    for i_, b_ in enumerate(broll):
        b_["s"], b_["son"] = yapis(b_["s"]), yapis(b_["son"])
        if i_ and abs(b_["s"] - broll[i_ - 1]["son"]) <= 0.35: b_["s"] = broll[i_ - 1]["son"]
        b_["s"], b_["son"] = round(b_["s"] * FPS) / FPS, round(b_["son"] * FPS) / FPS
    broll = [b_ for b_ in broll if b_["son"] - b_["s"] >= 1.2]
    for a in altyazi: a.pop("n"); a.pop("ks")
    veri = {"parcalar": parcalar, "broll": broll, "altyazi": altyazi, "olaylar": olaylar, "vurgu": V["vurgu"],
            "toplamKare": int(round(tl * FPS)), "karart": V["karart"](tl_video) if V.get("karart") else None, "kartY": 1000, "altyaziY": 1510, "sfx": V.get("sfx", True)}
    if V.get("kar"): veri["kar"] = True
    if V.get("muzik"):
        m = dict(V["muzik"]); m["artir"] = [{"s": o["s"], "son": o["son"], "v": 0.55} for o in olaylar if o["tip"] == "noel"]
        veri["muzik"] = m
    if V.get("ham"):
        for p_ in parcalar: p_["ses"] = p_["ses"].replace("_ses.wav", "_ham.wav")
    json.dump(veri, open(f"src/{vid}.json", "w"), ensure_ascii=False, indent=1)
    print(f"{vid}: {tl:.1f} sn, {len(parcalar)} parça")
    print("  " + " ".join(w["w"] for w in altyazi))

# ---------------- Videolar ----------------
CEK = [("IMG_Y13", 0.0, 1.35, {"tam": True}), ("IMG_Y13", 2.25, 5.0, {"tam": True}), ("IMG_Y13", 5.45, 7.2, {"tam": True}),
       ("IMG_Y12", 0.0, 2.35, {"tam": True}),
       ("IMG_Y10", 0.0, 2.45, {"dogal": True, "ses": "IMG_Y10_ses.wav", "seviye": 1.0,
                               "kelimeler": [("Özgür", 0.05, 0.4), ("abi,", 0.4, 0.75), ("ben", 0.75, 1.1), ("çözdüm!", 1.1, 2.4)]}),
       ("IMG_Y13", 7.3, 9.3, {"dogal": True, "ses": "sessiz.wav", "seviye": 0.0}),   # DONDURMA (üstünü "noel" kaplar)
       ("IMG_Y12", 4.8, 9.35, {"tam": True}),
       ("IMG_Y4", 0.0, 4.4, {"dogal": True, "ses": "IMG_Y4_ses.wav", "seviye": 0.5}),
       ("IMG_Y11", 1.45, 4.6, {"tam": True}),
       ("IMG_Y9", 0.0, 1.65, {"tam": True}), ("IMG_Y9", 3.6, 5.7, {"tam": True}),
       ("IMG_Y8", 0.0, 4.6, {"dogal": True, "ses": "IMG_Y8_ses.wav", "seviye": 0.5}),
       ("IMG_Y1", 0.0, 2.15, {"tam": True}), ("IMG_Y1", 3.05, 5.75, {"tam": True})]
VURGU = ["trafolarımız", "uzun", "öğle", "molası", "özgür", "çözdüm!", "tekerlekli", "kanala", "birinci", "ikincinin", "temizliği", "yerleştirdik", "görüşmek"]
def OLAY(kartli, sakal=True):
    def f(kz, ke, tl):
        d0 = kz("çözdüm!") + 1.35   # donma başlangıcı = Y10 parçasının sonu
        o = [
            {"tip": "noel", "s": d0, "son": d0 + 2.0, "gorsel": "ozgur_dondur.png", "zoom": 1.15, "ox": 0.667, "oy": 0.47,
              "sapka": {"x": 705, "y": 632, "w": 520, "rot": -21}, "sakal": {"x": 755, "y": 846, "w": 450, "rot": -18} if sakal else None,
              "hohoho": d0 + 0.5, "metin": "NOEL ÖZGÜR ABİ", "yaziY": 1500},
            {"tip": "kapanis", "s": ke("üzere") + 0.05, "son": tl + 0.5, "alt": "MUTLU YILLAR · 2027"},
        ]
        if kartli:
            o += [
                {"tip": "kanca", "anlik": True, "s": 0.0, "son": kz("bugün", kz("duruyor")) - 0.05, "satir1": "YILIN SON İŞİ", "satir2": "trafolar yerine oturuyor"},
                {"tip": "stat", "s": kz("yerleştiriyoruz"), "son": kz("ikincinin") - 0.05, "ust": "TRAFO", "deger": "1. ✓"},
                {"tip": "kanca", "s": kz("yerleştirdik"), "son": ke("üzere") + 0.05, "top": 900, "satir1": "MUTLU YILLAR", "boyut": 100, "satir2": "2027'de bol bereketli işleriniz olsun"},
            ]
        return o
    return f
def V(kartli, ham, sakal=True, muzik=True):
    return {"cekimler": CEK, "son_kuyruk": 0.8, "vurgu": VURGU, "sfx": kartli, "kar": True, "ham": ham,
            "muzik": {"dosya": "yilbasi_muzik.wav", "taban": 0.07, "artir": []} if muzik else None,
            "olaylar": OLAY(kartli, sakal), "broll": lambda kz, ke, tl: []}
VIDEOLAR = {"yilbasi-hafif": V(True, False), "yilbasi-ham": V(True, True), "yilbasi-sakalsiz": V(True, False, False), "yilbasi-sakalsiz-muziksiz": V(True, False, False, False)}

if __name__ == "__main__":
    for v in sys.argv[1:]: yap(v)
