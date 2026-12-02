import { notFound } from "next/navigation";
import { HUKUKI_SAYFALAR } from "@/lib/hukuki";

export function generateStaticParams() {
  return HUKUKI_SAYFALAR.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: HUKUKI_SAYFALAR.find((x) => x.slug === slug)?.baslik ?? "Sözleşme" };
}

export default async function Hukuki({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = HUKUKI_SAYFALAR.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <article className="wrap max-w-3xl py-14 lg:py-20">
      <h1 className="baslik text-5xl">{s.baslik}</h1>
      <div className="mt-10 space-y-8 leading-relaxed">
        {s.bolumler.map((b, i) => (
          <section key={i}>
            {b.baslik && <h2 className="mb-2 text-lg font-semibold">{b.baslik}</h2>}
            {b.metin.map((p, j) => <p key={j} className="mt-2 text-soluk">{p}</p>)}
          </section>
        ))}
      </div>
    </article>
  );
}
