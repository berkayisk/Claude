import { SifirlamaFormu } from "./Form";

export const metadata = { title: "Şifremi unuttum" };

export default async function SifremiUnuttum({ searchParams }: { searchParams: Promise<{ gecersiz?: string }> }) {
  const { gecersiz } = await searchParams;
  return (
    <section className="wrap grid min-h-[70dvh] max-w-md content-center py-16">
      <h1 className="baslik text-5xl">Şifremi unuttum</h1>
      <p className="mt-3 text-soluk">
        {gecersiz ? "Tıkladığın linkin süresi dolmuş. " : ""}Shopier&apos;da kullandığın e-postayı yaz; şifreni belirleyebileceğin bir link gönderelim.
      </p>
      <div className="mt-8"><SifirlamaFormu /></div>
    </section>
  );
}
