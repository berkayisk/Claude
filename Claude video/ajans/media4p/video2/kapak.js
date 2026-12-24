// node kapak.js <fontsource node_modules> : Reels kapağı 1080x1920 (2x)
const {chromium}=require('playwright'),fs=require('fs');const f=process.argv[2]+'/@fontsource/sora/files/';
const font=[[700,''],[400,'']].flatMap(([w])=>['latin','latin-ext'].map((x,i)=>`@font-face{font-family:Sora;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(f+`sora-${x}-${w}-normal.woff2`).toString('base64')});unicode-range:${i?'U+0100-0130,U+0132-02BA,U+1E00-1E9F':'U+0000-00FF,U+0131,U+2000-206F,U+2190-21FF'}}`)).join('');
const cizim=()=>{const F=1500,T=.9;
 return [`<rect width="1080" height="1920" fill="${K.mercan}"/><circle cx="540" cy="1180" r="520" fill="#F28670"/><rect y="${F-20}" width="1080" height="460" fill="#C9553F"/>
 <text x="90" y="430" font-size="100" fill="#fff">Müşteri sizi</text><rect x="66" y="478" width="${gen('kapandı',148)+48}" height="184" rx="34" fill="${K.koyu}"/><text x="90" y="616" font-size="148" fill="#fff">kapandı</text><text x="90" y="780" font-size="112" fill="#fff">sandı.</text>`
 +dukkan(700,F-20,1.36,{t1:K.petrol})+kepenk(700,F-20,1.36,1).replace(K.mercan,K.sari).replace('fill="#fff">KAPALI','fill="'+K.koyu+'">KAPALI')+R(270,F+60,1.02,T,{...MUS,goz:'saskin',agiz:'o',bak:[1,-.1],egim:-5,sag:[150,-330],dr:1,sagOnde:true})+tel(424,1215,1.05,8)+`<text x="90" y="1640" font-size="38" fill="#fff">@media4p</text>`]};
(async()=>{const B=await chromium.launch(),p=await B.newPage({deviceScaleFactor:2,viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));
await p.setContent(`<meta charset=utf8><style>${font}body{margin:0}svg{display:block}text{font-family:Sora;font-weight:700}</style><svg id="v" width="1080" height="1920"></svg>`);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/../karakter/robot.js','utf8')});await p.addScriptTag({content:`const Z=${fs.readFileSync(__dirname+'/ses/zaman.json','utf8')};`+fs.readFileSync(__dirname+'/../video1/sahne.js','utf8')+fs.readFileSync(__dirname+'/sahne2.js','utf8')});
await p.evaluate(()=>Promise.all(['700','400'].flatMap(w=>['Az','ığşİ'].map(x=>document.fonts.load(w+' 80px Sora',x)))));
const n=await p.evaluate(`window.SL=(${cizim})();SL.length`);for(let i=0;i<n;i++){await p.evaluate(i=>{document.getElementById('v').innerHTML=SL[i]},i);await p.waitForTimeout(60);await p.screenshot({path:'kapak-reels-2.png'})}await B.close()})()
