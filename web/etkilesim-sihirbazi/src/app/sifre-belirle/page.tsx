import Link from "next/link";
import { oturum } from "@/lib/oturum";
import { SifreFormu } from "./Form";

export const metadata = { title: "Şifre belirle" };
export const dynamic = "force-dynamic";

export default async function SifreBelirle() {
  const { profil } = await oturum();
  return (
    <section className="wrap grid min-h-[70dvh] max-w-md content-center py-16">
      <h1 className="baslik text-5xl">Şifreni belirle</h1>
      {profil ? (
        <>
          <p className="mt-3 text-soluk">Hoş geldin{profil.full_name ? `, ${profil.full_name.split(" ")[0]}` : ""}! Bundan sonra {profil.email} ve bu şifreyle giriş yapacaksın.</p>
          <div className="mt-8"><SifreFormu /></div>
        </>
      ) : (
        <p className="mt-3 text-soluk">Linkin süresi dolmuş ya da daha önce kullanılmış. <Link href="/sifremi-unuttum" className="underline">Yeni link iste</Link>.</p>
      )}
    </section>
  );
}
