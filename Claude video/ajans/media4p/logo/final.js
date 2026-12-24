// PNG'ler, profil, video kosesi ve animasyon kareleri: node final.js png | node final.js anim <dikey|kare|seffaf> <kareler/>
const {chromium}=require('playwright'),fs=require('fs');const q=JSON.parse(fs.readFileSync('final/parcalar.json'));const C='#0E4D5E';
(async()=>{const b=await chromium.launch();const [,,is,tur,dir]=process.argv;
const cek=async(w,h,html,path,seffaf)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>body{margin:0}svg{display:block}</style>`+html);await p.screenshot({path,omitBackground:seffaf});await p.close()};
if(is=='png'){
 for(const n of ['petrol','beyaz','siyah']){const s=a=>fs.readFileSync(`final/${a}-${n}.svg`,'utf8');
  const h=Math.round(2400*184/q.W);await cek(2400,h,s('logo').replace('<svg',`<svg width="2400" height="${h}"`),`final/logo-${n}.png`,true);
  await cek(1356,1600,s('simge').replace('<svg','<svg width="1356" height="1600"'),`final/simge-${n}.png`,true)}
 // daire icinde optik ortalama icin simge biraz saga
 await cek(1080,1080,`<div style="background:${C};width:1080px;height:1080px"><svg width="1080" height="1080" viewBox="-67 -65 330 330"><path fill="#fff" d="${q.kucuk}"/></svg></div>`,'final/profil-instagram.png');
 const kose=`<path fill="#fff" d="${q.kucuk}"/>`;
 await cek(1080,1920,`<svg width="1080" height="1920" style="filter:drop-shadow(0 2px 8px #0007)"><g opacity=".9" transform="translate(60 262) scale(.56) translate(-24 -8)">${kose}</g></svg>`,'final/video-kosesi-1080x1920.png',true);
}else{
 const [w,h]=tur=='kare'?[1080,1080]:[1080,1920],p=await b.newPage({viewport:{width:w,height:h}}),yo=.98*560/q.yw;
 await p.setContent(`<style>body{margin:0;${tur=='seffaf'?'':'background:'+C}}</style><svg width="${w}" height="${h}"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="-60" width="260" height="320"><rect x="0" y="-60" width="260" height="320" fill="#fff"/><path id="c" d="${q.D}" fill="none" stroke="#000" stroke-width="16" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 2"/></mask><clipPath id="k"><rect x="-20" y="-12" width="${q.yw+40}" height="${q.yh+24}"/></clipPath></defs>
 <g id="s"><path mask="url(#m)" fill="#fff" d="${q.P}"/></g><g id="y" transform="translate(${w/2-280*.98} ${h/2+170}) scale(${yo})" clip-path="url(#k)"><path id="t" fill="#fff" d="${q.yazi}"/></g></svg>`);
 fs.mkdirSync(dir,{recursive:true});
 for(let i=0;i<84;i++){const t=i/30;await p.evaluate(([t,w,h,yh])=>{const c=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),io=x=>x<.5?4*x**3:1-(2-2*x)**3/2,o=x=>1-(1-x)**4,geri=x=>x<=0?0:1+2.2*(x-1)**3+1.2*(x-1)**2;
  const g=Math.max(0,geri(c(.05,.5))),kes=io(c(.45,1.1)),kay=io(c(1.05,1.5)),k=2.9-.75*kay;
  s.setAttribute('transform',`translate(${w/2} ${h/2-120*kay}) scale(${k*g}) translate(-102 -100)`);
  document.getElementById('c').style.strokeDashoffset=1-kes;document.getElementById('c').style.visibility=kes>0?'visible':'hidden';
  document.getElementById('t').setAttribute('transform',`translate(0 ${(1-o(c(1.25,1.75)))*(yh+30)})`)},[t,w,h,q.yh]);
  await p.screenshot({path:`${dir}/${String(i).padStart(3,'0')}.png`,omitBackground:tur=='seffaf'})}
}await b.close()})()
