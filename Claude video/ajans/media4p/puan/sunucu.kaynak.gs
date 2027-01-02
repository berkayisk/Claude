// Media4P puanlama sunucusu (Google Apps Script). Bir Google E-Tablosunun Uzantılar > Apps Script bölümüne yapıştırılır.
// yap.js üretir: elle düzeltme yapmayın, sunucu.kaynak.gs veya ortak.js dosyasını değiştirin.
/*ORTAK*/
var BASLIK=['Tarih','Firma','Instagram','E-posta','Telefon','Puan','Derece','Tanıtım izni','İzin metni','Cevaplar','Rapor gönderildi','Listeden çıktı'];
var IZIN='Media4P’den tanıtım ve kampanya e-postaları almayı kabul ediyorum. İstediğim zaman çıkabilirim.';
function cevap_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function hucre_(x,n){x=String(x==null?'':x).replace(/[\u0000-\u001f]+/g,' ').trim().slice(0,n);return/^[=+\-@]/.test(x)?"'"+x:x} // tabloda formül çalışmasın
function doPost(e){
 var v;try{v=JSON.parse(e.postData.contents)}catch(_){return cevap_({ok:false,hata:'veri'})}
 if(v.web)return cevap_({ok:true}); // gizli alanı sadece botlar doldurur
 var h=hesapla(v.cevaplar),m=String(v.eposta||'').trim().toLowerCase(),firma=String(v.firma||'').trim().slice(0,80);
 if(!h||!firma||m.length>120||!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(m))return cevap_({ok:false,hata:'veri'});
 var kilit=LockService.getScriptLock();if(!kilit.tryLock(15000))return cevap_({ok:false,hata:'yogun'});
 try{
  var t=SpreadsheetApp.getActiveSpreadsheet(),s=t.getSheetByName('Kayıtlar')||t.insertSheet('Kayıtlar');
  if(!s.getLastRow()){s.appendRow(BASLIK);s.setFrozenRows(1)}
  var simdi=new Date(),n=s.getLastRow()-1,eski=n?s.getRange(2,1,n,11).getValues():[];
  var yeni=eski.some(function(r){return String(r[3]).replace(/^'/,'')===m&&r[10]==='Evet'&&simdi-new Date(r[0])<864e5}); // aynı adrese günde tek rapor
  var gitti='Hayır';
  if(!yeni&&MailApp.getRemainingDailyQuota()>5){try{MailApp.sendEmail({to:m,name:'Media4P',subject:'Sosyal medya puanınız: '+h.puan+'/100',htmlBody:rapor(v.cevaplar,firma),body:'Sosyal medya puanınız: '+h.puan+'/100. '+h.baslik+' '+h.alt});gitti='Evet'}catch(_){}}
  s.appendRow([simdi,hucre_(firma,80),hucre_(String(v.instagram||'').replace(/^@/,''),40),hucre_(m,120),hucre_(String(v.telefon||'').replace(/[^\d ]/g,''),20),h.puan,h.baslik,v.izin===true?'Evet':'Hayır',v.izin===true?IZIN:'',v.cevaplar.join(','),gitti,'']);
  return cevap_({ok:true,mail:gitti==='Evet'||yeni})
 }catch(_){return cevap_({ok:false,hata:'sunucu'})}finally{kilit.releaseLock()}}
