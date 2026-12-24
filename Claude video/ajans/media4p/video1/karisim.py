"""Müzik (kendi sentezimiz, telifsiz) + efekt + ses -> ses/karisim.wav"""
import numpy as np,subprocess
SR=48000;T=22.8;N=int(SR*T);X="../../../marka/sfx/"
def oku(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ar",str(SR),"-ac","1","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
m=np.zeros(N+SR*3);b=60/112
def nota(t,n,v,d=.45,tip=0):
    f=440*2**((n-69)/12);x=np.arange(int(d*SR*2))/SR;e=np.exp(-x/d*3.2)*np.minimum(1,x/.004)
    y=np.sin(2*np.pi*f*x)+.35*np.sin(2*np.pi*4*f*x)*np.exp(-x*22) if tip==0 else np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x)
    i=int(t*SR); 
    if i<N: m[i:i+len(y)]+=(y*e*v)[:len(m)-i]
A=[([57,60,64,69],33),([53,57,60,65],29),([55,59,62,67],31),([52,55,59,64],28)];B=[([60,64,67,72],36),([53,57,60,65],29),([55,59,62,67],31),([60,64,67,72],36)]
t=0;k=0
while t<T-.3:
    acik=t>20.3 or 9.0<t<10.8; ak,bas=(B if acik else A)[(k//8)%4]
    if not 16.1<t<17.2:
        nota(t,ak[[0,2,1,3,2,1,3,2][k%8]]+12,.10,.35)
        if k%4==0: nota(t,bas+12,.20,.5,1)
        if k%2==1:
            h=np.random.default_rng(k).normal(size=1400)*np.exp(-np.arange(1400)/260);h=np.diff(h,prepend=0);i=int(t*SR);m[i:i+1400]+=h*.022
    t+=b/2;k+=1
m=m[:N];fx=np.zeros(N)
def ef(f,t,v):
    a=oku(X+f+".wav");a=a/max(1e-6,np.abs(a).max())*v;i=int(t*SR);n=min(len(a),N-i);fx[i:i+n]+=a[:n]
for i,s in enumerate([1.98,3.5,5.78,7.66,8.92,10.87,12.38,14.1,17.2,18.76]): ef("whoosh_giris",s-.08,.16)
for i in range(9): ef("tik",3.97+i*.155,.12)
for s in (6.6,6.86,7.14): ef("pop",s,.26)
ef("uyari",7.86,.12);ef("basari",9.62,.17);[ef("blip2",10.99+i*.16,.12) for i in range(3)];ef("para",13.42,.17);ef("onay2",14.2,.13);ef("whoosh_cikis",16.1,.24);ef("onay1",20.55,.2);ef("pop",20.75,.2)
v=oku("ses/vo.wav");v=np.pad(v,(0,max(0,N-len(v))))[:N];g=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,"same"));duck=1-.45*np.clip(g/.06,0,1)
MUZIK=0  # kullanıcı müziği kaldırttı; geri açmak için 1.1
# python3 karisim.py ["muzik/<parça>.mp3" cikti.wav [başlangıç sn]] : besteci parçası, konuşurken otomatik kısılır
import sys
CIK="ses/karisim.wav";z=np.zeros(N)
if len(sys.argv)>2:
    CIK=sys.argv[2];p=oku(sys.argv[1]);i0=int(np.argmax(np.abs(p)>.02))+int(float(sys.argv[3] if len(sys.argv)>3 else 0)*SR);p=p[i0:i0+N];z[:len(p)]=p
    r=np.sqrt(np.mean(z**2));k=np.sqrt(np.mean(v[np.abs(v)>.01]**2));z*=k/r*10**(-13/20)
    env=np.clip(g/.05,0,1);env=np.convolve(env,np.ones(9600)/9600,"same");z*=1.55-.85*env
o=v+m*MUZIK*duck+fx+z;o[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","loudnorm=I=-14:TP=-1.5:LRA=8","-ar","48000","-ac","2",CIK],input=o.astype(np.float32).tobytes(),check=True)
