// Hukuki metin TASLAKLARI. Yayından önce [köşeli parantezli] alanları doldur ve bir avukata kontrol ettir.
// Satış Shopier'da yapıldığı için Mesafeli Satış Sözleşmesi ve Ön Bilgilendirme Formu Shopier ürün sayfasında / ödeme adımında yer alır.
// Bu sitede yalnızca üyelik, KVKK, lig ve çerez metinleri bulunur. Dayanak: 6698 sayılı KVKK, 6563 sayılı Kanun.
import { SITE } from "./site";

const S = SITE.sirket;
const satici = `${S.unvan}, ${S.adres}, ${S.vergiDairesiNo}, ${S.mersis}, Telefon: ${S.telefon}, E-posta: ${SITE.eposta}, KEP: ${S.kep}`;

export type HukukiSayfa = { slug: string; baslik: string; bolumler: { baslik?: string; metin: string[] }[] };

export const HUKUKI_SAYFALAR: HukukiSayfa[] = [
  {
    slug: "kvkk",
    baslik: "KVKK Aydınlatma Metni",
    bolumler: [
      { baslik: "Veri sorumlusu", metin: [satici] },
      {
        baslik: "İşlenen kişisel veriler",
        metin: [
          "Kimlik ve iletişim: ad, soyad, telefon, e-posta, Instagram kullanıcı adı. Müşteri işlem: satın alınan ürünler ve Shopier sipariş bilgisi (ödeme Shopier'da yapılır; kart bilgileri bize ulaşmaz). Eğitim kullanımı: izlenen dersler, izleme süreleri, ödev teslimleri ve puanlar. İşlem güvenliği: giriş kayıtları, IP adresi.",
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
          "Veriler; barındırma ve veritabanı hizmeti (Supabase, Vercel), satış platformu (Shopier) ve muhasebe hizmeti sağlayıcılarıyla, hizmetin gerektirdiği ölçüde paylaşılır. Barındırma hizmetleri yurt dışında bulunabileceğinden aktarım KVKK md. 9 hükümlerine uygun olarak yapılır.",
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
          "Eğitimlerin satışı Shopier üzerinden yapılır. Satış, ödeme, teslim, cayma ve iade koşulları Shopier'daki ürün sayfasında ve ödeme adımında sunulan Ön Bilgilendirme Formu ile Mesafeli Satış Sözleşmesi'ne tabidir. Bu site yalnızca satın alınan eğitimlerin izlendiği üye alanıdır.",
          "Üyelik, Shopier siparişi onaylandığında Shopier'a bildirilen e-posta adresiyle otomatik oluşturulur ve bu adrese şifre belirleme linki gönderilir. Üye, şifresini kendisi belirlemekle ve giriş bilgilerini gizli tutmakla yükümlüdür.",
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
          "Merdiven Ligi, eğitimi satın alan katılımcıların ödev, günlük içerik ve izleme performansına göre puan topladığı bir uygulama programıdır. Katılım ücretsiz ve isteğe bağlıdır; ayrıca bir bedel alınmaz.",
          "Her katılımcının süresi kendi başlangıcından işler: eğitime ilk erişim günü 1. gündür, program 30 gün sürer. Ödev son günleri de bu başlangıca göre hesaplanır.",
          "Ödül sıralamaya bağlı değildir. 30 gün içinde 4 zorunlu ödevin tamamı onaylanan ve en az 180 puana ulaşan her katılımcı, Atölyeler arasından seçtiği bir eğitimin ücretsiz erişimini kazanır.",
          "Ödül hesap başına bir kez verilir; devredilemez ve nakde çevrilemez. 30. günden sonra kazanılan puanlar sıralamada görünür ama ödül hesabına girmez.",
          "Sıralama, aynı takvim ayında başlayan katılımcılar arasında yapılır ve yalnızca görünürlük amaçlıdır; ayın ilk üç katılımcısı @etkilesimsihirbazi hesabında tanıtılabilir.",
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
