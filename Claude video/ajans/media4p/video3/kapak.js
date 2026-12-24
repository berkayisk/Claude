// node kapak.js <fontsource node_modules> : Reels kapağı 1080x1920 (2x)
const {chromium}=require('playwright'),fs=require('fs');const f=process.argv[2]+'/@fontsource/sora/files/';
const font=[[700,''],[400,'']].flatMap(([w])=>['latin','latin-ext'].map((x,i)=>`@font-face{font-family:Sora;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(f+`sora-${x}-${w}-normal.woff2`).toString('base64')});unicode-range:${i?'U+0100-0130,U+0132-02BA,U+1E00-1E9F':'U+0000-00FF,U+0131,U+2000-206F,U+2190-21FF'}}`)).join('');
const cizim=()=>{const F=1500,T=.9;
 return [`<rect width="1080" height="1920" fill="${K.mavi}"/><circle cx="540" cy="1180" r="520" fill="#3AA0B6"/><rect y="${F-20}" width="1080" height="460" fill="#1F7488"/>
 <text x="90" y="430" font-size="100" fill="#fff">Instagram'a</text><rect x="66" y="478" width="${gen('bizim yeğen',132)+48}" height="172" rx="34" fill="${K.sari}"/><text x="90" y="604" font-size="132" fill="${K.koyu}">bizim yeğen</text><text x="90" y="780" font-size="112" fill="#fff">bakıyor.</text>`
 +R(330,F+20,1.05,T,{...SAHIP,goz:'mutlu',agiz:'gulus',egim:-3,sag:[195,-300],dr:1,elSag:'acik'})+R(790,F+60,.98,T,{...YEG,goz:'mutlu',agiz:'gulus',sapka:K.sari,sol:[-185,-430],dl:-1,elSol:'acik',sag:[120,-300],dr:1,sagOnde:true})+tel(910,1235,1.1,10)+`<text x="90" y="1640" font-size="38" fill="#fff">@media4p</text>`]};
(async()=>{const B=await chromium.launch(),p=await B.newPage({deviceScaleFactor:2,viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));
await p.setContent(`<meta charset=utf8><style>${font}body{margin:0}svg{display:block}text{font-family:Sora;font-weight:700}</style><svg id="v" width="1080" height="1920"></svg>`);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/../karakter/robot.js','utf8')});await p.addScriptTag({content:`const Z=${fs.readFileSync(__dirname+'/ses/zaman.json','utf8')};`+fs.readFileSync(__dirname+'/../video1/sahne.js','utf8')+fs.readFileSync(__dirname+'/sahne3.js','utf8')});
await p.evaluate(()=>Promise.all(['700','400'].flatMap(w=>['Az','ığşİ'].map(x=>document.fonts.load(w+' 80px Sora',x)))));
const n=await p.evaluate(`window.SL=(${cizim})();SL.length`);for(let i=0;i<n;i++){await p.evaluate(i=>{document.getElementById('v').innerHTML=SL[i]},i);await p.waitForTimeout(60);await p.screenshot({path:'kapak-reels-3.png'})}await B.close()})()
