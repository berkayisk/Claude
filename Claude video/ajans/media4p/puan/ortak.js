// Sayfa ve sunucu aynı soruları, puanları ve rapor metnini kullanır (yap.js ikisine de gömer).
var SORULAR=[
{k:'İlk bakış',s:'Profilinize ilk kez giren biri ne iş yaptığınızı hemen anlar mı?',c:[['Evet, ilk satırda yazıyor',10],['Biraz bakınca anlar',5],['Anlaması zor',0]],r:'Müşteri birkaç saniye bakıyor, ne yaptığınızı anlamayınca çıkıyor.'},
{k:'İlk bakış',s:'Nerede olduğunuz ve size nasıl ulaşılacağı profilinizde yazıyor mu?',c:[['İkisi de yazıyor',10],['Sadece biri yazıyor',5],['Yazmıyor',0]],r:'Sizi beğenen müşteri bile nereye geleceğini, kimi arayacağını bulamıyor.'},
{k:'Düzen',s:'Son gönderinizi ne zaman paylaştınız?',c:[['Bu hafta',10],['Bu ay',6],['Bir aydan eski',2],['Hatırlamıyorum',0]],r:'Son gönderinin tarihi eskiyse müşteri dükkânın kapandığını düşünebiliyor.'},
{k:'Düzen',s:'Ayda yaklaşık kaç paylaşım yapıyorsunuz?',c:[['12 ve üzeri',10],['4 ile 11 arası',6],['1 ile 3 arası',2],['Belli bir düzeni yok',0]],r:'Arada bir paylaşınca takipçileriniz bile sizi görmüyor, akıllarına başkası geliyor.'},
{k:'Anlatım',s:'Son bir ayda işinizi yaparken çekilmiş bir video paylaştınız mı?',c:[['Birkaç tane paylaştım',10],['Bir tane paylaştım',5],['Paylaşmadım',0]],r:'Ne kadar titiz çalıştığınızı sadece siz biliyorsunuz, müşteri bunu hiç görmüyor.'},
{k:'Anlatım',s:'Videolarınızda siz ya da ekibiniz görünüyor mu?',c:[['Sık sık',10],['Ara sıra',5],['Hiç görünmüyoruz',0]],r:'Müşteri karşısında kimin olduğunu bilmiyor, tanımadığı birini aramaya çekiniyor.'},
{k:'Güven',s:'Yaptığınız işin sonucu profilinizde görünüyor mu?',c:[['Evet, birçok örnek var',10],['Birkaç örnek var',5],['Görünmüyor',0]],r:'İyi iş yaptığınızı söylüyorsunuz ama müşteri bunu gösteren bir şey bulamıyor.'},
{k:'Güven',s:'Memnun müşterilerinizin sözleri profilinizde yer alıyor mu?',c:[['Evet, düzenli',10],['Bir iki tane',5],['Yok',0]],r:'Müşterileriniz memnun ama bunu sizden başka kimse duymuyor.'},
{k:'Dönüş',s:'Gelen mesajlara ne kadar sürede dönüyorsunuz?',c:[['Bir saat içinde',10],['Aynı gün',7],['Ertesi gün ya da daha geç',2],['Pek mesaj gelmiyor',0]],r:'Mesaj bekleyen müşteri aynı anda başka yerlere de yazıyor. Hiç mesaj gelmiyorsa sebebi yukarıdaki maddelerde.'},
{k:'Dönüş',s:'Son bir ayda Instagram’dan size ulaşan müşteri oldu mu?',c:[['Evet, birçok kişi',10],['Bir iki kişi',5],['Hiç olmadı',0],['Bilmiyorum',0]],r:'Hesabınız duruyor ama işinize müşteri getirmiyor.'}];
function hesapla(cv){if(!Array.isArray(cv)||cv.length!==SORULAR.length)return null;var p=0,g={};
 for(var i=0;i<cv.length;i++){var c=SORULAR[i].c[cv[i]];if(!Number.isInteger(cv[i])||!c)return null;p+=c[1];g[SORULAR[i].k]=(g[SORULAR[i].k]||0)+c[1]*5}
 var d=p>=80?0:p>=55?1:p>=30?2:3;
 return{puan:p,grup:g,derece:d,baslik:['Müşteri sizi görüyor.','Görünüyorsunuz ama eksik.','Müşteri tereddüt ediyor.','Müşteri sizi kapandı sanabilir.'][d],
 alt:['Profilinize bakan kişi ne iş yaptığınızı görüyor ve size güveniyor.','İşinizin bir kısmı profilinizde görünüyor, bir kısmı hâlâ sadece sizin bildiğiniz bir şey.','Profilinize bakan kişi emin olamıyor. Emin olamayan da aramıyor.','İşinizi ne kadar iyi yaparsanız yapın, profilinize bakan bunu göremiyor.'][d]}}
function kacis(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function rapor(cv,firma){var h=hesapla(cv),st='font-family:Arial,sans-serif;color:#07303B;';
 return'<div style="'+st+'max-width:560px;margin:auto;font-size:16px;line-height:1.5"><div style="background:#0E4D5E;color:#fff;border-radius:16px;padding:28px"><div style="font-size:16px">'+kacis(firma)+' sosyal medya puanı</div><div style="font-size:64px;font-weight:bold;line-height:1.1">'+h.puan+'<span style="font-size:24px"> / 100</span></div><div style="font-size:21px;font-weight:bold">'+h.baslik+'</div><div>'+h.alt+'</div></div>'+
 SORULAR.map(function(q,i){var c=q.c[cv[i]];return'<div style="padding:16px 4px;border-bottom:1px solid #CFE2E5"><b>'+q.s+'</b><br>Cevabınız: '+c[0]+' <b>('+c[1]+'/10)</b>'+(c[1]<7?'<br><span style="color:#A83A22">'+q.r+'</span>':'')+'</div>'}).join('')+
 '<p>Bu puan sizin cevaplarınıza göre hesaplandı. Profilinize bir de dışarıdan bakalım isterseniz bu maili yanıtlayın ya da Instagram’dan <b>@media4p</b> hesabına yazın.</p><p><b>Biz anlatalım, herkes duysun.</b><br>Media4P, Ankara</p></div>'}
