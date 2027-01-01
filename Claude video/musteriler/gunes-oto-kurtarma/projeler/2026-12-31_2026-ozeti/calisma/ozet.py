# 2026 yıl özeti Reels'i: "Anlat… Anlatamadı" kancası → müzikli hızlı montaj (vuruşa oturan kesmeler) → nöbet → kapanış.
# Müzik: Mixkit #51 "Sports Highlights" (123 bpm). Kesmeler 4 vuruş (1.951 sn); konuşma araları vuruş katı.
import json, subprocess, os
B = 60 / 123.046875            # bir vuruş
FPS = 30
K = lambda t: round(t * FPS)

SES = "sessiz.wav"
parca, alt, olay, artir = [], [], [], []
t = 0.0

def ekle(src, bas, sure, ses=SES, kelimeler=()):
    global t
    parca.append({"src": f"IMG_{src}_dikey.mp4", "ses": ses, "bas": bas, "kare": K(t + sure) - K(t), "zoom": False, "sesSeviye": 1.0})
    for w, s, e in kelimeler:
        alt.append({"w": w, "s": round(t + s - bas, 3), "e": round(t + e - bas, 3)})
    t0 = t; t = K(t + sure) / FPS
    return t0

# ---- A: kanca (konuşmayla başlar)
ekle("N1", 0.0, 0.7, "IMG_N1_ses_bip.wav", [("Anlat.", 0.0, 0.58)]); parca[-1]["zoom"] = 1.13
d1 = ekle("N1", 2.2, 1.1, "IMG_N1_ses_bip.wav")   # telefonun düştüğü an (kısaltılmış)
a2 = ekle("N1", 5.3, 1.05, "IMG_N1_ses_bip.wav", [("Anlatamadı.", 5.57, 6.15)])
olay += [{"tip": "kanca", "anlik": True, "s": 0.0, "son": a2 - 0.03, "satir1": "2026'DA NELER OLDU?", "boyut": 80, "satir2": "anlat bakalım…"},
         {"tip": "kanca", "anlik": True, "s": a2, "son": t - 0.03, "satir1": "ANLATAMADI…", "boyut": 86, "satir2": "biz gösterelim"},
         {"tip": "uyari", "s": d1 + 0.2, "son": a2 - 0.03, "metin": "TELEFON DÜŞTÜ!", "boyut": 70, "top": 1150}]
T0 = t                          # müzik burada başlar

def bolum(etiket, klipler, sure=4):
    s0 = t
    for src, bas in klipler:
        ekle(src, bas, sure * B)
    olay.append({"tip": "uyari", "renk": "sari", "s": s0 + 0.05, "son": t - 0.05, "metin": etiket, "boyut": 58, "top": 300})
    artir.append({"s": s0, "son": t, "v": 0.85})

def konus(src, bas, vurus, kel):
    return ekle(src, bas, vurus * B, f"IMG_{src}_ses.wav", kel)

bolum("AĞIR ÇEKİCİ", [("L3", 11.0), ("TG1", 6.0)])
konus("TG1", 0.0, 4, [("Yardımcı", 0.0, 0.36), ("elemanımız", 0.36, 0.86), ("Mike", 0.86, 1.32), ("Tyson.", 1.32, 1.66)])
bolum("FORKLİFT TAŞIMA", [("TG3", 0.5), ("TG6", 1.0)])
konus("TG2", 1.6, 5, [("Yoğun", 1.66, 1.86), ("bir", 1.86, 2.02), ("gün,", 2.02, 2.18), ("makinemizi", 2.46, 3.36), ("yükledik.", 3.36, 3.88)])
bolum("TRAFO İNDİRME", [("TRAFO", 0.5), ("TRAFO", 22.0)])
konus("TRAFO", 12.8, 5, [("4", 12.89, 13.47), ("adet", 13.47, 13.81), ("trafo", 13.81, 14.13), ("indirmeye", 14.13, 14.55), ("geldik.", 14.55, 14.95)])
bolum("MERDİVEN MONTAJI", [("M8", 0.3), ("M14", 4.0)])
konus("M4", 3.93, 4, [("Zorlu", 3.98, 4.74), ("bir", 4.74, 4.86), ("süreç", 4.86, 5.22), ("bizi", 5.22, 5.36), ("bekliyor.", 5.36, 5.85)])
# konuşma arası: Özgür abi (5 vuruş)
s = ekle("Y10", 0.0, 5 * B, "IMG_Y10_ses.wav", [("Özgür", 0.05, 0.4), ("abi,", 0.4, 0.75), ("ben", 0.75, 1.1), ("çözdüm!", 1.1, 2.4)])
bolum("TRAFO MONTAJI", [("Y2", 0.0), ("Y12", 6.0)])
konus("Y11", 1.45, 7, [("Kanala", 1.58, 2.24), ("oturttuk,", 2.24, 2.76), ("birinci", 2.88, 3.2), ("trafomuzu", 3.2, 3.74), ("yerleştiriyoruz.", 3.74, 4.44)])
bolum("LEGO'SU BİLE VAR", [("L1", 10.75), ("L3", 14.0)])
# konuşma arası 2: nöbet (4 vuruş)
s = ekle("N2", 4.45, 4 * B, "IMG_N2_ses.wav", [("Bu", 4.54, 5.12), ("gece", 5.12, 5.36), ("nöbetteyiz.", 5.36, 6.26)])
olay.append({"tip": "kanca", "anlik": True, "s": s, "son": t - 0.03, "satir1": "YILBAŞI GECESİ", "boyut": 80, "satir2": "biz yine yoldayız"})
# ---- C: kapanış
s = ekle("N2", 23.35, 3.35, "IMG_N2_ses.wav", [("Herkese", 23.43, 24.21), ("mutlu", 24.21, 24.79), ("seneler", 24.79, 25.17),
        ("diliyorum.", 25.17, 25.49), ("Görüşmek", 25.73, 26.33), ("üzere.", 26.33, 26.61)])
olay.append({"tip": "kanca", "anlik": True, "s": s, "son": s + 2.35, "satir1": "2027'DE DE", "boyut": 86, "satir2": "7/24 yolunuzdayız"})
olay.append({"tip": "kapanis", "s": s + 2.4, "son": t + 0.5, "alt": "MUTLU YILLAR · 2027"})
TL = t
bir = []
for a in artir:
    if bir and a["s"] - bir[-1]["son"] < 0.05: bir[-1]["son"] = a["son"]
    else: bir.append(dict(a))
artir = bir

# müzik: T0'a kadar sessiz, sonda 1.5 sn'de söner
G = os.path.join(os.path.dirname(__file__), "..", "girdiler")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{G}/kaynak_ses/mixkit-51-sports-highlights.mp3", "-af",
                f"atrim=0:{TL - T0:.3f},afade=t=out:st={TL - T0 - 1.5:.3f}:d=1.5,adelay={int(T0 * 1000)}:all=1,loudnorm=I=-14:TP=-1.5",
                "-ar", "48000", "-ac", "2", f"{G}/ozet_muzik.wav"], check=True)

veri = {"parcalar": parca, "broll": [], "altyazi": alt, "olaylar": olay, "toplamKare": K(TL),
        "vurgu": ["tyson.", "yoğun", "4", "trafo", "zorlu", "kanala", "birinci", "2026'da", "anlatamadı.", "çözdüm!", "nöbetteyiz.", "mutlu", "seneler"],
        "karart": None, "kartY": 1000, "altyaziY": 1510, "sfx": False, "kar": False,
        "muzik": {"dosya": "ozet_muzik.wav", "taban": 0.12, "artir": artir}}
json.dump(veri, open(os.path.join(os.path.dirname(__file__), "..", "src", "ozet.json"), "w"), ensure_ascii=False, indent=1)
print(f"ozet: {TL:.1f} sn, {len(parca)} parça, müzik {T0:.2f} sn'de başlıyor")
