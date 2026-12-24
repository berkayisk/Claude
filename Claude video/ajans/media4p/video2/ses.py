"""İki sesli okuma: python3 ses.py -> ses/vo.wav + ses/zaman.json (cümle, kelime zamanları, 30 fps ağız açıklığı)"""
import json,re,subprocess,urllib.request as u,concurrent.futures as c,os,sys,numpy as np
K="/home/user/Claude/Claude video/araclar/eleven_ses.py"
s=open(K).read(); ns={"re":re}; exec(s[s.index("def konusma"):s.index("def uret")],ns)
V={"k":"oPC5I9GKjMReiaM29gjY","e":"GLHtjkeLJ9Rxcv9JhLmh","s":"MbiwVON41USRcducQWYe"}
L=[("k","Müşteri sizi kapandı sandı, o yüzden aramadı.",.2),("e","Önce profilinize baktı, son gönderiniz sekiz ay önceki bayram mesajıydı.",.2),("k","\"Burası kapanmış herhâlde\" dedi, sıradakine geçti.",.25),
("e","Siz o sırada içeride telefonun çalmasını bekliyordunuz.",.25),("s","Bugün de işler durgun.",.35),("k","Kapınız her gün açık ama profiliniz sizi kapalı gösteriyor.",.25),("e","Bakın, biri daha profilinize giriyor.",0)]
SR=48000
def tts(a):
    i,(g,t,_)=a; f=f"ses/{i}.mp3"
    if not os.path.exists(f):
        r=u.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[g]}?output_format=mp3_44100_128",data=json.dumps({"text":ns["konusma"](t),"model_id":"eleven_v3","language_code":"tr","seed":11,"voice_settings":{"stability":.5,"similarity_boost":.8}}).encode(),headers={"xi-api-key":"x","Content-Type":"application/json"})
        open(f,"wb").write(u.urlopen(r,timeout=100).read())
    subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-af","silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,atempo=1.05,loudnorm=I=-16:TP=-2:LRA=7","-ar",str(SR),"-ac","1",f"ses/{i}.wav"],check=True)
    o=subprocess.run(["curl","-s","-m","60","-H","xi-api-key: x","-F","model_id=scribe_v1","-F","language_code=tr","-F",f"file=@ses/{i}.wav","https://api.elevenlabs.io/v1/speech-to-text"],capture_output=True).stdout
    return [(w["text"],w["start"],w["end"]) for w in json.loads(o)["words"] if w["type"]=="word"]
with c.ThreadPoolExecutor(2) as p: W=list(p.map(tts,enumerate(L)))
t=.12; out=[np.zeros(int(t*SR),np.float32)]; Z=[]
for i,(g,m,b) in enumerate(L):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"ses/{i}.wav","-f","f32le","-"],capture_output=True).stdout,np.float32); d=len(a)/SR
    n=int(d*30)+1; rms=np.array([np.sqrt(np.mean(a[int(j*SR/30):int((j+1)*SR/30)]**2)) if len(a[int(j*SR/30):int((j+1)*SR/30)]) else 0 for j in range(n)]); rms=np.clip((rms/np.percentile(rms,92)-.12),0,1)
    Z.append(dict(g=g,metin=m,bas=round(t,3),son=round(t+d,3),kelime=[(w,round(x+t,2),round(y+t,2)) for w,x,y in W[i]],agiz=[round(float(x),2) for x in rms]))
    assert len(W[i])==len(m.split()),(m,W[i])
    out+=[a,np.zeros(int(b*SR),np.float32)]; t+=d+int(b*SR)/SR; print(g,Z[-1]["bas"],Z[-1]["son"],Z[-1]["kelime"])
v=np.concatenate(out); subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","ses/vo.wav"],input=v.tobytes(),check=True)
json.dump(Z,open("ses/zaman.json","w"),ensure_ascii=False); print("toplam",t)
