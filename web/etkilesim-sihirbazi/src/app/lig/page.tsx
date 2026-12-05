import Link from "next/link";
import { ligDonemleri, ligTablosu } from "@/lib/veri";
import { SayfaBasi } from "@/components/SayfaBasi";
import { oturum } from "@/lib/oturum";

export const metadata = { title: "Merdiven Ligi" };
export const dynamic = "force-dynamic";

export default async function Lig({ searchParams }: { searchParams: Promise<{ donem?: string }> }) {
  const { donem } = await searchParams;
  const donemler = await ligDonemleri();
  const secili = donemler.find((d) => d.id === donem) ?? donemler.find((d) => d.is_active) ?? donemler[0];
  const tablo = secili ? await ligTablosu(secili.id) : [];
  const { kullanici } = await oturum();

  return (
    <>
      <SayfaBasi
        ust="Merdiven Ligi"
        baslik={<>İzlemek değil, <span className="vurgu">yapmak</span> puan getirir</>}
        metin="Ödevler, günlük içerik ve izlenen dersler puan getirir. Başladığın günden itibaren 30 gün içinde 4 zorunlu ödevi tamamlayıp 180 puana ulaşan herkes, atölyelerden seçtiği bir eğitimi hediye olarak alır. Sıralama, aynı ay başlayanlar arasındadır."
      >
        <Link href="/hukuki/lig-kurallari" className="btn-cizgi">Katılım koşulları</Link>
      </SayfaBasi>
      <section className="py-14">
        <div className="wrap">
          {donemler.length > 1 && (
            <nav aria-label="Aylar" className="mb-6 flex flex-wrap gap-2">
              {donemler.map((d) => (
                <Link key={d.id} href={`/lig?donem=${d.id}`} className={`btn-kucuk ${d.id === secili?.id ? "btn-ana" : "btn-cizgi"}`}>{d.name}</Link>
              ))}
            </nav>
          )}
          {!secili ? (
            <div className="kart p-10 text-center">
              <p className="baslik text-3xl">Sıralama yakında</p>
              <p className="mt-2 text-soluk">İlk katılımcılar başladığında, aynı ay başlayanların sıralaması burada görünür.</p>
            </div>
          ) : (
            <div className="kart overflow-hidden">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-cizgi p-5">
                <h2 className="text-lg font-semibold">{secili.name}</h2>
                <p className="text-sm text-soluk">{tablo.length} katılımcı · hediye sıralamaya değil 30 günde 180 puana bağlı</p>
              </div>
              <div className="overflow-x-auto">
                <table className="tablo min-w-[720px]">
                  <thead>
                    <tr><th className="w-14">Sıra</th><th>Katılımcı</th><th className="text-right">Ödev</th><th className="text-right">İzleme</th><th className="text-right">Günlük</th><th className="text-right">Bonus</th><th className="text-right">Toplam</th><th>Zorunlular</th><th>Hediye</th></tr>
                  </thead>
                  <tbody>
                    {tablo.length === 0 && <tr><td colSpan={9} className="py-10 text-center text-soluk">Henüz puan yok.</td></tr>}
                    {tablo.map((s, i) => (
                      <tr key={s.user_id} className={s.user_id === kullanici?.id ? "bg-sari-acik" : ""}>
                        <td className={`baslik text-2xl ${i === 0 ? "text-murekkep" : "text-soluk"}`}>{i + 1}</td>
                        <td className="font-medium">{s.display_name}{s.user_id === kullanici?.id && <span className="ml-2 text-xs text-soluk">(sen)</span>}<div className="text-xs font-normal text-soluk">Derslerin %{s.izleme_yuzde}&apos;i izlendi</div></td>
                        <td className="text-right tabular-nums">{s.odev_puani}</td>
                        <td className="text-right tabular-nums">{s.izleme_puani}</td>
                        <td className="text-right tabular-nums">{s.gunluk_puani}</td>
                        <td className="text-right tabular-nums">{s.bonus_puani}</td>
                        <td className="baslik text-right text-2xl">{s.toplam}</td>
                        <td>{s.zorunlu_tamam ? <span className="rozet bg-yesil/10 text-yesil">Tamam</span> : <span className="rozet bg-cizgi text-soluk">Eksik</span>}</td>
                        <td>{s.hediye ? <span className="rozet bg-sari-acik text-murekkep">Kazandı</span> : <span className="text-soluk">–</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
