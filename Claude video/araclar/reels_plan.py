#!/usr/bin/env python3
"""Yatay bir ders / YouTube videosundan dikey Reels planı üretir (bilesenler/DersReels.tsx için).
Kullanım: python3 araclar/reels_plan.py projeler/<proje>   (ayar: <proje>/calisma/reels_ayar.json, kelimeler: calisma/stt.json)
Ayar: {"yuz": [x, y] (1920x1080 uzayında), "reels": [{"id", "kanca": [satir, satir], "parcalar": [[bas, son], ...],
       "olaylar": [{"tip": "kart|panel|broll", "s": kaynak_sn, "son": kaynak_sn, ... "ogeler": [{"metin", "s"}]}]}]}
Zamanlar KAYNAK saniyesi; plan kelime sınırlarına oturtur ve Reels zaman çizgisine çevirir. Ses ham kalır, sadece parçalar arası kesilir."""
import json, re, sys

P = sys.argv[1].rstrip("/")
FPS = 30
AYAR = json.load(open(f"{P}/calisma/reels_ayar.json"))
W = [w for w in json.load(open(f"{P}/calisma/stt.json"))["words"] if w["type"] == "word"]
DOLGU = re.compile(r"^(e+|ee+|ı+|ıı+|hı+|eee+)[,.]?$", re.I)


def kirp(bas, son):
    """[bas, son] aralığını kelime sınırına oturt: baştaki dolgu kelimeleri at."""
    ic = [w for w in W if w["start"] >= bas - 0.12 and w["end"] <= son + 0.12]
    while ic and DOLGU.match(ic[0]["text"].strip()):
        ic.pop(0)
    while ic and DOLGU.match(ic[-1]["text"].strip()):
        ic.pop()
    a = ic[0]["start"] - 0.10
    onceki = [w for w in W if w["end"] <= ic[0]["start"] - 0.01]
    if onceki: a = max(a, onceki[-1]["end"] + 0.02)
    b = ic[-1]["end"] + 0.18
    sonraki = [w for w in W if w["start"] >= ic[-1]["end"] + 0.01]
    if sonraki: b = min(b, sonraki[0]["start"] - 0.03)
    return round(a, 3), round(b, 3), ic


def plan(r):
    parcalar, kelimeler, tl = [], [], 0.0
    for bas, son in r["parcalar"]:
        a, b, ic = kirp(bas, son)
        kare = round((b - a) * FPS)
        parcalar.append({"bas": a, "son": b, "kare": kare, "tl": round(tl, 3)})
        for w in ic:
            if DOLGU.match(w["text"].strip()):
                continue
            kelimeler.append({"m": w["text"], "s": round(tl + w["start"] - a, 3), "e": round(tl + w["end"] - a, 3)})
        tl += kare / FPS
    toplam = round(tl * FPS)

    def ceviri(t):
        for p in parcalar:
            if p["bas"] - 0.3 <= t <= p["son"] + 0.3:
                return round(p["tl"] + min(max(t, p["bas"]), p["son"]) - p["bas"], 3)
        raise SystemExit(f"{r['id']}: {t} hiçbir parçada değil")

    olaylar = []
    for o in r.get("olaylar", []):
        o = dict(o)
        o["s"] = ceviri(o["s"])
        o["son"] = ceviri(o["son"]) if "son" in o else round(o["s"] + o.pop("sure", 4.0), 3)
        for x in o.get("ogeler", []) + o.get("mesajlar", []):
            if "s" in x: x["s"] = ceviri(x["s"])
        for x in o.get("kolonlar", []): x["s"] = ceviri(x["s"])
        if "sonuc_s" in o: o["sonuc_s"] = ceviri(o["sonuc_s"])
        olaylar.append(o)
    # kanca + kapanış kartı
    olaylar.insert(0, {"tip": "kanca", "s": 0.0, "son": min(3.4, tl - 0.5), "satirlar": r["kanca"]})
    sonS = round(tl - 2.8, 3)
    for o in olaylar:  # kapanış kartıyla çakışan olaylar onun başında biter
        if o["tip"] != "kanca" and o["son"] > sonS - 0.2:
            o["son"] = round(sonS - 0.2, 3)
    # üst kartlar (kart/rakam) kanca, panel ve broll ile çakışmaz: kancadan sonra başlar, tam ekran olay gelince biter
    for o in olaylar:
        if o["tip"] in ("kart", "rakam"):
            o["s"] = max(o["s"], olaylar[0]["son"] + 0.1)
            for b in olaylar:
                if b["tip"] in ("panel", "broll", "kucuk", "yarim", "anim_kar", "stok") and o["s"] < b["s"] < o["son"]:
                    o["son"] = round(b["s"], 3)
    olaylar = [o for o in olaylar if o["son"] - o["s"] > 0.8]
    olaylar.append({"tip": "son", "s": round(tl - 2.8, 3), "son": round(tl, 3), "baslik": r.get("son_baslik", "TAMAMI YOUTUBE'DA"), "alt": r.get("son_alt", "İlk siparişe giden 7 adım")})
    olaylar.sort(key=lambda o: o["s"])

    # kamera (kural: zoom, B-roll, kart, çift ekran ayrı seçenekler; üst üste binmez):
    # - görünür yumuşak zoom yalnız boş anlarda: hiçbir olay sürmüyorken, 2.5 sn içinde olay başlamayacaksa
    #   ve önceki olay en az 1.2 sn önce bittiyse; iki zoom arası en az 6 sn
    # - kişiyi örten sahnelerin (stok, yarım, küçük, panel, broll, animasyon) arkasında gizli sert kadraj değişimi:
    #   kişi geri geldiğinde yeni kadrajda olur, ekranda zoom hareketi görünmez
    desen = [{"z": 1.0, "dx": 0}, {"z": 1.2, "dx": 0}, {"z": 1.1, "dx": 0}, {"z": 1.24, "dx": 0}, {"z": 1.08, "dx": 0}]  # dx hep 0: konuşmacı yatayda hep ortada
    ortu = ("stok", "yarim", "kucuk", "panel", "broll", "anim_kar")
    mesgul = [(o["s"] - 2.5, o["son"] + 1.2) for o in olaylar]
    bos = lambda t: all(not (a <= t <= b) for a, b in mesgul)
    sinir = [(p["tl"], True) for p in parcalar]
    sinir += [(round(o["s"] + 0.45, 3), True) for o in olaylar if o["tip"] in ortu and o["son"] - o["s"] > 1.0]
    son_t = -99
    for n in range(1, len(kelimeler)):
        k = kelimeler[n]
        t = round(k["s"] - 0.05, 3)
        if t - son_t >= 6.0 and bos(t) and re.search(r"[.?!,]$", kelimeler[n - 1]["m"]):
            sinir.append((t, False)); son_t = t
    sinir = sorted(set(sinir))
    kamera, i = [], 0
    for t, sert in sinir:
        if kamera and abs(t - kamera[-1]["s"]) < 0.05:
            continue
        kamera.append({"s": t, "sert": sert, **desen[i % len(desen)]}); i += 1
    return {"id": r["id"], "parcalar": parcalar, "kelimeler": kelimeler, "olaylar": olaylar, "kamera": kamera, "toplamKare": toplam}


veri = {"yuz": AYAR.get("yuz", [960, 460]), "video": AYAR.get("video", "derin_1440.mp4"), "ses": AYAR.get("ses", "ses_kurgu.wav"),
        "profil": AYAR.get("profil", "berkay-isik-profil.png"), "reels": [plan(r) for r in AYAR["reels"]]}
json.dump(veri, open(f"{P}/src/reels.json", "w"), ensure_ascii=False, indent=1)
for r in veri["reels"]:
    print(f"{r['id']:12s} {r['toplamKare'] / FPS:5.1f} sn | {len(r['parcalar'])} parça | {len(r['kelimeler'])} kelime | {len(r['olaylar'])} olay | {len(r['kamera'])} kamera")
    for p in r["parcalar"]:
        print(f"    {p['bas']:7.2f}-{p['son']:7.2f} -> tl {p['tl']:5.2f}")
