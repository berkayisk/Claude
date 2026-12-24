// Derinlikli profil resmi: node profil-golge.js <onizleme.png>
const {chromium}=require('playwright'),fs=require('fs');const q=JSON.parse(fs.readFileSync('final/parcalar.json'));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});
await p.setContent(`<style>body{margin:0}</style><svg style="display:block" width="1080" height="1080" viewBox="-67 -65 330 330"><defs>
<radialGradient id="z" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#166A7F"/><stop offset=".55" stop-color="#0E4D5E"/><stop offset="1" stop-color="#093A48"/></radialGradient>
<linearGradient id="y" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E3EDF0"/></linearGradient>
<filter id="g" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-color="#03212A" flood-opacity=".4"/><feDropShadow dx="4" dy="8" stdDeviation="8" flood-color="#03212A" flood-opacity=".38"/></filter></defs>
<rect x="-67" y="-65" width="330" height="330" fill="url(#z)"/><path fill="url(#y)" filter="url(#g)" d="${q.kucuk}"/></svg>`);
await p.screenshot({path:'final/profil-instagram-golgeli.png'});
const i=f=>'data:image/png;base64,'+fs.readFileSync('final/'+f).toString('base64');
await p.setViewportSize({width:1100,height:500});
await p.setContent(`<body style="margin:0;height:500px;background:#fff;display:flex;gap:30px;align-items:center;justify-content:center">${['profil-instagram.png','profil-instagram-golgeli.png'].map(f=>[360,110,40].map(s=>`<img src="${i(f)}" style="width:${s}px;border-radius:50%">`).slice(f.includes('golge')?0:1).join('')).join('')}`);
await p.screenshot({path:process.argv[2]});await b.close()})()
