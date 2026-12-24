// node kapak.js <fontsource node_modules> : Reels kapağı 1080x1920 (2x)
const {chromium}=require('playwright'),fs=require('fs');const f=process.argv[2]+'/@fontsource/sora/files/';
const font=[[700,''],[400,'']].flatMap(([w])=>['latin','latin-ext'].map((x,i)=>`@font-face{font-family:Sora;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(f+`sora-${x}-${w}-normal.woff2`).toString('base64')});unicode-range:${i?'U+0100-0130,U+0132-02BA,U+1E00-1E9F':'U+0000-00FF,U+0131,U+2000-206F,U+2190-21FF'}}`)).join('');
const cizim=()=>{const F=1500,T=.9,w=(t,z)=>gen(t,z);
 const isin=[...Array(12)].map((_,i)=>`<path d="M540 1150L${540+1900*Math.cos(i*.5236+.1)} ${1150+1900*Math.sin(i*.5236+.1)}L${540+1900*Math.cos(i*.5236+.34)} ${1150+1900*Math.sin(i*.5236+.34)}Z" fill="#FFC263"/>`).join('');
 return [`<rect width="1080" height="1920" fill="${K.sari}"/>${isin}<rect y="${F-20}" width="1080" height="460" fill="#E09A35"/>
 <text x="90" y="420" font-size="104" fill="${K.koyu}">Az önce bir</text><text x="90" y="546" font-size="136" fill="${K.koyu}">müşteri</text><rect x="66" y="584" width="${w('kaybettiniz.',132)+48}" height="164" rx="34" fill="${K.petrol}"/><text x="90" y="706" font-size="132" fill="#fff">kaybettiniz.</text>`
 +dukkan(285,F-20,1.02,{kapi:1})+R(400,F+20,1.0,T,{...SAHIP,goz:'saskin',agiz:'o',bak:[1,0],egim:4,sol:[-185,-425],dl:-1,elSol:'acik',sag:[190,-420],dr:1,elSag:'acik'})+R(850,F+70,1.12,T,{...MUS,g:'e',yur:.12,bak:[1,0],egim:5,agiz:'tebessum'})
 +`<g stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9"><path d="M650 1130h-54M640 1200h-80M650 1270h-54"/></g><text x="90" y="1640" font-size="38" fill="${K.koyu}">@media4p</text>`]};
(async()=>{const B=await chromium.launch(),p=await B.newPage({deviceScaleFactor:2,viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));
await p.setContent(`<meta charset=utf8><style>${font}body{margin:0}svg{display:block}text{font-family:Sora;font-weight:700}</style><svg id="v" width="1080" height="1920"></svg>`);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/../karakter/robot.js','utf8')});await p.addScriptTag({content:`const Z=${fs.readFileSync(__dirname+'/ses/zaman.json','utf8')};`+fs.readFileSync(__dirname+'/sahne.js','utf8')});
await p.evaluate(()=>Promise.all(['700','400'].flatMap(w=>['Az','ığşİ'].map(x=>document.fonts.load(w+' 80px Sora',x)))));
const n=await p.evaluate(`window.SL=(${cizim})();SL.length`);for(let i=0;i<n;i++){await p.evaluate(i=>{document.getElementById('v').innerHTML=SL[i]},i);await p.waitForTimeout(60);await p.screenshot({path:'kapak-reels-1.png'})}await B.close()})()
