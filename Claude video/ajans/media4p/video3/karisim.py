"""Ses + efekt (müziksiz) -> ses/karisim.wav"""
import numpy as np,subprocess,json
SR=48000;Z=json.load(open("ses/zaman.json"));S=Z[-1]["son"];T=round(S+2.35,2);N=int(SR*T);Q=lambda i,k:Z[i]["kelime"][k][1]
def oku(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ar",str(SR),"-ac","1","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
o=np.zeros(N)
def ef(f,t,v):
    a=oku("../../../marka/sfx/"+f+".wav");a=a/max(1e-6,np.abs(a).max())*v;i=max(0,int(t*SR));n=min(len(a),N-i);o[i:i+n]+=a[:n]
for i,k in [(0,5),(1,0),(1,4),(2,0),(2,4),(3,0),(3,4),(4,0),(4,3),(5,0),(5,2)]: ef("whoosh_giris",Q(i,k)-.14,.15)
ef("pop",Q(0,6)+.05,.24);ef("basari",Q(1,3),.12)
for c in range(7): ef("pop",Q(1,4)+.07+c*.13,.15)
for i in range(6): ef("damga",Q(2,0)+.12+i*.09,.07)
for i in range(6): ef("tik",Q(3,2)+i*.058,.13)
ef("uyari",Q(3,2)+.36,.2)
for i in range(6): ef("damga",Q(4,3)+.12+i*.16,.10)
ef("onay2",Q(5,1),.13);ef("whoosh_cikis",Q(5,4)-.25,.22);ef("onay1",S+.16,.2);ef("pop",S+.36,.2)
v=oku("ses/vo.wav");o[:min(N,len(v))]+=v[:N]
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","loudnorm=I=-14:TP=-1.5:LRA=8","-ar","48000","-ac","2","ses/karisim.wav"],input=o.astype(np.float32).tobytes(),check=True);print(T)
