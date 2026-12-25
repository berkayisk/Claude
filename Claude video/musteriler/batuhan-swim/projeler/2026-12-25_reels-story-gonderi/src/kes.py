"""Ham 4K kliplerden Reels taban videolarını keser. python3 kes.py <ham_klasor> <cikti> [reel...]
Bölüm: (klip, başlangıç, süre, zoom, cx0, cy0, cx1, cy1, hız)  — cx/cy kadraj merkezi (0-1), çizgisel kayar."""
import subprocess as sp, sys, os
from concurrent.futures import ThreadPoolExecutor as TP
HAM, OUT = sys.argv[1], sys.argv[2]
R = {
 "r1": [("6806",0,1.6,1.7,.54,.55,.5,.60,1),("6803",5.6,2.6,1.8,.60,.62,.45,.60,1),("6805",9.2,3.0,1.5,.42,.58,.45,.58,1),("6806",1.6,3.7,1.4,.47,.60,.42,.62,1),("6806",3.9,1.4,1.7,.42,.64,.42,.64,.6)],
 "r2": [("6801",0,2.6,1.25,.5,.44,.52,.44,1),("6801",4.2,2.2,1.25,.42,.6,.42,.58,1),("6801",8.6,3.0,1.25,.5,.6,.5,.6,1),("6850",0,2.7,1,.5,.5,.5,.5,1),("6834",.2,3.5,1,.5,.5,.5,.5,1)],
 "r3": [("6831",2.2,4.0,1.35,.54,.55,.5,.56,1),("6831",7.6,1.5,1.35,.5,.58,.5,.6,1),("6841",.3,3.0,1.1,.47,.54,.52,.54,1),("6832",31.9,3.3,1,.5,.5,.5,.5,1)],
 "r4": [("6812",1.4,2.8,1,.5,.5,.5,.5,1),("6813",15.4,2.7,1,.5,.5,.5,.5,1),("6813",2.8,3.0,1.1,.47,.5,.5,.5,1),("6815",3.4,3.1,1.1,.5,.45,.54,.47,1)],
 "r5": [("6807",1.4,2.4,1,.5,.5,.5,.5,1),("6807",6.6,3.2,1,.5,.5,.5,.5,1),("6807",10.0,4.2,1,.5,.5,.5,.5,1),("6808",12.0,3.4,1.6,.42,.46,.45,.44,1),("6808",30.0,3.0,1.6,.6,.42,.6,.42,1)],
 "r6": [("6822",3.9,5.5,1.35,.47,.55,.47,.55,2.5),("6822",9.4,1.7,1.35,.47,.55,.47,.55,1),("6822",13.2,6.2,1.35,.5,.55,.5,.55,3),("6822",19.4,3.0,1.35,.5,.55,.5,.55,1)],
 "r7": [("6830",3.6,2.5,1.15,.5,.53,.5,.53,1),("6830",8.0,2.8,1.15,.5,.44,.5,.44,1),("6830",16.0,2.6,1.15,.5,.44,.5,.44,1),("6830",27.0,2.8,1.15,.5,.44,.5,.44,1)],
 "r8": [("6799",4.6,2.6,1.5,.55,.68,.55,.68,1),("6803",8.4,2.4,1.8,.42,.6,.45,.6,1),("6807",7.2,2.3,1,.5,.5,.5,.5,1),("6813",2.8,2.3,1.1,.47,.5,.5,.5,1),("6831",4.0,2.3,1.35,.54,.55,.5,.56,1),("6832",32.6,2.2,1,.5,.5,.5,.5,1),("6841",8.2,2.6,1.3,.6,.55,.6,.55,1)],
}
RENK = "zscale=p=bt709:t=bt709:m=bt709:r=tv:npl=400,format=yuv420p,setsar=1"
def kes(a):
    ad,i,(k,s,d,z,x0,y0,x1,y1,h)=a
    W,H=(3840,2160) if k in("6851","6852") else (2160,3840)
    ch=int(H/z)//2*2; cw=int(min(W/z, ch*9/16))//2*2; ch=int(cw*16/9)//2*2
    c=lambda a,b,T,C:f"clip(({a}+({b}-{a})*t/{d})*{T}-{C}/2,0,{T-C})"
    vf=f"crop={cw}:{ch}:'{c(x0,x1,W,cw)}':'{c(y0,y1,H,ch)}',scale=1080:1920:flags=lanczos,{RENK},setpts=PTS/{h},fps=30"
    af=("atempo=2,atempo=1.5" if h==3 else "atempo=2,atempo=1.25" if h==2.5 else "atempo=0.6" if h==.6 else "anull")
    n=round(d/h*30); f=f"{OUT}/{ad}_{i}.mp4"
    sp.run(["ffmpeg","-v","error","-y","-threads","2","-ss",str(s),"-t",str(d+.2),"-i",f"{HAM}/IMG_{k}.MOV","-map","0:v:0","-map","0:a:0",
      "-vf",vf,"-af",f"{af},aresample=48000,apad,afade=t=in:d=0.03,afade=t=out:st={n/30-.04}:d=0.04","-frames:v",str(n),"-t",str(n/30),"-ac","2","-c:v","libx264","-preset","veryfast","-crf","14","-c:a","pcm_s16le",f[:-3]+"mov"],check=True)
    return n
SADECE="--birlestir" in sys.argv
sec=[a for a in sys.argv[3:] if a in R] or list(R)
isler=[(r,i,b) for r in sec for i,b in enumerate(R[r])]
with TP(3) as p: ns=[round(b[2]/b[8]*30) for r,i,b in isler] if SADECE else list(p.map(kes,isler))
for r in sec:
    fl=[f"{r}_{i}.mov" for i in range(len(R[r]))]
    open(f"{OUT}/{r}.txt","w").write("".join(f"file '{x}'\n" for x in fl))
    sp.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",f"{OUT}/{r}.txt","-vf","eq=gamma=1.08:saturation=0.96","-c:v","libx264","-preset","veryfast","-crf","14","-g","15","-pix_fmt","yuv420p","-c:a","aac","-b:a","256k","-movflags","+faststart",f"{OUT}/{r}.mp4"],check=True)
    t=0;o=[]
    for (rr,i,b),n in zip(isler,ns):
        if rr==r:o.append(round(t/30,2));t+=n
    print(r,"kesimler",o,"toplam",round(t/30,2),flush=True)
