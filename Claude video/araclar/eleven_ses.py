"""ElevenLabs ile seslendirme (Starter plan; anahtar ortamda kayıtlı, proxy 'xi-api-key' ekler).
Kullanım: python3 araclar/eleven_ses.py satirlar.json cikti_klasoru [--ses Doga]
satirlar.json: berkay_ses.py ile aynı biçim ([{"k","metin","yazim"?}]). "yazim" varsa seslendirmeye o gider.
Her satır Whisper ile birebir doğrulanır (≤4 deneme), baş/son sessizlik kırpılır, 48 kHz mono WAV.
Çıktı: <k>.wav + sureler.json {k: [metin, süre, skor, whisper, 0]} (yap.py ile uyumlu).
Sesler: Berkay (kullanıcının IVC klonu — kullanılmıyor, kullanıcı kararı 2026-12-01), Doga (VARSAYILAN: derin, net — 30 günlük yayının sesi), Emrullah, Fatih, Kadir, Mehmet."""
import sys, os, json, re, difflib, subprocess, urllib.request, numpy as np, soundfile as sf

SESLER = {"Berkay": "lPN1bl0fmYkwfPrYJaMk", "Doga": "IuRRIAcbQK5AQk1XevPj", "Emrullah": "DpEiQMnL9WxMsymCsjPY", "Fatih": "7VqWGAWwo2HMrylfKrcm",
          "Kadir": "j82ax9yhzfYwq9lDvRWL", "Mehmet": "LCHGt3rsPMP50Vs28amI"}
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def norm(x):
    from berkay_ses import norm as n0
    return n0(x)

def konusma(x):
    """Kullanıcı kuralı (2026-12-24): kelime sonundaki -yor'un r'si okunmaz: biliyor → biliyo, seviyor musun → seviyo musun.
    Yalnızca seslendirmeye giden metne uygulanır; altyazı ve ekran yazısı "biliyor" kalır.
    İkinci kural: -yorsun / -yorsunuz da r'siz: yapıyorsunuz → yapıyosunuz. yapıyorum ve yapıyordu değişmez."""
    return re.sub(r"(\w*[ıiuü]yo)r(?=\b|sun)", r"\1", x)

def uret(metin, vid, deneme):
    metin = konusma(metin)
    st = [0.5, 0.42, 0.58, 0.5][deneme % 4]
    body = json.dumps({"text": metin, "model_id": "eleven_multilingual_v2", "language_code": "tr", "seed": 100 + deneme,
                       "voice_settings": {"stability": st, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128", data=body,
                                 headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"})
    return urllib.request.urlopen(req, timeout=180).read()

def main(girdi, cikti, ses="Doga"):
    from faster_whisper import WhisperModel
    wm = WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8")
    os.makedirs(cikti, exist_ok=True); vid = SESLER[ses]; d = {}
    for s in json.load(open(girdi)):
        k, metin = s["k"], s["metin"]; en = (-1, None, "")
        for i in range(4):
            open(f"{cikti}/{k}.mp3", "wb").write(uret(s.get("yazim", metin), vid, i))
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{cikti}/{k}.mp3", "-af",
                            "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,areverse",
                            "-ar", "48000", "-ac", "1", f"{cikti}/{k}.wav"], check=True)
            a, sr = sf.read(f"{cikti}/{k}.wav", dtype="float32")
            a16 = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{cikti}/{k}.wav", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
            a16 = np.concatenate([np.zeros(8000, np.float32), np.frombuffer(a16, np.float32), np.zeros(8000, np.float32)])
            tr = " ".join(x.text for x in wm.transcribe(a16, language="tr", initial_prompt=s.get("ipucu"))[0]).strip()
            sk = difflib.SequenceMatcher(None, norm(konusma(metin)), norm(konusma(tr))).ratio()
            print(f"  {k} deneme {i}: {sk:.3f} | {tr}", flush=True)
            if sk > en[0] or i == 0: en = (sk, a.copy(), tr) if sk > en[0] else en
            if sk >= 0.999: break
            if i >= 1 and sk >= 0.9 and tr.lower().replace(" ", "") == en[2].lower().replace(" ", ""): break   # aynı okuma tekrar ediyor: yazım farkı, kredi harcama
        sk, a, tr = en
        sf.write(f"{cikti}/{k}.wav", a, 48000); os.remove(f"{cikti}/{k}.mp3")
        d[k] = [metin, round(len(a) / 48000, 2), round(sk, 3), tr, 0]
        print(f"{k} {len(a)/48000:.2f} sn skor {sk:.3f}", flush=True)
        json.dump(d, open(f"{cikti}/sureler.json", "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    ses = sys.argv[sys.argv.index("--ses") + 1] if "--ses" in sys.argv else "Doga"
    main(sys.argv[1], sys.argv[2], ses)
