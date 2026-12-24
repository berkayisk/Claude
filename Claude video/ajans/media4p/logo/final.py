"""Media4P final vektorler: python3 final.py <sora woff>  -> final/*.svg + final/parcalar.json"""
import sys,json,pathops
from fontTools.ttLib import TTFont
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
RENK={'petrol':'#0E4D5E','beyaz':'#FFFFFF','siyah':'#111111'}
P='M24 26A18 18 0 0 1 42 8H108A72 72 0 0 1 108 152H76V178A14 14 0 0 1 62 192H38A14 14 0 0 1 24 178Z'
D='M200 100H64L124 42V170'
def yol(d):
    p=pathops.Path(); parse_path(d,p.getPen()); return p
def simge(w):
    k=yol(D); k.stroke(w,pathops.LineCap.BUTT_CAP,pathops.LineJoin.ROUND_JOIN,4); k.convertConicsToQuads()
    return pathops.op(yol(P),k,pathops.PathOp.DIFFERENCE)
def d(p,t=(1,0,0,1,0,0)):
    s=SVGPathPen(None,ntos=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.')); p.draw(TransformPen(s,t)); return s.getCommands()
f=TTFont(sys.argv[1]); gs=f.getGlyphSet(); cm=f.getBestCmap(); u=f['head'].unitsPerEm
FS=150; k=FS/u
def yazi(x0,y0):
    x=x0; o=[]
    for ch in 'Media4P':
        g=gs[cm[ord(ch)]]; s=SVGPathPen(gs,ntos=lambda v:f'{v:.2f}'); g.draw(TransformPen(s,(k,0,0,-k,x,y0))); o.append(s.getCommands()); x+=g.width*k-.045*FS
    return ' '.join(o),x+.045*FS
cap=f['OS/2'].sCapHeight*k
A=d(simge(16)); K=d(simge(21))
Y,son=yazi(216,100+cap/2)
W=round(son-24+4)
def yaz(ad,vb,yol_,r): open(f'final/{ad}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><path fill="{r}" d="{yol_}"/></svg>\n')
for n,r in RENK.items():
    yaz(f'logo-{n}',f'24 8 {W} 184',A+' '+Y,r); yaz(f'simge-{n}','24 8 156 184',A,r)
yaz('simge-kucuk-beyaz','24 8 156 184',K,'#FFFFFF')
Y2,s2=yazi(0,cap)
json.dump(dict(simge=A,kucuk=K,yazi=Y2,yw=s2,yh=cap,P=P,D=D,W=W),open('final/parcalar.json','w'))
