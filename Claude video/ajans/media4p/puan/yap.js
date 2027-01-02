// node yap.js -> onizleme/index.html (sunucusuz), yayin/index.html (AYAR.sunucu doluysa), yayin/sunucu.gs
const fs=require('fs'),p=f=>__dirname+'/'+f,o=f=>fs.readFileSync(p(f),'utf8');
const AYAR=JSON.parse(o('ayar.json')),koy=(s,a)=>Object.entries(a).reduce((x,[k,v])=>x.split('/*'+k+'*/').join(v),s);
const ort=o('ortak.js'),s=u=>koy(o('sayfa.kaynak.html'),{ROBOT:o('../karakter/robot.js'),METINLER:o('metinler.html'),ORTAK:ort,SUNUCU:u,UNVAN:AYAR.unvan||'Media4P (unvan ve adres yayından önce eklenecek)',ILETISIM:AYAR.iletisim||'(e-posta yayından önce eklenecek)'});
for(const d of['onizleme','yayin'])fs.mkdirSync(p(d),{recursive:true});
fs.writeFileSync(p('onizleme/index.html'),s(''));fs.writeFileSync(p('yayin/sunucu.gs'),koy(o('sunucu.kaynak.gs'),{ORTAK:ort,SURUM:AYAR.surum}));
if(AYAR.sunucu&&AYAR.unvan&&AYAR.iletisim){fs.writeFileSync(p('yayin/index.html'),s(AYAR.sunucu));console.log('yayın hazır')}else console.log('önizleme hazır; yayın için ayar.json: sunucu, unvan, iletisim');
