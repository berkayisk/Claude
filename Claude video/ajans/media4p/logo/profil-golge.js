// Derinlikli profil resmi: node profil-golge.js <onizleme.png>
const {chromium}=require('playwright'),fs=require('fs');const q=JSON.parse(fs.readFileSync('final/parcalar.json'));
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2,viewport:{width:1080,height:1080}});
await p.setContent(`<style>body{margin:0}</style><svg style="display:block" width="1080" height="1080" viewBox="-67 -65 330 330"><defs>
<filter id="g" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="3" dy="5" stdDeviation="3.2" flood-color="#03212A" flood-opacity=".42"/></filter></defs>
<rect x="-67" y="-65" width="330" height="330" fill="#0E4D5E"/><path fill="#03212A" filter="url(#g)" d="${q.kucuk}"/><path fill="#fff" d="${q.kucuk}"/></svg>`);
await p.screenshot({path:'final/profil-instagram-golgeli.png'});
const i=f=>'data:image/png;base64,'+fs.readFileSync('final/'+f).toString('base64');
await p.setViewportSize({width:1100,height:500});
await p.setContent(`<body style="margin:0;height:500px;background:#fff;display:flex;gap:30px;align-items:center;justify-content:center">${['profil-instagram.png','profil-instagram-golgeli.png'].map(f=>[360,110,40].map(s=>`<img src="${i(f)}" style="width:${s}px;border-radius:50%">`).slice(f.includes('golge')?0:1).join('')).join('')}`);
await p.screenshot({path:process.argv[2]});await b.close()})()
