# YouTube video listesi (Sıfırdan İlk Sipariş serisi + Onur'la röportaj önerileri) -> PDF
import pathlib
from playwright.sync_api import sync_playwright
F = pathlib.Path("/home/user/Claude/Claude video/node_modules/@fontsource")
def ff(fam, f, w):
    return f"@font-face{{font-family:'{fam}';src:url('file://{F}/{f}') format('woff2');font-weight:{w}}}"
FONTS = "".join(ff("Inter", f"inter/files/inter-{s}-{w}-normal.woff2", w) for s in ("latin", "latin-ext") for w in (400, 600, 800))
FONTS += "".join(ff("Anton", f"anton/files/anton-{s}-400-normal.woff2", 400) for s in ("latin", "latin-ext"))

VIDEOLAR = [
 ("1", "İlk siparişe giden 7 adım", "Kurgulandı, teslim edildi", "10 Ara Per",
  "Sipariş gelmeyen birinin hangi adımda takıldığını görmesi: 7 adımın kontrol listesi.",
  "Her adımın nasıl yapılacağı (İB Modül 0–1)."),
 ("2", "Satış yaptıran profilin 5 parçası", "Metin hazır, çekim bekliyor", "13 Ara Paz",
  "5 saniye testi (Bu kim? Ne satıyor? Nasıl alırım?) ve profildeki 5 parça; izleyici kendi profilinde eksiği bulur.",
  "Dört satırlık biyografi kalıbı, öne çıkan seti, sabitlenen gönderiler, ekran kaydıyla kurulum (İB-2.2)."),
 ("R", "Röportaj: Neden İlk Basamak? (Onur soruyor)", "Sorular hazır, çekim bekliyor", "15 Ara Sal (öneri)",
  "Eğitimi düşünenin 17 sorusu dürüstçe cevaplanır: kimler için, fiyat, garanti, ödevler, lig.",
  "Eğitimin kendisi; video sadece kararı kolaylaştırır."),
 ("3", "Ne paylaşacağını bilmiyorsan: satış getiren 5 içerik türü", "Metin yazılacak", "17 Ara Per",
  "5 içerik türü, her birine bir örnek; izleyici bu hafta ne paylaşacağını bilir. İlk 3 saniye için 3 kanca kalıbı.",
  "Haftalık ritim, ChatGPT ile senaryo, Canva ve ürün fotoğrafından Reels, 10 dakikada sıfırdan Reels (İB Modül 3–4)."),
 ("4", "Mesaja geç dönersen müşteri gider: ilk 5 dakika", "Metin yazılacak", "20 Ara Paz",
  "5 dakika kuralı, müşteriyi kaçıran 3 cevap (\"fiyat DM'de\" gibi) ve tek bir hazır karşılama cümlesi.",
  "4 adımlı satış görüşmesi, itiraz cevapları, almayana takip ve etiketler, hazır yanıt metinleri (İB Modül 6)."),
 ("5", "Reklam vermeden ilk 10 müşteri", "Metin yazılacak", "24 Ara Per",
  "Organik müşterinin geldiği 3 yer (doğru kitlenin yorumları, story, müşteri havuzu) ve yapılmaması gerekenler (GT, takipçi satın almak).",
  "Story ile satış, WhatsApp kanalı, havuz ve tekrar satış mesajları (İB Modül 5 ve 7)."),
 ("6", "2027'de ilk siparişe 30 gün", "Metin yazılacak", "29 Ara Sal",
  "Ücretsiz bir aylık plan şablonu: hangi hafta neye odaklanmalı. İzleyici Ocak planını doldurur.",
  "Günlük görevler, ödevler, Merdiven Ligi ve 180 puanda hediye eğitim (İB Modül 8 + lig)."),
]
ONUR = [
 ("Mit mi gerçek mi?", "Onur, satıcılar arasında dolaşan iddiaları tek tek okur: \"Profesyonel hesap erişimi düşürür\", \"Takipçi satın almak işe yarar\", \"Hashtag şart\", \"Her gün paylaşmazsan biter\". Berkay doğru ya da yanlış der, bir iki cümleyle nedenini söyler.",
  "Hızlı tempo, net değer, sistem vermeden yanlışları düzeltir. 10–12 iddia, 6–8 dakika.", "En kolay çekilen; ilk önerim."),
 ("Takipçilerden gelen sorular", "Instagram'da story ile soru toplanır, Onur en çok gelen 10–12 soruyu okur, Berkay cevaplar.",
  "Sorular gerçek olduğu için izleyici kendini görür; aynı zamanda hesabı etkileşime sokar.", "Bir hafta önce story'de soru kutusu aç."),
 ("Profil yorumlama", "Takipçiler profillerini gönderir (izinli), Onur ekranda açar, Berkay her profili 1 dakikada yorumlar: neyi iyi, neyi eksik.",
  "Çok izlenen bir format; 5 parça videosunun canlı uygulaması gibi. Tam düzeltme yine eğitimde.", "Yalnızca izin veren hesaplar; izin yazılı olsun."),
 ("Bu Reels neden satmadı?", "Onur örnek Reels'leri açar (izinli ya da kendi eski içerikleriniz), Berkay kanca, ürün gösterimi ve çağrı açısından inceler.",
  "Somut ve görsel; içerik türleri videosunu destekler.", "Başkasının içeriği izinsiz kullanılmaz."),
 ("Onur 30 gün İlk Basamak'ta", "Onur kendi gerçek bir ürünüyle İlk Basamak'ı baştan sona uygular; her hafta Berkay'la 5 dakikalık bir görüşme: ne yaptı, nerede takıldı, ne oldu.",
  "En güçlü güven kanıtı ve bir dizi. Sonuç ne çıkarsa dürüstçe gösterilir, rakam şişirilmez.", "Uzun soluklu; Onur'un gerçekten bir ürünü ve hesabı olmalı."),
 ("İlk siparişini alanlarla", "Eğitimi bitirip ilk siparişini alan katılımcılarla röportaj: nereden başladı, neyi değiştirdi, ilk sipariş nasıl geldi.",
  "Eğitimin en iyi reklamı, ama gerçek katılımcı gerekir.", "Ocak sonrası; ilk mezunlar çıkınca."),
]
CSS = f"""{FONTS}
@page{{size:A4;margin:16mm 14mm}}
*{{box-sizing:border-box}} body{{font-family:Inter;color:#1d2230;font-size:10.2pt;line-height:1.45;margin:0}}
h1{{font-family:Anton;font-weight:400;font-size:30pt;margin:0;letter-spacing:.5px;line-height:1.1}}
h2{{font-family:Anton;font-weight:400;font-size:17pt;margin:20px 0 8px;letter-spacing:.3px}}
.alt{{color:#5b6275;margin:4px 0 14px}}
.kural{{background:#FFF6CC;border-left:5px solid #E6C200;padding:10px 14px;margin:10px 0 6px;border-radius:4px}}
table{{width:100%;border-collapse:collapse;margin-top:6px}}
th{{text-align:left;font-size:8.5pt;text-transform:uppercase;letter-spacing:.06em;color:#5b6275;border-bottom:2px solid #1d2230;padding:6px 6px}}
td{{vertical-align:top;padding:8px 6px;border-bottom:1px solid #dde0e7}}
tr{{page-break-inside:avoid}}
.no{{font-family:Anton;font-size:16pt;width:28px;color:#1d2230}}
.bas{{font-weight:800;font-size:10.6pt}}
.d{{font-size:8.6pt;color:#5b6275;margin-top:3px}}
.r td{{background:#F3F5FA}}
.kart{{border:1px solid #dde0e7;border-radius:8px;padding:10px 14px;margin:8px 0;page-break-inside:avoid}}
.kart b{{font-size:10.8pt}} .not{{color:#5b6275;font-size:8.8pt;margin-top:4px}}
.etk{{display:inline-block;background:#1d2230;color:#fff;font-size:7.5pt;font-weight:600;padding:1px 7px;border-radius:9px;margin-left:6px;vertical-align:2px}}
"""
satirlar = "".join(f"""<tr class="{'r' if n=='R' else ''}"><td class="no">{n}</td><td><div class="bas">{b}</div><div class="d">{d} · {y}</div></td><td>{v}</td><td>{e}</td></tr>""" for n,b,d,y,v,e in VIDEOLAR)
kartlar = "".join(f"""<div class="kart"><b>{i+1}. {b}</b>{'<span class="etk">önerim</span>' if i==0 else ''}<div>{a}</div><div style="margin-top:4px"><i>Neden işe yarar:</i> {n}</div><div class="not">{t}</div></div>""" for i,(b,a,n,t) in enumerate(ONUR))
html = f"""<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<h1>YOUTUBE VİDEO PLANI</h1>
<div class="alt">Sıfırdan İlk Sipariş serisi ve Onur'la röportaj önerileri · 12 Aralık 2026</div>
<div class="kural"><b>Kural:</b> Her video izleyicinin bugün uygulayabileceği somut bir şey verir (bir kontrol listesi, bir kural, bir kalıp). Nasıl yapıldığının adım adım sistemi, şablonlar ve ekran kayıtları eğitimde kalır. Videonun sonu tek çağrıyla biter: \"bunun adım adım hâli İlk Basamak'ta\".</div>
<h2>SIFIRDAN İLK SİPARİŞ SERİSİ</h2>
<table><tr><th></th><th style="width:30%">Video</th><th style="width:34%">Videoda verilen (değer)</th><th style="width:33%">Eğitimde kalan</th></tr>{satirlar}</table>
<h2 style="page-break-before:always;margin-top:0">ONUR'LA RÖPORTAJ FİKİRLERİ</h2>
<div class="alt" style="margin-top:0">Hepsi aynı düzende çekilir: Onur sorar ya da gösterir, Berkay kısa cevaplar. Seri arasına, iki haftada bir eklenebilir.</div>
{kartlar}
</body></html>"""
p = pathlib.Path(__file__).with_name("youtube_plani.html"); p.write_text(html, encoding="utf-8")
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    pg = b.new_page(); pg.goto(p.resolve().as_uri()); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500)
    pg.pdf(path=str(p.with_name("YouTube_Video_Plani.pdf")), format="A4", print_background=True, margin={"top":"16mm","bottom":"16mm","left":"14mm","right":"14mm"})
    b.close()
print("ok")
