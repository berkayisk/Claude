# ses/<k>.wav + senaryo/satirlar.json → src/zaman.ts (satır başlangıçları + kelime zamanları, wav2vec2 zorunlu hizalama)
import sys,json,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,"../../../../araclar")
from telaffuz import Denetci
ARA=float(sys.argv[1]) if len(sys.argv)>1 else 0.05
dn=Denetci(); L=json.load(open("senaryo/satirlar.json")); t=0.25; out=[]
for x in L:
    a,sr=sf.read(f"ses/{x['k']}.wav",dtype="float32")
    a16=subprocess.run(["ffmpeg","-v","error","-i",f"ses/{x['k']}.wav","-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout
    hz=dn.harf_zamanlari(np.frombuffer(a16,np.float32).copy(),x["metin"])
    yazili=x["metin"].split(); kel=[]
    for i,w in enumerate(yazili):
        h=hz[i][1] if i<len(hz) else []
        if h: b,e=h[0][1],h[-1][2]
        else: b=kel[-1][2] if kel else 0; e=b+0.2
        kel.append([w,round(b,3),round(e,3)])
    du=round(len(a)/sr,3)
    out.append({"k":x["k"],"metin":x["metin"],"bas":round(t,3),"sure":du,"kelimeler":kel}); t+=du+x.get("sonra",ARA)
    print(x["k"],len(yazili),len(hz),kel[:2],kel[-1])
open("src/zaman.ts","w").write("export const FPS=30;\nexport const TOPLAM="+str(round(t+0.3,2))+";\nexport const SATIRLAR="+json.dumps(out,ensure_ascii=False)+" as const;\n")
print("toplam",round(t+0.3,2))
