// Supabase bağlanmadan önce (yerelde ya da önizlemede) vitrin sayfaları bu veriyle açılır.
// Gerçek veri seed.sql'de; bağlantı kurulunca bu dosya kullanılmaz.
import type { Urun, Modul } from "./tipler";

const u = (p: Partial<Urun> & Pick<Urun, "slug" | "kind" | "title">): Urun => ({
  id: p.slug,
  category: null,
  tagline: "",
  description: "",
  bullets: [],
  price: null,
  old_price: null,
  price_note: null,
  payment_url: null,
  level: null,
  has_league: false,
  bonus_cap: 70,
  half_points_when_late: true,
  is_published: true,
  sort: 0,
  ...p,
});

export const DEMO_URUNLER: Urun[] = [
  u({ slug: "ilk-basamak", kind: "merdiven", level: 1, has_league: true, sort: 10, title: "İlk Basamak", tagline: "Vitrinini kur, ilk satışını yap", price: 500, old_price: 1000, price_note: "tek seferlik",
      description: "Reklama para vermeden hesaplarını kur, satış getiren içerikleri üret, gelen mesajı siparişe çevir. 28 kısa ders, hazır kit ve 4 haftalık Merdiven Ligi.",
      bullets: ["Instagram, Facebook ve WhatsApp Business kurulumu", "ChatGPT + Canva + ElevenLabs ile içerik üretimi", "Mesajdan siparişe 4 adımlı satış görüşmesi", "Müşteri havuzu ve tekrar satış", "Hazır kit: 50 komut, Canva şablonları, mesaj kalıpları"] }),
  u({ slug: "yukselis", kind: "merdiven", level: 2, has_league: true, sort: 20, title: "Yükseliş", tagline: "Organik satışını reklamla çoğalt", price: 750, old_price: 1500, price_note: "tek seferlik",
      description: "Mesaj reklamı kur, ürününü 3 günde test et, havuzunu reklam kitlesine çevir, Claude ve Canva ile 20 dakikada 10 reklam videosu üret.",
      bullets: ["WhatsApp ve DM'e mesaj getiren reklam", "3 günlük ürün testi", "Özel ve benzer kitleler", "Claude + Canva kreatif makinesi", "\"Kapat / bekle / artır\" karar kartı"] }),
  u({ slug: "zirve", kind: "merdiven", level: 3, has_league: true, sort: 30, title: "Zirve", tagline: "Kendi kendine işleyen satış sistemini kur", price: 1000, old_price: 2000, price_note: "tek seferlik",
      description: "Yorum yazana otomatik DM, WhatsApp otomasyonu, ürünlerini bilen bir Claude satış asistanı, ayda bir günde 30 günlük içerik ve 15 dakikalık haftalık rapor.",
      bullets: ["ManyChat ile yorum → DM", "WhatsApp otomasyonu", "Claude satış asistanı", "İçerik fabrikası", "Haftalık rapor ve ölçekleme"] }),
  u({ slug: "merdiven-paketi", kind: "paket", sort: 40, title: "Merdiven Paketi", tagline: "Üç basamak birden", price: 1999, old_price: 2250, price_note: "tek seferlik",
      description: "İlk Basamak, Yükseliş ve Zirve bir arada. Her basamağın Merdiven Ligi'ne katılırsın.", bullets: ["3 basamak, 74 ders", "Tüm kitler", "Her basamakta Merdiven Ligi"] }),
  u({ slug: "claude-ile-sosyal-medya", kind: "atolye", sort: 50, title: "Sosyal Medya için Claude", tagline: "Yapay zekâyı içerik ekibin yap", price: 400, price_note: "tek oturum", description: "Claude ile içerik takvimi, senaryo, reklam metni ve müşteri cevabı. Tek oturum, hazır komutlarla.", bullets: ["Proje kurulumu", "20 hazır komut", "Kendi ürününle uygulama"] }),
  u({ slug: "telefonla-reels", kind: "atolye", sort: 51, title: "Telefonla Reels Kurgusu", tagline: "15 dakikada paylaşılabilir video", price: 300, price_note: "tek oturum", description: "CapCut ve Edits ile çekimden paylaşıma: kesme, yazı, ses, kapak.", bullets: ["Çekim açıları", "Kurgu adımları", "Kapak ve açıklama"] }),
  u({ slug: "yuz-gostermeden-satis", kind: "atolye", sort: 52, title: "Yüz Göstermeden Satış", tagline: "Kameraya çıkmadan içerik", price: 300, price_note: "tek oturum", description: "Seslendirme, el çekimi ve metin videolarıyla satış getiren içerik.", bullets: ["ElevenLabs seslendirme", "El çekimi teknikleri", "Metin videoları"] }),
  u({ slug: "ozel-gun-kampanyalari", kind: "atolye", sort: 53, title: "Özel Gün Kampanyaları", tagline: "Takvimi satışa çevir", price: 300, price_note: "tek oturum", description: "Anneler Günü, Black Friday, yılbaşı: kampanya takvimi, içerik ve mesaj planı.", bullets: ["Yıllık kampanya takvimi", "Hazır içerik fikirleri", "Kampanya mesajları"] }),
  u({ slug: "fiyatlama-ve-kar", kind: "atolye", sort: 54, title: "Fiyatlama ve Kâr Hesabı", tagline: "Gerçekte ne kazandığını bil", price: 250, price_note: "tek oturum", description: "Komisyon, kargo ve reklam maliyeti sonrası gerçek kâr; doğru fiyat.", bullets: ["Kâr hesap tablosu", "Reklam maliyetini fiyata katma", "Kampanya fiyatlaması"] }),
  ...(["Partnerlik", "Doğal Ürünler"] as const).flatMap((k, i) => {
    const s = k === "Partnerlik" ? "partnerlik" : "dogal-urunler";
    const kime = k === "Partnerlik" ? "E-ticaret paketi satan partnerler için" : "Takviye gıda ve doğal ürün satanlar için";
    return [
      u({ slug: `${s}-haftalik`, kind: "icerik", category: k, sort: 60 + i * 3, title: `${k} · Haftalık`, tagline: "7 hazır içerik", price: 500, price_note: "haftalık", description: `${kime} bir haftalık hazır içerik.`, bullets: ["3 Reels", "2 kaydırmalı post", "2 story dizisi", "Açıklama metinleri ve takvim"] }),
      u({ slug: `${s}-aylik`, kind: "icerik", category: k, sort: 61 + i * 3, title: `${k} · Aylık`, tagline: "30 hazır içerik", price: 1000, price_note: "aylık", description: "Bir aylık hazır içerik ve takvim.", bullets: ["12 Reels", "8 kaydırmalı post", "10 story dizisi", "4 \"kendin çek\" senaryosu"] }),
      u({ slug: `${s}-aylik-markali`, kind: "icerik", category: k, sort: 62 + i * 3, title: `${k} · Aylık Markalı`, tagline: "30 içerik, logon ve numaranla", price: 1500, price_note: "aylık", description: "Aylık paketin tamamı; logo, mağaza adı ve WhatsApp numaran her içeriğe yerleşmiş.", bullets: ["Aylık paketin tamamı", "Logo ve iletişim bilgisi yerleşik", "Herkesten farklı dosya"] }),
    ];
  }),
  u({ slug: "sosyal-medya-yonetimi", kind: "hizmet", sort: 70, title: "Sosyal Medya Yönetimi", tagline: "Hesabını biz yönetelim", price_note: "teklif", description: "İçerik planı, üretim, paylaşım, yorum ve mesaj takibi, aylık rapor.", bullets: ["Aylık içerik planı", "Reels ve post üretimi", "Paylaşım ve topluluk yönetimi", "Aylık rapor"] }),
  u({ slug: "reklam-yonetimi", kind: "hizmet", sort: 71, title: "Reklam Yönetimi", tagline: "Meta reklamlarını biz kuralım", price_note: "teklif", description: "Kampanya kurulumu, kreatif, kitle, haftalık optimizasyon ve rapor.", bullets: ["Kampanya kurulumu", "Kreatif üretimi", "Haftalık optimizasyon"] }),
  u({ slug: "reels-uretimi", kind: "hizmet", sort: 72, title: "Reels Çekim ve Kurgu", tagline: "Markana özel video", price_note: "teklif", description: "Senaryo, çekim yönlendirmesi, kurgu, kapak ve açıklama.", bullets: ["Senaryo", "Kurgu ve altyazı", "Kapak ve açıklama"] }),
];

const m = (product: string, basliklar: [string, string[]][]): Modul[] =>
  basliklar.map(([title, dersler], i) => ({
    id: `${product}-${i}`,
    product_id: product,
    title,
    sort: i,
    lessons: dersler.map((d, j) => ({ id: `${product}-${i}-${j}`, module_id: `${product}-${i}`, code: null, title: d, summary: "", video_path: null, duration_sec: 0, points: 1, sort: j })),
  }));

export const DEMO_MUFREDAT: Record<string, Modul[]> = {
  "ilk-basamak": m("ilk-basamak", [
    ["Giriş", ["Hoş geldin", "Satışa giden yol"]],
    ["Ürün ve müşteri", ["Hangi ürünle başlamalısın", "Müşterini tanı"]],
    ["Hesap kurulumu", ["Instagram profesyonel hesap", "Satış yaptıran profil", "Facebook sayfası ve Business Suite", "WhatsApp Business"]],
    ["Ne üreteceğim", ["Satış getiren 5 içerik türü", "Yorum getiren tek taktik: iki seçenek", "Haftalık ritim"]],
    ["Nasıl üreteceğim", ["ChatGPT ile senaryo, kanca ve açıklama", "Canva ile post ve story", "Ürün fotoğrafından Reels", "Yüz göstermeden: ElevenLabs seslendirme", "10 dakikada sıfırdan bir Reels"]],
    ["Story ve Instagram kanalı", ["Story ile satış", "Öne çıkanlar ve yayın kanalı"]],
    ["Mesajdan siparişe", ["İlk cevap: 5 dakika kuralı", "WhatsApp karşılama ve hızlı yanıtlar", "4 adımlı satış görüşmesi", "İtirazlar", "Almayana takip ve etiketler"]],
    ["Havuz", ["Havuz: en değerli varlığın", "WhatsApp kanalı", "Tekrar satış mesajları"]],
    ["Kapanış", ["30 günlük aksiyon planı", "Sırada ne var: Yükseliş"]],
  ]),
  yukselis: m("yukselis", [
    ["Giriş", ["Hoş geldin"]],
    ["Reklam altyapısı", ["Öne çıkar butonu mu, gerçek reklam mı?", "Reklam Yöneticisi kurulumu", "Kampanya, reklam seti, reklam"]],
    ["Mesaj reklamı", ["WhatsApp'a mesaj getiren kampanya", "Instagram DM kampanyası", "Reklamın reddedilirse"]],
    ["Ürün testi", ["3 günlük ürün testi"]],
    ["Kitle", ["Geniş kitle mi, ilgi alanı mı?", "Havuzdan özel kitle", "Benzer kitle"]],
    ["Kreatif makinesi", ["İyi reklam videosunun anatomisi", "Claude'a giriş", "Claude ile 10 reklam metni ve senaryo", "Canva'da toplu üretim"]],
    ["Yeniden hedefleme", ["İzleyip yazmayana, yazıp almayana"]],
    ["Bütçe ve okuma", ["Hangi rakama bakılır", "Kapat, bekle, artır"]],
    ["Organik büyütme", ["Reels serileri ve ortak gönderi", "Mikro influencer ile barter"]],
    ["Kapanış", ["30 günlük reklam planı", "Sırada ne var: Zirve"]],
  ]),
  zirve: m("zirve", [
    ["Giriş", ["Hoş geldin"]],
    ["Yorum → DM otomasyonu", ["Otomasyon nasıl çalışır", "ManyChat kurulumu", "Reels için yorum → DM akışı", "Story yanıtı ve DM anahtar kelimeleri"]],
    ["WhatsApp otomasyonu", ["WhatsApp Business'ı otomatiğe almak", "WhatsApp API'ye ne zaman geçilir"]],
    ["Claude satış asistanı", ["Asistan dosyasını hazırlamak", "Claude projesini kurmak", "Gerçek mesajlarla deneme"]],
    ["İçerik fabrikası", ["Ayda bir gün, 30 günlük içerik", "Claude ile takvim ve senaryolar", "Canva toplu tasarım ve ElevenLabs", "Metricool ile zamanlama"]],
    ["Müşteri takibi ve tekrar satış", ["Havuzu etiketlerle ayırmak", "Satış sonrası mesaj dizisi", "Tekrar satış kampanyası", "Tavsiye ve arkadaşını getir"]],
    ["Rapor", ["15 dakikalık haftalık rapor", "Rakamları otomatik toplamak"]],
    ["Ölçekleme", ["Kazanan reklamı büyütmek", "İş bölümü", "Kendi markana giden yol"]],
    ["Kapanış", ["Merdivenin tepesi ve Zirve Kulübü"]],
  ]),
};
