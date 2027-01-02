// Media4P puanlama sunucusu (Google Apps Script). Bir Google E-Tablosunun Uzantılar > Apps Script bölümüne yapıştırılır.
// yap.js üretir: elle düzeltme yapmayın, sunucu.kaynak.gs veya ortak.js dosyasını değiştirin.
/*ORTAK*/
var SURUM='/*SURUM*/';
var BASLIK=['Tarih','Firma','Instagram','E-posta','Telefon','Puan','Derece','Tanıtım izni','İzin metni','Cevaplar','Rapor gönderildi','Listeden çıktı','Ad soyad','Aydınlatma okundu','Metin sürümü'];
var IZIN='Media4P’den tanıtım ve kampanya e-postaları almayı kabul ediyorum. (İsteğe bağlı)';
function cevap_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function hucre_(x,n){x=String(x==null?'':x).replace(/[\u0000-\u001f]+/g,' ').trim().slice(0,n);return/^[=+\-@]/.test(x)?"'"+x:x} // tabloda formül çalışmasın
function doPost(e){
 var v;try{v=JSON.parse(e.postData.contents)}catch(_){return cevap_({ok:false,hata:'veri'})}
 if(v.web)return cevap_({ok:true}); // gizli alanı sadece botlar doldurur
 var h=hesapla(v.cevaplar),m=String(v.eposta||'').trim().toLowerCase(),firma=String(v.firma||'').trim().slice(0,80),ad=String(v.ad||'').trim().slice(0,80),izin=v.izin===true;
 if(!h||!firma||!ad||v.okudum!==true||m.length>120||!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(m))return cevap_({ok:false,hata:'veri'});
 var kilit=LockService.getScriptLock();if(!kilit.tryLock(15000))return cevap_({ok:false,hata:'yogun'});
 try{
  var t=SpreadsheetApp.getActiveSpreadsheet(),s=t.getSheetByName('Kayıtlar')||t.insertSheet('Kayıtlar');
  if(!s.getLastRow()){s.appendRow(BASLIK);s.setFrozenRows(1)}
  var simdi=new Date(),n=s.getLastRow()-1,eski=n?s.getRange(2,1,n,11).getValues():[];
  var yeni=eski.some(function(r){return String(r[3]).replace(/^'/,'')===m&&r[10]==='Evet'&&simdi-new Date(r[0])<864e5&&(!izin||r[7]==='Evet')}); // aynı adrese günde tek rapor; yeni onay verildiyse onay bilgisi 24 saat içinde gitmeli
  var gitti='Hayır';
  if(!yeni&&MailApp.getRemainingDailyQuota()>5){try{MailApp.sendEmail({to:m,name:'Media4P',subject:'Sosyal medya puanınız: '+h.puan+'/100',htmlBody:rapor(v.cevaplar,firma,izin),body:'Sosyal medya puanınız: '+h.puan+'/100. '+h.baslik+' '+h.alt+(izin?' Tanıtım e-postası onayınızı aldık. Vazgeçtiyseniz bu maile ÇIK yazın.':'')});gitti='Evet'}catch(_){}}
  s.appendRow([simdi,hucre_(firma,80),hucre_(String(v.instagram||'').replace(/^@/,''),40),hucre_(m,120),hucre_(String(v.telefon||'').replace(/[^\d ]/g,''),20),h.puan,h.baslik,izin?'Evet':'Hayır',izin?IZIN:'',v.cevaplar.join(','),gitti,'',hucre_(ad,80),'Evet',SURUM]);
  return cevap_({ok:true,mail:gitti==='Evet'||yeni})
 }catch(_){return cevap_({ok:false,hata:'sunucu'})}finally{kilit.releaseLock()}}
