// Hukuki metin TASLAKLARI. Yayından önce [köşeli parantezli] alanları doldur ve bir avukata kontrol ettir.
// Dayanak: 6502 sayılı Tüketicinin Korunması Hakkında Kanun, Mesafeli Sözleşmeler Yönetmeliği,
// 6698 sayılı KVKK, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun.
import { SITE } from "./site";

const S = SITE.sirket;
const satici = `${S.unvan}, ${S.adres}, ${S.vergiDairesiNo}, ${S.mersis}, Telefon: ${S.telefon}, E-posta: ${SITE.eposta}, KEP: ${S.kep}`;

export type HukukiSayfa = { slug: string; baslik: string; bolumler: { baslik?: string; metin: string[] }[] };

export const HUKUKI_SAYFALAR: HukukiSayfa[] = [
  {
    slug: "on-bilgilendirme",
    baslik: "Ön Bilgilendirme Formu",
    bolumler: [
      { baslik: "1. Satıcı", metin: [satici] },
      {
        baslik: "2. Ürün ve hizmetler",
        metin: [
          "Satışa konu ürünler; web sitesinde tanıtılan video eğitimler (Satış Merdiveni: İlk Basamak, Yükseliş, Zirve ve Merdiven Paketi), atölye eğitimleri, dijital hazır içerik paketleri ve sosyal medya yönetimi hizmetleridir.",
          "Her ürünün temel nitelikleri, içeriği ve vergiler dahil toplam satış fiyatı ilgili ürün sayfasında gösterilir. Ödeme, sitede belirtilen ödeme kuruluşu aracılığıyla peşin alınır.",
        ],
      },
      {
        baslik: "3. Teslimat",
        metin: [
          "Video eğitim ve dijital ürünler fiziksel olarak teslim edilmez. Ödeme onaylandıktan sonra en geç [24 saat] içinde alıcıya üye girişi bilgileri gönderilir ve satın alınan içerik üye panelinde erişime açılır.",
          "Hazır içerik paketleri, paketin teslim gününde alıcıya özel dijital klasör bağlantısıyla teslim edilir.",
        ],
      },
      {
        baslik: "4. Cayma hakkı",
        metin: [
          "Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesi uyarınca; elektronik ortamda anında ifa edilen hizmetler ve tüketiciye anında teslim edilen gayrimaddi mallar (video eğitimler, dijital içerik paketleri) ile cayma süresi dolmadan tüketicinin onayıyla ifasına başlanan hizmetlerde cayma hakkı kullanılamaz.",
          "Alıcı, satın alma sırasında dijital içeriğe erişimin hemen açılmasını talep ettiğini ve bu nedenle cayma hakkını kaybedeceğini bildiğini açıkça onaylar.",
          "Erişim henüz açılmamışsa alıcı, ödeme tarihinden itibaren 14 gün içinde gerekçe göstermeden cayabilir. Cayma bildirimi " + SITE.eposta + " adresine yazılı olarak yapılır; bedel 14 gün içinde aynı ödeme aracıyla iade edilir.",
        ],
      },
      {
        baslik: "5. Şikâyet ve itiraz",
        metin: [
          "Alıcı, şikâyet ve itirazlarını Ticaret Bakanlığı'nca her yıl belirlenen parasal sınırlar dahilinde yerleşim yerindeki veya işlemin yapıldığı yerdeki Tüketici Hakem Heyeti'ne ya da Tüketici Mahkemesi'ne yapabilir.",
        ],
      },
    ],
  },
  {
    slug: "mesafeli-satis",
    baslik: "Mesafeli Satış Sözleşmesi",
    bolumler: [
      { baslik: "1. Taraflar", metin: ["SATICI: " + satici, "ALICI: Satın alma sırasında ad, soyad, telefon ve e-posta bilgilerini bildiren kişi."] },
      {
        baslik: "2. Konu",
        metin: [
          "Bu sözleşmenin konusu, ALICI'nın SATICI'ya ait web sitesi üzerinden elektronik ortamda siparişini verdiği, nitelikleri ve satış fiyatı sitede belirtilen dijital ürün ve hizmetlerin satışı ve teslimi ile ilgili olarak 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri gereğince tarafların hak ve yükümlülüklerinin belirlenmesidir.",
        ],
      },
      { baslik: "3. Ürün, fiyat ve ödeme", metin: ["Ürünün adı, içeriği ve vergiler dahil satış fiyatı sipariş anında ürün sayfasında gösterildiği gibidir. Ödeme peşin alınır."] },
      {
        baslik: "4. Teslim ve erişim",
        metin: [
          "SATICI, ödemenin onaylanmasından itibaren en geç [24 saat] içinde ALICI'ya üye girişi bilgilerini iletir. Satın alınan eğitimlere erişim süresi [süresiz / 12 ay] olarak belirlenmiştir.",
          "Üyelik hesabı kişiseldir; başkasıyla paylaşılamaz. Hesabın paylaşıldığının tespiti halinde SATICI erişimi askıya alabilir.",
        ],
      },
      {
        baslik: "5. Cayma hakkı",
        metin: [
          "Dijital içeriğe erişim ALICI'nın onayıyla hemen açıldığından, Mesafeli Sözleşmeler Yönetmeliği md. 15/1-(ğ) ve (h) uyarınca cayma hakkı bulunmamaktadır. Erişim açılmadan önce ALICI 14 gün içinde cayma hakkını kullanabilir.",
        ],
      },
      {
        baslik: "6. Fikri mülkiyet",
        metin: [
          "Eğitim videoları, kitler, şablonlar ve hazır içeriklerin tüm hakları SATICI'ya aittir. ALICI bunları yalnızca kendi işi için kullanabilir; kopyalayamaz, satamaz, paylaşamaz ve yeniden yayımlayamaz. Hazır içerik paketlerindeki içerikler ALICI'nın kendi sosyal medya hesaplarında paylaşılmak üzere lisanslanır.",
        ],
      },
      { baslik: "7. Uyuşmazlık", metin: ["Uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir."] },
      { baslik: "8. Yürürlük", metin: ["ALICI, ödemeyi tamamlamakla bu sözleşmenin tüm koşullarını okuduğunu ve kabul ettiğini beyan eder."] },
    ],
  },
  {
    slug: "kvkk",
    baslik: "KVKK Aydınlatma Metni",
    bolumler: [
      { baslik: "Veri sorumlusu", metin: [satici] },
      {
        baslik: "İşlenen kişisel veriler",
        metin: [
          "Kimlik ve iletişim: ad, soyad, telefon, e-posta, Instagram kullanıcı adı. Müşteri işlem: satın alınan ürünler, ödeme kaydı (kart bilgileri bizde tutulmaz, ödeme kuruluşunda işlenir). Eğitim kullanımı: izlenen dersler, izleme süreleri, ödev teslimleri ve puanlar. İşlem güvenliği: giriş kayıtları, IP adresi.",
        ],
      },
      {
        baslik: "Amaçlar ve hukuki sebepler",
        metin: [
          "Sözleşmenin kurulması ve ifası (eğitime erişim, içerik teslimi, ödev ve puan takibi), hukuki yükümlülüklerin yerine getirilmesi (fatura, tüketici mevzuatı) ve meşru menfaat (hizmet kalitesi, güvenlik) hukuki sebeplerine dayanılarak işlenir (KVKK md. 5/2-c, ç, f).",
          "Merdiven Ligi sıralamasında yalnızca adın ve soyadının baş harfi gösterilir; sıralamada görünmek istemeyen üye panelinden gizlenebilir.",
          "Pazarlama amaçlı ticari elektronik ileti yalnızca ayrıca verilen onayla gönderilir.",
        ],
      },
      {
        baslik: "Aktarım",
        metin: [
          "Veriler; barındırma ve veritabanı hizmeti (Supabase, Vercel), ödeme kuruluşu ve muhasebe hizmeti sağlayıcılarıyla, hizmetin gerektirdiği ölçüde paylaşılır. Barındırma hizmetleri yurt dışında bulunabileceğinden aktarım KVKK md. 9 hükümlerine uygun olarak yapılır.",
        ],
      },
      {
        baslik: "Haklarınız",
        metin: [
          "KVKK md. 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Başvurularınızı " + SITE.eposta + " adresine iletebilirsiniz.",
        ],
      },
    ],
  },
  {
    slug: "uyelik-sozlesmesi",
    baslik: "Üyelik ve Kullanım Koşulları",
    bolumler: [
      {
        metin: [
          "Üyelik, bir ürün satın alındığında SATICI tarafından oluşturulur ve giriş bilgileri üyeye iletilir. Üye, ilk girişte şifresini değiştirmekle ve giriş bilgilerini gizli tutmakla yükümlüdür.",
          "Hesap tek kişiliktir. Aynı hesabın birden fazla kişi tarafından kullanılması, içeriklerin kaydedilmesi, indirilmesi veya üçüncü kişilerle paylaşılması yasaktır ve erişimin kapatılma sebebidir.",
          "Üyenin yüklediği ödev dosyalarında müşteri adı, telefon numarası, adres gibi üçüncü kişilere ait kişisel veriler kapatılmış olmalıdır; aksi halde teslim kabul edilmez.",
          "Üye, teslim ettiği içeriklerin kendisine ait olduğunu beyan eder. Üye ayrıca itiraz etmedikçe teslim edilen içerikler eğitimde örnek olarak gösterilebilir.",
          "SATICI, eğitim içeriklerini güncelleme ve geliştirme hakkını saklı tutar.",
        ],
      },
    ],
  },
  {
    slug: "lig-kurallari",
    baslik: "Merdiven Ligi Katılım Koşulları",
    bolumler: [
      {
        metin: [
          "Merdiven Ligi, aynı dönemde eğitime başlayan katılımcıların ödev ve izleme performansına göre puan topladığı bir uygulama yarışmasıdır. Katılım ücretsiz ve isteğe bağlıdır; ayrıca bir bedel alınmaz.",
          "Kazanan kura ile değil, sitede ilan edilen puan kurallarına göre belirlenir. Puan eşitliğinde sırasıyla: zamanında tamamlanan zorunlu ödev sayısı, sipariş sayısı ve son ödevin teslim zamanı belirleyicidir.",
          "Zorunlu ödevlerin tamamını teslim etmeyen katılımcı, puanı ne olursa olsun kazanan olamaz.",
          "Ödül, bir sonraki basamağın ücretsiz erişimidir; bir sonraki dönemde kullanılır, devredilemez ve nakde çevrilemez.",
          "Sahte veya başkasına ait kanıt gönderen katılımcının puanları sıfırlanır. Puan itirazları, haftalık sıralama ilan edildikten sonra 48 saat içinde yapılır.",
        ],
      },
    ],
  },
  {
    slug: "cerez-politikasi",
    baslik: "Çerez Politikası",
    bolumler: [
      {
        metin: [
          "Bu sitede yalnızca zorunlu çerezler kullanılır: üye girişinin açık kalması ve güvenlik için oturum çerezleri. Reklam veya izleme çerezi kullanılmaz.",
          "İleride analiz veya reklam çerezi eklenirse bu politika güncellenir ve açık onayınız alınır.",
        ],
      },
    ],
  },
];
