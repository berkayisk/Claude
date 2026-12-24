// node render.js <fontsource> dene <t1,t2..> <cikti> | node render.js <fontsource> tam <klasör> <parça> <toplam parça>
const {chromium}=require('playwright'),fs=require('fs');const [,,F,is,a,b,c]=process.argv,f=F+'/@fontsource/sora/files/';
const font=['sora-latin-700-normal.woff2','sora-latin-ext-700-normal.woff2'].map((x,i)=>`@font-face{font-family:Sora;font-weight:700;src:url(data:font/woff2;base64,${fs.readFileSync(f+x).toString('base64')});unicode-range:${i?'U+0100-0130,U+0132-02BA,U+1E00-1E9F,U+20A0-20CF':'U+0000-00FF,U+0131,U+2000-206F'}}`).join('');
(async()=>{const B=await chromium.launch(),p=await B.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));
await p.setContent(`<meta charset=utf8><style>${font}body{margin:0;background:#0E4D5E}svg{display:block}text{font-family:Sora;font-weight:700}</style><svg id="v" width="1080" height="1920"></svg><i style="font:700 10px Sora">aığŞ</i>`);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/../karakter/robot.js','utf8')});await p.addScriptTag({content:`const Z=${fs.readFileSync(__dirname+'/ses/zaman.json','utf8')};`+fs.readFileSync(__dirname+'/../video1/sahne.js','utf8')+fs.readFileSync(__dirname+'/sahne2.js','utf8')});
await p.evaluate(()=>Promise.all([document.fonts.load('700 80px Sora','Az'),document.fonts.load('700 80px Sora','ığşİ')]));
const cek=async(t,y)=>{await p.evaluate(t=>{document.getElementById('v').innerHTML=kare(t)},t);await p.screenshot({path:y,type:'jpeg',quality:95,clip:{x:0,y:0,width:1080,height:1920}})};
if(is=='dene'){let i=0;for(const t of a.split(','))await cek(+t,`${b}_${String(i++).padStart(2,'0')}.jpg`)}
else{fs.mkdirSync(a,{recursive:true});const N=Math.round((await p.evaluate(()=>SONSAN))*30);for(let i=0;i<N;i++)if(Math.floor(i/(N/c))==b)await cek(i/30,`${a}/${String(i).padStart(4,'0')}.jpg`)}
await B.close()})()
