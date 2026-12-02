import { urunler } from "@/lib/veri";
import { SayfaBasi } from "@/components/SayfaBasi";
import { UrunKarti } from "@/components/UrunKarti";

export const metadata = { title: "Atölyeler" };
export const revalidate = 300;

export default async function Atolyeler() {
  const liste = await urunler(["atolye"]);
  return (
    <>
      <SayfaBasi ust="Atölyeler" baslik="Tek konu, tek oturum" metin="Merdivenin dışında, tek bir sorunu çözen kısa eğitimler. Satın aldığın atölye panelinde açılır." />
      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {liste.map((u) => <UrunKarti key={u.slug} u={u} />)}
        </div>
      </section>
    </>
  );
}
