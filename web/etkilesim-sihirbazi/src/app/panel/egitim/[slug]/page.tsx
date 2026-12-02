import Link from "next/link";
import { notFound } from "next/navigation";
import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, urunMufredati, ilerlemem, sure } from "@/lib/panel";
import { Cubuk } from "@/components/Cubuk";

export const dynamic = "force-dynamic";

export default async function EgitimPaneli({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { kullanici, sb } = await uyeGerekli();
  const kayit = (await kayitlarim(sb, kullanici.id)).find((k) => k.products.slug === slug);
  if (!kayit) notFound();
  const mods = await urunMufredati(sb, kayit.product_id);
  const ilerleme = await ilerlemem(sb, kullanici.id);
  const dersler = mods.flatMap((m) => m.lessons);
  const biten = dersler.filter((d) => ilerleme.get(d.id)?.completed).length;

  return (
    <div>
      <Link href="/panel" className="alt-cizgi text-sm text-soluk">← Eğitimlerim</Link>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="baslik text-5xl">{kayit.products.title}</h1>
        <Link href="/panel/odevler" className="btn-cizgi btn-kucuk self-start">Ödevlerim</Link>
      </div>
      <div className="mt-6 max-w-xl"><Cubuk yuzde={dersler.length ? (100 * biten) / dersler.length : 0} etiket={`${biten} / ${dersler.length} ders izlendi`} /></div>
      <div className="mt-8 space-y-4">
        {mods.map((m, i) => {
          const mb = m.lessons.filter((d) => ilerleme.get(d.id)?.completed).length;
          return (
            <section key={m.id} className="kart overflow-hidden">
              <div className="flex items-center justify-between border-b border-cizgi px-5 py-4">
                <h2 className="font-semibold"><span className="text-soluk">Modül {i} · </span>{m.title}</h2>
                <span className="text-xs text-soluk">{mb}/{m.lessons.length}</span>
              </div>
              <ol>
                {m.lessons.map((d) => {
                  const p = ilerleme.get(d.id);
                  const yuzde = d.duration_sec ? Math.min(100, Math.round((100 * (p?.watched_sec ?? 0)) / d.duration_sec)) : 0;
                  return (
                    <li key={d.id} className="border-b border-cizgi/60 last:border-0">
                      <Link href={`/panel/egitim/${slug}/${d.id}`} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-zemin">
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${p?.completed ? "bg-yesil text-white" : "border border-cizgi text-soluk"}`} aria-label={p?.completed ? "İzlendi" : "İzlenmedi"}>
                          {p?.completed ? "✓" : "▶"}
                        </span>
                        <span className="flex-1">
                          <span className="block text-[15px] font-medium">{d.title}</span>
                          {!p?.completed && yuzde > 0 && <span className="text-xs text-soluk">%{yuzde} izlendi</span>}
                        </span>
                        <span className="text-xs tabular-nums text-soluk">{sure(d.duration_sec)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
