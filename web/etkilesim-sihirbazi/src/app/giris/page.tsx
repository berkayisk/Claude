import Link from "next/link";
import { redirect } from "next/navigation";
import { oturum } from "@/lib/oturum";
import { whatsappLink } from "@/lib/site";
import { GirisFormu } from "./GirisFormu";

export const metadata = { title: "Giriş" };

export default async function Giris({ searchParams }: { searchParams: Promise<{ sonra?: string }> }) {
  const { sonra } = await searchParams;
  const { profil } = await oturum();
  if (profil) redirect("/panel");
  return (
    <section className="wrap grid min-h-[70dvh] max-w-md content-center py-16">
      <h1 className="baslik text-5xl">Giriş yap</h1>
      <p className="mt-3 text-soluk">Giriş bilgilerin eğitimi satın aldıktan sonra WhatsApp&apos;tan gönderildi.</p>
      <div className="mt-8"><GirisFormu sonra={sonra} /></div>
      <p className="mt-5 text-sm text-soluk">
        Şifreni mi unuttun? <a className="underline" href={whatsappLink("Merhaba, şifremi unuttum.")} target="_blank" rel="noreferrer">WhatsApp&apos;tan yaz</a>, yenisini gönderelim.
        Henüz eğitimin yoksa <Link href="/merdiven" className="underline">Satış Merdiveni&apos;ne bak</Link>.
      </p>
    </section>
  );
}
