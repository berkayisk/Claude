import Link from "next/link";

export default function Bulunamadi() {
  return (
    <div className="wrap py-24 text-center">
      <p className="ust-etiket">404</p>
      <h1 className="baslik mt-3 text-5xl">Bu basamak yok</h1>
      <p className="mt-4 text-soluk">Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p>
      <Link href="/" className="btn-ana mt-8">Ana sayfaya dön</Link>
    </div>
  );
}
