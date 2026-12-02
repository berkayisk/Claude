import Link from "next/link";
import { notFound } from "next/navigation";
import { uyeGerekli } from "@/lib/oturum";
import { kayitlarim, urunMufredati, ilerlemem } from "@/lib/panel";
import { yoneticiIstemci } from "@/lib/supabase/admin";
import { Oynatici } from "./Oynatici";

export const dynamic = "force-dynamic";

async function videoAdresi(yol: string | null) {
  if (!yol) return null;
  if (/^https?:\/\//.test(yol)) return yol;
  const { data } = await yoneticiIstemci().storage.from("videolar").createSignedUrl(yol, 60 * 60 * 3);
  return data?.signedUrl ?? null;
}

export default async function DersSayfasi({ params }: { params: Promise<{ slug: string; ders: string }> }) {
  const { slug, ders } = await params;
  const { kullanici, sb } = await uyeGerekli();
  const kayit = (await kayitlarim(sb, kullanici.id)).find((k) => k.products.slug === slug);
  if (!kayit) notFound();
  const mods = await urunMufredati(sb, kayit.product_id);
  const dersler = mods.flatMap((m) => m.lessons.map((l) => ({ ...l, modul: m.title })));
  const i = dersler.findIndex((d) => d.id === ders);
  if (i < 0) notFound();
  const d = dersler[i];
  const ilerleme = await ilerlemem(sb, kullanici.id);
  const p = ilerleme.get(d.id);
  const kaynak = await videoAdresi(d.video_path);
  const modulDersleri = dersler.filter((x) => x.module_id === d.module_id);
  const modulunSonDersi = modulDersleri[modulDersleri.length - 1]?.id === d.id;
  const { data: odevler } = await sb.from("assignments").select("code, title").eq("module_id", d.module_id);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        <Link href={`/panel/egitim/${slug}`} className="alt-cizgi text-sm text-soluk">← {kayit.products.title}</Link>
        <p className="ust-etiket mt-4">{d.modul}</p>
        <h1 className="baslik mt-1 text-4xl sm:text-5xl">{d.title}</h1>
        <div className="mt-6"><Oynatici dersId={d.id} kaynak={kaynak} baslangic={p?.position_sec ?? 0} tamam={!!p?.completed} /></div>
        {d.summary && <p className="mt-6 max-w-2xl leading-relaxed text-soluk">{d.summary}</p>}
        {odevler && odevler.length > 0 && modulunSonDersi && (
          <div className="mt-6 rounded-2xl bg-sari-acik p-5">
            <p className="font-semibold">Bu modülün ödevi: {odevler.map((o) => `${o.code} ${o.title}`).join(", ")}</p>
            <Link href="/panel/odevler" className="btn-ana btn-kucuk mt-3">Ödevi teslim et</Link>
          </div>
        )}
        <div className="mt-8 flex justify-between gap-3">
          {i > 0 ? <Link href={`/panel/egitim/${slug}/${dersler[i - 1].id}`} className="btn-cizgi">← Önceki ders</Link> : <span />}
          {i < dersler.length - 1 && <Link href={`/panel/egitim/${slug}/${dersler[i + 1].id}`} className="btn-ana">Sonraki ders →</Link>}
        </div>
      </div>
      <aside className="kart h-fit max-h-[80vh] overflow-y-auto lg:sticky lg:top-24">
        {mods.map((m) => (
          <div key={m.id}>
            <p className="sticky top-0 border-b border-cizgi bg-yuzey px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-soluk">{m.title}</p>
            {m.lessons.map((l) => (
              <Link key={l.id} href={`/panel/egitim/${slug}/${l.id}`} aria-current={l.id === d.id ? "page" : undefined}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-zemin ${l.id === d.id ? "bg-sari-acik font-semibold" : ""}`}>
                <span className={ilerleme.get(l.id)?.completed ? "text-yesil" : "text-soluk"} aria-hidden>{ilerleme.get(l.id)?.completed ? "✓" : "○"}</span>
                {l.title}
              </Link>
            ))}
          </div>
        ))}
      </aside>
    </div>
  );
}
