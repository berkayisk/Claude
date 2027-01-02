// node dene.js <ekran klasörü>: sunucu kurallarını sahte Google servisleriyle, sayfayı gerçek tarayıcıyla dener.
const fs=require('fs'),vm=require('vm'),A=require('assert'),{chromium}=require('playwright'),D=process.argv[2];
const gs=fs.readFileSync(__dirname+'/yayin/sunucu.gs','utf8');
const kur=(kota=100)=>{const rows=[],mail=[];const s={getLastRow:()=>rows.length,appendRow:r=>rows.push(r),setFrozenRows(){},getRange:(r,c,n,w)=>({getValues:()=>rows.slice(r-1,r-1+n).map(x=>x.slice(0,w))})};let var_=null;
 const x=vm.createContext({JSON,Date,ContentService:{MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>t})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:()=>var_,insertSheet:()=>var_=s})},MailApp:{getRemainingDailyQuota:()=>kota,sendEmail:m=>mail.push(m)}});vm.runInContext(gs,x);
 return{rows,mail,post:d=>JSON.parse(x.doPost({postData:{contents:typeof d=='string'?d:JSON.stringify(d)}}))}};
const iyi={cevaplar:Array(10).fill(0),firma:'Deneme <b>',eposta:'A@b.com',instagram:'@x',telefon:'0532 111',izin:false};
let k=kur();A.deepEqual(k.post(iyi),{ok:true,mail:true});A.equal(k.rows[1][5],100);A.equal(k.rows[1][3],'a@b.com');A.equal(k.rows[1][7],'Hayır');A(!k.mail[0].htmlBody.includes('<b>\u0020sosyal')&&k.mail[0].htmlBody.includes('Deneme &#60;b&#62;'));
k.post(iyi);A.equal(k.mail.length,1);A.equal(k.rows.length,3);
k=kur();k.post({...iyi,firma:'=HYPERLINK("x")',izin:true});A.equal(k.rows[1][1][0],"'");A.equal(k.rows[1][7],'Evet');
for(const b of['x',{...iyi,eposta:'a@b.com,c@d.com'},{...iyi,eposta:'x'},{...iyi,cevaplar:[1]},{...iyi,cevaplar:Array(10).fill(9)},{...iyi,cevaplar:Array(10).fill('0')},{...iyi,firma:' '}]){k=kur();A.equal(k.post(b).ok,false);A.equal(k.rows.length,0)}
k=kur();k.post({...iyi,web:'bot'});A.equal(k.rows.length,0);k=kur(0);A.equal(k.post(iyi).mail,false);A.equal(k.rows.length,2);console.log('sunucu tamam');
(async()=>{const b=await chromium.launch(),on=fs.readFileSync(__dirname+'/onizleme/index.html','utf8');
const gez=async(w,h,ad,sec,html,sunucu)=>{const p=await b.newPage({viewport:{width:w,height:h}}),er=[];p.on('pageerror',e=>er.push(e.message));await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://t.test/'))return r.fulfill({contentType:'text/html; charset=utf-8',body:html});if(u.startsWith('https://s.test/'))return sunucu(r);return r.continue()});
 await p.goto('http://t.test/');const ek=async n=>{A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' taşıyor');if(ad)await p.screenshot({path:`${D}/${ad}-${n}.png`,fullPage:n=='sonuc'||n=='mail'})};
 await p.evaluate(()=>document.fonts.ready);await ek('giris');await p.click('#basla');for(let i=0;i<10;i++){if(i==2){await ek('soru');await p.click('#geri');await p.click(`#sec button:nth-child(${sec})`)}await p.click(`#sec button:nth-child(${sec})`)}
 await ek('sonuc');const pn=+await p.textContent('#pn');await p.fill('#firma','Örnek Firma');await p.fill('#eposta','ornek@example.com');A.equal(await p.isChecked('#izin'),false);await p.click('#gonder');await p.waitForFunction(()=>!document.getElementById('tamam').hidden||document.getElementById('hata').textContent);await ek('mail');
 const r={pn,tb:await p.textContent('#tb'),ht:await p.textContent('#hata')};A.deepEqual(er,[]);await p.close();return r};
const can=on.replace("SUNUCU=''","SUNUCU='https://s.test/'"),cors={'access-control-allow-origin':'*'};let gelen;
const s=await Promise.all([gez(390,844,'tel',3,on),gez(1280,800,'mas',1,on),gez(320,640,'',2,on),gez(390,844,'',2,can,r=>{gelen=JSON.parse(r.request().postData());r.fulfill({headers:cors,json:{ok:true,mail:true}})}),gez(390,844,'',2,can,r=>r.fulfill({headers:cors,json:{ok:false}}))]);
A.equal(s[1].pn,100);A.match(s[0].tb,/Önizleme/);A.match(s[3].tb,/yolda/);A.equal(gelen.eposta,'ornek@example.com');A.match(s[4].ht,/Gönderemedik/);console.log('sayfa tamam',s.map(x=>x.pn).join());await b.close()})().catch(e=>{console.error(e);process.exit(1)});
