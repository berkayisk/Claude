// Media4P robotları: robot({g:'e'|'k', ...poz}) -> SVG grubu. Ayak tabanı (0,0), boy ~620. Tarayıcıda ve Node'da çalışır.
(function(R){
const P={e:{a:'#2F93A9',ag:'#1F7488',b:'#F4FBFB',bg:'#CFE3E6',v:'#FFB84D',goz:'#A6F4FF'},k:{a:'#FFF7EA',ag:'#EADBC2',b:'#FFB84D',bg:'#E5982C',v:'#2F93A9',goz:'#FFE3AE'}},EK='#072A34',EKLEM='#0B3A47';
let n=0;const f=v=>(+v).toFixed(1);
const boru=(a,b,c,w,r)=>`<path d="M${f(a[0])} ${f(a[1])}Q${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linecap="round"/>`;
function dirsek(o,h,l,y){const dx=h[0]-o[0],dy=h[1]-o[1],d=Math.min(Math.hypot(dx,dy),2*l-1)||1,k=Math.sqrt(l*l-d*d/4),D=Math.hypot(dx,dy)||1;return[o[0]+dx/2-dy/D*k*y,o[1]+dy/2+dx/D*k*y]}
function el(h,aci,tip,c,s){ // s: baş parmak yönü
 const t=(x,y,a,l,w)=>`<path d="M${x} ${y}l${f(Math.cos(a)*l)} ${f(Math.sin(a)*l)}" stroke="${c.b}" stroke-width="${w}" stroke-linecap="round"/>`;let p='';
 if(tip=='acik')p=t(6,-10,-.42,24,14)+t(10,0,0,28,14)+t(6,10,.42,24,14)+t(-4,14*s,1.35*s,18,14);
 else if(tip=='isaret')p=t(8,-6*s,0,38,14)+t(-2,14*s,1.2*s,12,14);
 else if(tip=='onay'){aci=0;p=t(-6,-8,-1.5,34,16)}
 else p=t(-2,13*s,1.1*s,10,14);
 return `<g transform="translate(${f(h[0])} ${f(h[1])}) rotate(${f(aci*180/Math.PI)})">${p}<circle r="21" fill="${c.b}"/><path d="M-19 9A21 21 0 0 0 19 9A24 24 0 0 1 -19 9" fill="${c.bg}"/></g>`}
function goz(x,y,m,c,g,s,kap){let q='';const L=(d,w=11)=>`<path d="${d}" fill="none" stroke="${c.goz}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(m=='mutlu')q=L('M-17 7Q0 -19 17 7');else if(m=='kapali'||kap)q=L('M-16 2Q0 11 16 2',10);else if(m=='uzgun')q=`<ellipse rx="12" ry="16" cy="4" fill="${c.goz}"/>`+L(`M${-17*s} -27L${15*s} -15`,8);
 else if(m=='saskin')q=`<circle r="21" fill="${c.goz}"/><circle r="8" fill="${EK}"/>`;else if(m=='kizgin')q=`<ellipse rx="13" ry="14" cy="5" fill="${c.goz}"/>`+L(`M${-17*s} -11L${15*s} -22`,8);
 else q=`<rect x="-13" y="-20" width="26" height="40" rx="13" fill="${c.goz}"/>`;
 if(g=='k'&&m!='kizgin'&&m!='uzgun')q+=(m=='mutlu'||m=='kapali'||kap)?L(`M${18*s} ${m=='mutlu'?7:2}l${9*s} ${m=='mutlu'?-6:4}`,6):L(`M${14*s} -17l${10*s} -8M${18*s} -6l${11*s} -3`,6);
 return `<g transform="translate(${f(x)} ${f(y)})">${q}</g>`}
function agiz(m,ac,c){const L=d=>`<path d="${d}" fill="none" stroke="${c.goz}" stroke-width="8" stroke-linecap="round"/>`;
 if(ac>.05)return `<rect x="${f(-17+ac*3)}" y="${f(-4-ac*7)}" width="${f(34-ac*6)}" height="${f(8+ac*16)}" rx="${f(4+ac*8)}" fill="${c.goz}"/>`;
 return m=='gulus'?`<path d="M-20 -6H20A20 20 0 0 1 -20 -6Z" fill="${c.goz}"/>`:m=='o'?`<ellipse rx="9" ry="12" fill="${c.goz}"/>`:m=='uzgun'?L('M-16 6Q0 -10 16 6'):m=='duz'?L('M-14 0H14'):L('M-17 -4Q0 11 17 -4')}
R.robot=function(o){o=Object.assign({g:'e',goz:'normal',agiz:'tebessum',ac:0,egim:0,bak:[0,0],govde:0,kirp:false,cok:0,anten:0,golge:true,logo:true,yur:null},o);
 const c=Object.assign({},P[o.g],o.renk),E=o.g=='e',id='r'+(++n),cy=o.cok; // cok: çömelme px
 const om=E?92:74,oy=-322+cy,l=E?84:80;const sl=[-om,oy],sr=[om,oy];
 const hl=o.sol||[-om-38,-180+cy],hr=o.sag||[om+38,-180+cy];const kl=dirsek(sl,hl,l,o.dl||1),kr=dirsek(sr,hr,l,o.dr||-1);
 const bukum=(s,k,h)=>[2*k[0]-(s[0]+h[0])/2,2*k[1]-(s[1]+h[1])/2];
 const kol=(s,k,h,t,sy)=>boru(s,bukum(s,k,h),h,E?30:25,c.ag)+boru(s,bukum(s,k,h),h,E?18:14,c.a)+el(h,Math.atan2(h[1]-k[1],h[0]-k[0]),t||'yumruk',c,sy);
 const kolL=`<circle cx="${sl[0]}" cy="${sl[1]}" r="${E?28:23}" fill="${c.b}"/>`+kol(sl,kl,hl,o.elSol,1),kolR=`<circle cx="${sr[0]}" cy="${sr[1]}" r="${E?28:23}" fill="${c.b}"/>`+kol(sr,kr,hr,o.elSag,-1);
 const bx=E?46:34,ayak=(x,s)=>{const ph=o.yur==null?0:Math.sin(o.yur*6.283+(s>0?3.1416:0)),up=o.yur==null?0:Math.max(0,ph)*26,fx=o.yur==null?0:Math.cos(o.yur*6.283+(s>0?3.1416:0))*16;return `${boru([x,-165+cy],[x+s*(4+cy*.5),-90+cy/2-up/2],[x+fx,-34-up],E?32:26,EKLEM)}<path d="M${x-32} 0V-22A28 28 0 0 1 ${x-4} -50H${x+4}A28 28 0 0 1 ${x+32} -22V0Z" transform="translate(${f(s*6+fx)} ${f(-up)})" fill="${c.b}"/><rect x="${f(x-34+s*6+fx)}" y="${f(-12-up)}" width="68" height="12" rx="6" fill="${c.bg}"/>`};
 const gv=E?'M-62 -366H62A38 38 0 0 1 100 -328V-200A52 52 0 0 1 48 -148H-48A52 52 0 0 1 -100 -200V-328A38 38 0 0 1 -62 -366Z':'M-42 -362H42A36 36 0 0 1 78 -326Q74 -270 104 -186A30 30 0 0 1 76 -148H-76A30 30 0 0 1 -104 -186Q-74 -270 -78 -326A36 36 0 0 1 -42 -362Z';
 const logo='M24 26A18 18 0 0 1 42 8H108A72 72 0 0 1 108 152H76V178A14 14 0 0 1 62 192H38A14 14 0 0 1 24 178Z';
 const kafa=E?'M-72 -92H72A50 50 0 0 1 122 -42V42A50 50 0 0 1 72 92H-72A50 50 0 0 1 -122 42V-42A50 50 0 0 1 -72 -92Z':'M0 -102C78 -102 116 -62 116 0S78 94 0 94S-116 62 -116 0S-78 -102 0 -102Z';
 const [ex,ey]=[o.bak[0]*14,o.bak[1]*10],a=o.anten;
 const arka=E?(o.sapka?'':`<path d="M0 -90Q${a*8} -118 ${a*22} -134" stroke="${EKLEM}" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="${a*22}" cy="-144" r="19" fill="${c.v}"/><circle cx="${a*22-6}" cy="-150" r="5" fill="#fff" opacity=".7"/>`)+`<rect x="-142" y="-34" width="40" height="68" rx="16" fill="${c.b}"/><rect x="102" y="-34" width="40" height="68" rx="16" fill="${c.b}"/>`
  :`<path d="M84 -62C${150+a*10} -100 ${176+a*18} -34 ${158+a*26} 34" stroke="${c.bg}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M84 -66C${146+a*10} -100 ${170+a*18} -34 ${153+a*26} 30" stroke="${c.b}" stroke-width="28" stroke-linecap="round" fill="none"/><circle cx="100" cy="-62" r="22" fill="${c.v}"/>`;
 const on=E?'':`<path d="M-108 -28C-104 -84 -58 -104 0 -104C62 -104 102 -84 108 -34C76 -40 34 -52 6 -78C-22 -48 -66 -32 -108 -28Z" fill="${c.b}"/><circle cx="-116" cy="8" r="24" fill="${c.v}"/><circle cx="-116" cy="8" r="11" fill="${c.a}"/><circle cx="116" cy="8" r="24" fill="${c.v}"/><circle cx="116" cy="8" r="11" fill="${c.a}"/>`;
 const ekran=E?`<rect x="-94" y="-62" width="188" height="122" rx="40" fill="${EK}"/><path d="M-54 -62H-14L-70 54A40 40 0 0 1 -94 20V-22A40 40 0 0 1 -54 -62Z" fill="#fff" opacity=".06"/>`:`<rect x="-88" y="-50" width="176" height="114" rx="50" fill="${EK}"/>`;
 const yanak=E?'':`<ellipse cx="-62" cy="34" rx="13" ry="8" fill="#FF8F6B" opacity=".75"/><ellipse cx="62" cy="34" rx="13" ry="8" fill="#FF8F6B" opacity=".75"/>`;
 return `<g>${o.golge?`<ellipse cx="0" cy="2" rx="${E?122:112}" ry="15" fill="#04222B" opacity=".22"/>`:''}${ayak(-bx,-1)}${ayak(bx,1)}
 <g transform="rotate(${f(o.govde)} 0 -150)">${o.solOnde?'':kolL}${o.sagOnde?'':kolR}
 <rect x="-24" y="${-398+cy}" width="48" height="50" rx="14" fill="${EKLEM}"/>
 <g transform="translate(0 ${cy})"><clipPath id="${id}g"><path d="${gv}"/></clipPath><path d="${gv}" fill="${c.a}"/><g clip-path="url(#${id}g)"><path d="M60 -380H130V-130H-110V-172Q60 -160 60 -380Z" fill="${c.ag}"/>${E?`<rect x="-110" y="-186" width="220" height="14" fill="${c.b}"/>`:`<path d="M-120 -186Q0 -168 120 -186V-140H-120Z" fill="${c.b}"/>`}</g>
 ${o.onluk?`<path d="M-50 -330H50L62 -262H84V-172A16 16 0 0 1 68 -156H-68A16 16 0 0 1 -84 -172V-262H-62Z" fill="${o.onluk}"/><rect x="-34" y="-236" width="68" height="44" rx="10" fill="#04222B" opacity=".18"/>`:''}${!o.logo?'</g>':`<mask id="${id}m"><rect width="220" height="200" fill="#fff"/><path d="M124 170V42L64 100H200" fill="none" stroke="#000" stroke-width="21" stroke-linejoin="round"/></mask><path transform="translate(-31 -308) scale(.33)" mask="url(#${id}m)" fill="${E?'#fff':'#0E4D5E'}" d="${logo}"/></g>`}
 <g transform="translate(0 ${-470+cy}) rotate(${f(o.egim)} 0 80)">${arka}<clipPath id="${id}k"><path d="${kafa}"/></clipPath><path d="${kafa}" fill="${c.a}"/><g clip-path="url(#${id}k)"><path d="M70 -110H140V110H-130V62Q90 84 70 -110Z" fill="${c.ag}"/></g>${on}${o.sapka?`<path d="M-104 -70C-100 -130 -50 -146 0 -146S100 -130 104 -70Z" fill="${o.sapka}"/><rect x="-128" y="-82" width="190" height="24" rx="12" fill="${o.sapka}"/><rect x="-128" y="-82" width="232" height="14" rx="7" fill="#04222B" opacity=".18"/>`:''}${ekran}
 <g transform="translate(${f(ex)} ${f(ey)})">${yanak}${goz(-42,-10,o.gozSol||o.goz,c,o.g,-1,o.kirp)}${goz(42,-10,o.gozSag||o.goz,c,o.g,1,o.kirp)}<g transform="translate(0 30)">${agiz(o.agiz,o.ac,c)}</g></g></g>
 ${o.solOnde?kolL:''}${o.sagOnde?kolR:''}</g></g>`};
})(typeof window!='undefined'?window:module.exports);
