export function SayfaBasi({ ust, baslik, metin, children }: { ust: string; baslik: React.ReactNode; metin?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="border-b border-cizgi">
      <div className="wrap py-14 lg:py-20">
        <p className="ust-etiket giris-anim">{ust}</p>
        <h1 className="baslik giris-anim mt-3 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)]">{baslik}</h1>
        {metin && <p className="giris-anim-2 mt-5 max-w-2xl text-lg leading-relaxed text-soluk">{metin}</p>}
        {children && <div className="giris-anim-3 mt-8">{children}</div>}
      </div>
    </section>
  );
}
