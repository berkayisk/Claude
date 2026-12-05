import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";

const MENU = [
  ["/yonetim", "Özet"], ["/yonetim/siparisler", "Shopier siparişleri"], ["/yonetim/uyeler", "Üyeler"], ["/yonetim/odevler", "Ödevler"], ["/yonetim/gunluk", "Günlük görevler"], ["/yonetim/puanlar", "Puanlar"],
  ["/yonetim/donemler", "Dönemler"], ["/yonetim/icerik", "Dersler ve ödevler"], ["/yonetim/urunler", "Ürünler ve fiyatlar"], ["/yonetim/talepler", "Talepler"],
];

export default async function YonetimDuzeni({ children }: { children: React.ReactNode }) {
  await yoneticiGerekli();
  return (
    <div className="wrap py-8 lg:py-10">
      <div className="border-b border-cizgi pb-5">
        <p className="ust-etiket">Yönetim paneli</p>
        <nav aria-label="Yönetim menüsü" className="mt-3 flex flex-wrap gap-2">
          {MENU.map(([href, ad]) => <Link key={href} href={href} className="btn-cizgi btn-kucuk">{ad}</Link>)}
        </nav>
      </div>
      <div className="pt-8">{children}</div>
    </div>
  );
}
