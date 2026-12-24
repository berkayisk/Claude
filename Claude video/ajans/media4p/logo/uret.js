// Media4P logo taslaklari: node uret.js <fontsource node_modules>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const nm=process.argv[2],f=(p,n)=>'data:font/woff2;base64,'+fs.readFileSync(path.join(nm,'@fontsource',p,'files',n)).toString('base64');
const css=`@font-face{font-family:Sora;font-weight:700;src:url(${f('sora','sora-latin-700-normal.woff2')})}
@font-face{font-family:Outfit;font-weight:700;src:url(${f('outfit','outfit-latin-700-normal.woff2')})}
@font-face{font-family:AB;src:url(${f('archivo-black','archivo-black-latin-400-normal.woff2')})}
@font-face{font-family:Unb;font-weight:700;src:url(${f('unbounded','unbounded-latin-700-normal.woff2')})}
@font-face{font-family:PJ;font-weight:700;src:url(${f('plus-jakarta-sans','plus-jakarta-sans-latin-700-normal.woff2')})}
@font-face{font-family:Urb;font-weight:700;src:url(${f('urbanist','urbanist-latin-700-normal.woff2')})}`;
const L=[
{id:'A',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',
 m:(c)=>`<path d="M100 172V30L28 124H128A47 47 0 0 0 128 30H100" fill="none" stroke="${c}" stroke-width="27" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'B',font:'Outfit',ls:'-.035em',ana:'#0B3D2E',koyu:'#0B3D2E',vurgu:'#12805C',acik:'#EFF7E4',
 m:(c,v)=>`<rect x="20" y="20" width="74" height="74" rx="20" fill="${c}"/><circle cx="143" cy="57" r="37" fill="${c}"/><path d="M20 106H54A40 40 0 0 1 94 146V160A20 20 0 0 1 74 180H40A20 20 0 0 1 20 160Z" fill="${c}"/><path d="M114 114V172L172 143Z" fill="${v}" stroke="${v}" stroke-width="16" stroke-linejoin="round"/>`},
{id:'C',font:'AB',ls:'-.05em',ana:'#FF2E4C',koyu:'#141414',vurgu:'#FF2E4C',acik:'#FFF0F2',
 m:(c,v,z)=>`<rect x="46" y="4" width="108" height="192" rx="26" fill="${c}"/><text x="100" y="95" text-anchor="middle" font-family="AB" font-size="98" fill="${z}">4</text><text x="102" y="178" text-anchor="middle" font-family="AB" font-size="98" fill="${z}">P</text>`},
{id:'D',font:'Unb',ls:'-.02em',ana:'#D4FF3A',koyu:'#111111',vurgu:'#111111',acik:'#F4F4F0',kv:'#D4FF3A',boy:.8,
 m:(c)=>`<path fill-rule="evenodd" fill="${c}" d="M10 58A14 14 0 0 1 24 44H78A54 54 0 0 1 78 152H54V180A12 12 0 0 1 42 192H22A12 12 0 0 1 10 180ZM56 71V125L101 98Z"/><path d="M177 66V11L148 47H190" fill="none" stroke="${c}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'E',font:'PJ',ls:'-.045em',ana:'#00B5A5',koyu:'#06282B',vurgu:'#009688',acik:'#E6F8F6',kv:'#2FE0CF',boy:1,
 m:(c,v)=>`<path d="M22 66V42A20 20 0 0 1 42 22H66M134 22H158A20 20 0 0 1 178 42V66M178 134V158A20 20 0 0 1 158 178H134M66 178H42A20 20 0 0 1 22 158V134" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round"/><path d="M80 146V58H106A27 27 0 0 1 106 112H80" fill="none" stroke="${c}" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/><circle cx="128" cy="143" r="14" fill="${v}"/>`},
{id:'F',font:'Urb',ls:'-.03em',ana:'#5B21F5',koyu:'#1B0B45',vurgu:'#5B21F5',acik:'#F1ECFF',kv:'#FFB38A',boy:1.05,
 m:(c,v)=>[[18,22,156],[62,66,82],[106,66,82]].map(([x,y,h])=>`<rect x="${x}" y="${y}" width="32" height="${h}" rx="16" fill="${c}"/>`).join('')+`<rect x="150" y="22" width="32" height="156" rx="16" fill="${v}"/>`},
{id:'G',font:'Unb',ls:'-.02em',ana:'#D4FF3A',koyu:'#111111',vurgu:'#111111',acik:'#F4F4F0',kv:'#D4FF3A',boy:.8,
 m:(c)=>`<defs><mask id="n"><rect width="200" height="200" fill="#fff"/><path d="M122 118V42L70 95H144" fill="none" stroke="#000" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/></mask></defs><path mask="url(#n)" fill="${c}" d="M26 26A18 18 0 0 1 44 8H110A70 70 0 0 1 110 148H76V178A14 14 0 0 1 62 192H40A14 14 0 0 1 26 178Z"/>`},
{id:'H',font:'Unb',ls:'-.02em',ana:'#D4FF3A',koyu:'#111111',vurgu:'#111111',acik:'#F4F4F0',kv:'#D4FF3A',boy:.8,
 m:(c)=>`<path d="M36 186V88H176M144 88V16L70 88M144 88V104A42 42 0 0 1 102 146H36" fill="none" stroke="${c}" stroke-width="21" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'H1',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#8FA0FF',
 m:(c)=>`<path d="M38 186V80H174M144 80V16L76 80M144 80V112A38 38 0 0 1 106 150H38" fill="none" stroke="${c}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'H2',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#8FA0FF',
 m:(c)=>`<path transform="translate(16 0) skewX(-8)" d="M50 190V82H186M146 82V14L78 82M146 82V146H50" fill="none" stroke="${c}" stroke-width="23" stroke-linejoin="miter" stroke-miterlimit="1.5"/>`},
{id:'H3',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#7FD6FF',
 m:(c,v)=>`<path d="M38 186V80H84M144 104V112A38 38 0 0 1 106 150H38" fill="none" stroke="${c}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="M144 112V16L76 80H174" fill="none" stroke="${v}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'J',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#fff',tek:1,
 m:(c)=>`<path d="M34 186V96L140 16V104A46 46 0 0 1 94 150H34M34 96H174" fill="none" stroke="${c}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'K',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#fff',tek:1,
 m:(c)=>`<path d="M22 172V28H56A36 36 0 0 1 56 100H22M56 100H180M146 172V28L88 100" fill="none" stroke="${c}" stroke-width="23" stroke-linejoin="round" stroke-linecap="round"/>`},
{id:'L',font:'Sora',ls:'-.045em',ana:'#1F3BFF',koyu:'#0A0F2C',vurgu:'#1F3BFF',acik:'#EEF1FF',boy:1,kv:'#fff',tek:1,
 m:(c)=>`<mask id="l"><rect width="220" height="200" fill="#fff"/><path d="M124 170V42L64 100H200" fill="none" stroke="#000" stroke-width="16" stroke-linejoin="round"/></mask><path mask="url(#l)" fill="${c}" d="M24 26A18 18 0 0 1 42 8H108A72 72 0 0 1 108 152H76V178A14 14 0 0 1 62 192H38A14 14 0 0 1 24 178Z"/>`}];
const svg=(l,s,...c)=>`<svg width="${s}" height="${s}" viewBox="0 0 200 200">${l.m(...c)}</svg>`;
const lime='#C6F24E';
const renk={A:{ac:['#1F3BFF'],ko:['#fff']},B:{ac:['#0B3D2E','#5DB51C'],ko:['#fff',lime]},C:{ac:['#FF2E4C',0,'#fff'],ko:['#fff',0,'#FF2E4C']},D:{ac:['#111'],ko:['#111']},G:{ac:['#111'],ko:['#111']},H:{ac:['#111'],ko:['#111']},H1:{ac:['#1F3BFF'],ko:['#fff']},H2:{ac:['#1F3BFF'],ko:['#fff']},J:{ac:['#1F3BFF'],ko:['#fff']},K:{ac:['#1F3BFF'],ko:['#fff']},L:{ac:['#1F3BFF'],ko:['#fff']},H3:{ac:['#0A0F2C','#1F3BFF'],ko:['#fff','#7FD6FF']},E:{ac:['#06282B','#FF4D3D'],ko:['#fff','#FF4D3D']},F:{ac:['#5B21F5','#FF8A4C'],ko:['#fff','#FFB38A']}};
const yazi=(l,s,c,v)=>`<span style="font:${l.id=='C'?400:700} ${s}px ${l.font};letter-spacing:${l.ls};color:${c};line-height:1">Media<span style="color:${v}">4P</span></span>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2,viewport:{width:1200,height:1200}});
for(const l of L.filter(l=>!process.argv[3]||process.argv[3].split(',').includes(l.id))){const r=renk[l.id],kv=l.kv?l.kv:l.id=='B'?lime:l.id=='A'?'#8FA0FF':'#FF2E4C',km='DGH'.includes(l.id)?['#D4FF3A']:l.id=='C'?['#FF2E4C',0,'#fff']:r.ko;
await p.setContent(`<style>${css}*{box-sizing:border-box}body{margin:0;width:1200px;height:1200px;display:grid;grid-template:600px 300px 300px/600px 600px}div{display:flex;align-items:center;justify-content:center;gap:22px}</style>
<div style="background:${l.ana}">${svg(l,400,...r.ko)}</div>
<div style="background:#fff">${svg(l,340,...r.ac)}</div>
<div style="background:#fff;grid-column:1/3">${svg(l,170,...r.ac)}${yazi(l,136*(l.boy||1),l.tek?l.vurgu:l.koyu,l.vurgu)}</div>
<div style="background:${l.koyu}">${svg(l,96,...km)}${yazi(l,76*(l.boy||1),'#fff',kv)}</div>
<div style="background:${l.acik};gap:36px">${[170,84,40].map(s=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:${l.ana}">${svg(l,s*.66,...r.ko)}</div>`).join('')}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
await p.screenshot({path:`logo-${l.id}.png`});
if(l.id!='C')fs.writeFileSync(`simge-${l.id}.svg`,svg(l,200,...r.ac).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));}
await b.close()})()
