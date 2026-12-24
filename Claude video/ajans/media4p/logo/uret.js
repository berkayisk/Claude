// Media4P logo taslaklari: node uret.js <fontsource node_modules>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const nm=process.argv[2],f=(p,n)=>'data:font/woff2;base64,'+fs.readFileSync(path.join(nm,'@fontsource',p,'files',n)).toString('base64');
const css=`@font-face{font-family:Sora;font-weight:700;src:url(${f('sora','sora-latin-700-normal.woff2')})}
@font-face{font-family:Outfit;font-weight:700;src:url(${f('outfit','outfit-latin-700-normal.woff2')})}
@font-face{font-family:AB;src:url(${f('archivo-black','archivo-black-latin-400-normal.woff2')})}`;
const L=[
{id:'A',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',
 m:(c)=>`<path d="M100 172V30L28 124H128A47 47 0 0 0 128 30H100" fill="none" stroke="${c}" stroke-width="27" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'B',font:'Outfit',ls:'-.035em',ana:'#0B3D2E',koyu:'#0B3D2E',vurgu:'#12805C',acik:'#EFF7E4',
 m:(c,v)=>`<rect x="20" y="20" width="74" height="74" rx="20" fill="${c}"/><circle cx="143" cy="57" r="37" fill="${c}"/><path d="M20 106H54A40 40 0 0 1 94 146V160A20 20 0 0 1 74 180H40A20 20 0 0 1 20 160Z" fill="${c}"/><path d="M114 114V172L172 143Z" fill="${v}" stroke="${v}" stroke-width="16" stroke-linejoin="round"/>`},
{id:'C',font:'AB',ls:'-.05em',ana:'#FF2E4C',koyu:'#141414',vurgu:'#FF2E4C',acik:'#FFF0F2',
 m:(c,v,z)=>`<rect x="46" y="4" width="108" height="192" rx="26" fill="${c}"/><text x="100" y="95" text-anchor="middle" font-family="AB" font-size="98" fill="${z}">4</text><text x="102" y="178" text-anchor="middle" font-family="AB" font-size="98" fill="${z}">P</text>`}];
const svg=(l,s,...c)=>`<svg width="${s}" height="${s}" viewBox="0 0 200 200">${l.m(...c)}</svg>`;
const lime='#C6F24E';
const renk={A:{ac:['#1F3BFF'],ko:['#fff']},B:{ac:['#0B3D2E','#5DB51C'],ko:['#fff',lime]},C:{ac:['#FF2E4C',0,'#fff'],ko:['#fff',0,'#FF2E4C']}};
const yazi=(l,s,c,v)=>`<span style="font:${l.id=='C'?400:700} ${s}px ${l.font};letter-spacing:${l.ls};color:${c};line-height:1">Media<span style="color:${v}">4P</span></span>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2,viewport:{width:1200,height:1200}});
for(const l of L){const r=renk[l.id],kv=l.id=='B'?lime:l.id=='A'?'#8FA0FF':'#FF2E4C',km=l.id=='C'?['#FF2E4C',0,'#fff']:r.ko;
await p.setContent(`<style>${css}*{box-sizing:border-box}body{margin:0;width:1200px;height:1200px;display:grid;grid-template:600px 300px 300px/600px 600px}div{display:flex;align-items:center;justify-content:center;gap:22px}</style>
<div style="background:${l.ana}">${svg(l,400,...r.ko)}</div>
<div style="background:#fff">${svg(l,340,...r.ac)}</div>
<div style="background:#fff;grid-column:1/3">${svg(l,170,...r.ac)}${yazi(l,136,l.koyu,l.vurgu)}</div>
<div style="background:${l.koyu}">${svg(l,96,...km)}${yazi(l,76,'#fff',kv)}</div>
<div style="background:${l.acik};gap:36px">${[170,84,40].map(s=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:${l.ana}">${svg(l,s*.66,...r.ko)}</div>`).join('')}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
await p.screenshot({path:`logo-${l.id}.png`});
if(l.id!='C')fs.writeFileSync(`simge-${l.id}.svg`,svg(l,200,...r.ac).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));}
await b.close()})()
