import Link from "next/link";
import { uyeGerekli } from "@/lib/oturum";
import { cikisYap } from "@/app/giris/actions";

export default async function PanelDuzeni({ children }: { children: React.ReactNode }) {
  const { profil } = await uyeGerekli();
  return (
    <div className="wrap py-8 lg:py-12">
      <div className="flex flex-col gap-4 border-b border-cizgi pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="ust-etiket">Panelim</p>
          <p className="baslik mt-1 text-4xl">Merhaba {profil.full_name.split(" ")[0] || ""}</p>
        </div>
        <nav aria-label="Panel menüsü" className="flex flex-wrap gap-2">
          <Link href="/panel" className="btn-cizgi btn-kucuk">Eğitimlerim</Link>
          <Link href="/panel/odevler" className="btn-cizgi btn-kucuk">Ödevlerim</Link>
          <Link href="/panel/gunluk" className="btn-cizgi btn-kucuk">Günlük görevler</Link>
          <Link href="/lig" className="btn-cizgi btn-kucuk">Lig</Link>
          <Link href="/panel/hesap" className="btn-cizgi btn-kucuk">Hesabım</Link>
          <form action={cikisYap}><button className="btn btn-kucuk text-soluk hover:text-murekkep">Çıkış</button></form>
        </nav>
      </div>
      <div className="pt-8">{children}</div>
    </div>
  );
}
