import Image from "next/image";
import Link from "next/link";
import { urunler, ligDonemleri, ligTablosu } from "@/lib/veri";
import { Fiyat } from "@/components/Fiyat";
import { tl } from "@/lib/site";

export const revalidate = 300;

const SSS = [
  ["Eğitim canlı mı, kayıtlı mı?", "Kayıtlı video. Dersler 4-10 dakika; istediğin saatte izlersin. Merdiven Ligi dönemleri 4 hafta sürer ve aynı dönemde başlayanlarla birlikte ilerlersin."],
  ["Hiç deneyimim yok, İlk Basamak bana uyar mı?", "Uyar. İlk Basamak hesap açmaktan başlar; Instagram, Facebook ve WhatsApp Business'ı ekranda adım adım birlikte kurarsın."],
  ["Reklama para vermem gerekiyor mu?", "İlk Basamak'ta hayır. Reklam Yükseliş'in konusu; orada küçük bir günlük bütçeyle test etmeyi öğrenirsin."],
  ["Satın aldıktan sonra ne oluyor?", "Ödemeyi Shopier üzerinden yaparsın, ardından giriş linkin e-postana gelir; şifreni belirleyip hemen başlarsın. Panelinde dersleri izler, ödevlerini yükler, puanını ve sıranı görürsün."],
  ["Merdiven Ligi'ni nasıl kazanırım?", "İstediğin gün başla; saat senin için başlar. 30 gün içinde 4 zorunlu ödevi tamamla ve 180 puana ulaş, atölyelerden seçtiğin bir eğitim hediye. Sıralamada aynı ay başlayanlarla yarışırsın."],
];

export default async function AnaSayfa() {
  const tum = await urunler();
  const merdiven = tum.filter((u) => u.kind === "merdiven");
  const paket = tum.find((u) => u.kind === "paket");
  const atolyeler = tum.filter((u) => u.kind === "atolye");
  const icerik = tum.filter((u) => u.kind === "icerik");
  const hizmetler = tum.filter((u) => u.kind === "hizmet");
  const donemler = (await ligDonemleri()).filter((d) => d.is_active);
  const lig = donemler[0] ? (await ligTablosu(donemler[0].id)).slice(0, 5) : [];
  const ilk = merdiven[0];

  return (
    <>
      {/* Kahraman */}
      <section className="relative overflow-hidden border-b border-cizgi">
        <div className="wrap grid min-h-[calc(100dvh-4rem)] items-center gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-0">
          <div className="giris-anim">
            <p className="ust-etiket">Dükkânı olan, evden üreten, stoksuz satan: herkes için</p>
            <h1 className="baslik mt-4 text-[clamp(3rem,8vw,6.5rem)]">
              Sosyal medyadan <span className="vurgu">ilk siparişine</span> adım adım
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soluk">
              Satış Merdiveni üç basamaklı bir video eğitim: önce vitrinini kurarsın, sonra reklamla büyürsün, en sonda işi otomatiğe bağlarsın.
              {ilk ? <> İlk Basamak <s className="text-kirmizi">{tl(ilk.old_price)}</s> <strong className="text-murekkep">{tl(ilk.price)}</strong>.</> : null}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/egitim/ilk-basamak" className="btn-ana">İlk Basamak&apos;ı incele</Link>
              <Link href="/merdiven" className="btn-cizgi">Merdiveni gör</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-cizgi pt-6">
              <div><dt className="text-xs text-soluk">Basamak</dt><dd className="baslik text-3xl">3</dd></div>
              <div><dt className="text-xs text-soluk">Kısa ders</dt><dd className="baslik text-3xl">74</dd></div>
              <div><dt className="text-xs text-soluk">Lig dönemi</dt><dd className="baslik text-3xl">4 hafta</dd></div>
            </dl>
          </div>
          <div className="giris-anim-2 relative mx-auto w-full max-w-md self-end lg:max-w-none">
            <div className="absolute inset-x-6 bottom-0 top-16 rounded-t-[2.5rem] bg-sari" aria-hidden />
            <Image src="/img/berkay.webp" alt="Berkay Işık" width={900} height={1440} priority className="relative mx-auto h-auto w-[78%] lg:w-[86%]" />
          </div>
        </div>
      </section>

      {/* Merdiven */}
      <section id="merdiven" className="border-b border-cizgi py-20 lg:py-28">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="ust-etiket">Satış Merdiveni</p>
            <h2 className="baslik mt-3 text-5xl sm:text-6xl">Üç basamak, tek yol</h2>
            <p className="mt-4 text-lg text-soluk">Her basamak bir sonrakine hazırlar. Bitirdiğin basamakta neyin eksik kaldığını zaten görmüş olursun.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-end">
            {merdiven.map((u, i) => (
              <Link key={u.slug} href={`/egitim/${u.slug}`} className="kart flex flex-col p-7" style={{ minHeight: `${22 + i * 3}rem` }}>
                <span className="baslik text-6xl text-sari [-webkit-text-stroke:1.5px_var(--color-murekkep)]">{i + 1}</span>
                <h3 className="baslik mt-4 text-3xl">{u.title}</h3>
                <p className="mt-1 font-medium">{u.tagline}</p>
                <ul className="mt-5 space-y-2 text-sm text-soluk">
                  {u.bullets.slice(0, 4).map((b) => <li key={b} className="flex gap-2"><span aria-hidden>→</span>{b}</li>)}
                </ul>
                <div className="mt-auto pt-6"><Fiyat fiyat={u.price} eski={u.old_price} /></div>
              </Link>
            ))}
          </div>
          {paket && (
            <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-murekkep p-7 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="baslik text-3xl">{paket.title}: üçü birden</p>
                <p className="mt-1 text-white/70">{paket.description}</p>
              </div>
              <div className="flex items-center gap-5">
                <p className="flex items-baseline gap-2"><s className="text-white/50">{tl(paket.old_price)}</s><span className="baslik text-4xl text-sari">{tl(paket.price)}</span></p>
                <Link href="/egitim/merdiven-paketi" className="btn-sari">Paketi incele</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lig */}
      <section className="border-b border-cizgi bg-murekkep py-20 text-white lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Merdiven Ligi</p>
            <h2 className="baslik mt-3 text-5xl sm:text-6xl">İzlemek değil, <span className="text-sari">yapmak</span> puan getirir</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              İstediğin gün başla, 30 gün boyunca uygula. Her ödev, her günlük içerik ve izlenen her ders puan getirir; aynı ay başlayanlarla sıralanırsın.
              30 günde 180 puana ulaşan herkes atölyelerden seçtiği bir eğitimi hediye olarak alır.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/lig" className="btn-sari">Sıralamayı gör</Link>
              <Link href="/hukuki/lig-kurallari" className="btn border border-white/40 text-white hover:-translate-y-0.5 hover:bg-white hover:text-murekkep">Kuralları oku</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <p className="text-sm text-white/60">{donemler[0]?.name ?? "Örnek sıralama"}</p>
            <ol className="mt-4 divide-y divide-white/10">
              {(lig.length ? lig.map((s) => ({ ad: s.display_name, puan: s.toplam })) : [
                { ad: "Ayşe Y.", puan: 142 }, { ad: "Mehmet K.", puan: 128 }, { ad: "Zeynep A.", puan: 117 }, { ad: "Emre T.", puan: 96 }, { ad: "Selin D.", puan: 88 },
              ]).map((s, i) => (
                <li key={i} className="flex items-center justify-between py-3">
                  <span className="flex items-center gap-4"><span className={`baslik w-6 text-2xl ${i === 0 ? "text-sari" : "text-white/40"}`}>{i + 1}</span>{s.ad}</span>
                  <span className="baslik text-2xl">{s.puan}</span>
                </li>
              ))}
            </ol>
            {!lig.length && <p className="mt-3 text-xs text-white/40">İlk dönem başladığında gerçek sıralama burada görünür.</p>}
          </div>
        </div>
      </section>

      {/* Atölyeler */}
      <section className="border-b border-cizgi py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="ust-etiket">Atölyeler</p>
              <h2 className="baslik mt-3 text-5xl sm:text-6xl">Tek konu, tek oturum</h2>
            </div>
            <Link href="/atolyeler" className="btn-cizgi self-start sm:self-auto">Tüm atölyeler</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {atolyeler.slice(0, 6).map((u) => (
              <Link key={u.slug} href={`/egitim/${u.slug}`} className="kart flex flex-col p-6">
                <h3 className="text-lg font-semibold">{u.title}</h3>
                <p className="mt-1 text-sm text-soluk">{u.tagline}</p>
                <div className="mt-auto pt-6"><Fiyat fiyat={u.price} not={u.price_note} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hazır içerik + hizmetler */}
      <section className="border-b border-cizgi py-20 lg:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <div className="kart flex flex-col p-8">
            <p className="ust-etiket">Hazır içerik paketleri</p>
            <h2 className="baslik mt-3 text-4xl sm:text-5xl">İçerik üretmeye vaktin yoksa</h2>
            <p className="mt-4 text-soluk">Kategorine göre hazırlanmış Reels, post ve story; açıklamalarıyla birlikte. İndir, paylaş.</p>
            <ul className="mt-6 divide-y divide-cizgi text-sm">
              {[...new Set(icerik.map((u) => u.category))].map((k) => (
                <li key={k} className="flex justify-between py-3"><span className="font-medium">{k}</span><span className="text-soluk">7 içerik {tl(500)} · 30 içerik {tl(1000)}</span></li>
              ))}
            </ul>
            <Link href="/hazir-icerik" className="btn-ana mt-8 self-start">Paketleri gör</Link>
          </div>
          <div className="kart flex flex-col p-8">
            <p className="ust-etiket">Hizmetler</p>
            <h2 className="baslik mt-3 text-4xl sm:text-5xl">Hesabını biz yönetelim</h2>
            <p className="mt-4 text-soluk">Öğrenmek yerine işi bize bırakmak isteyenler için sosyal medya ve reklam yönetimi.</p>
            <ul className="mt-6 divide-y divide-cizgi text-sm">
              {hizmetler.map((h) => <li key={h.slug} className="flex justify-between gap-4 py-3"><span className="font-medium">{h.title}</span><span className="text-right text-soluk">{h.tagline}</span></li>)}
            </ul>
            <Link href="/hizmetler" className="btn-ana mt-8 self-start">Teklif iste</Link>
          </div>
        </div>
      </section>

      {/* Biz kimiz */}
      <section className="border-b border-cizgi py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Image src="/img/ekip.webp" alt="Berkay Işık ve Onur Altunay" width={640} height={640} className="mx-auto w-full max-w-sm rounded-full" />
          <div>
            <p className="ust-etiket">Biz kimiz</p>
            <h2 className="baslik mt-3 text-5xl sm:text-6xl">Berkay Işık ve Onur Altunay</h2>
            <p className="mt-5 text-lg leading-relaxed text-soluk">
              @etkilesimsihirbazi&apos;nda her gün sosyal medya, etkileşim ve satış üzerine içerik üretiyoruz. Biz de sosyal medyadan satış yapıyoruz;
              eğitimde anlattığımız her adımı kendi hesaplarımızda deniyoruz.
            </p>
            <a href="https://www.instagram.com/etkilesimsihirbazi/" target="_blank" rel="noreferrer" className="btn-cizgi mt-8">Instagram&apos;da takip et</a>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="ust-etiket">Sık sorulanlar</p>
            <h2 className="baslik mt-3 text-5xl sm:text-6xl">Aklındaki sorular</h2>
          </div>
          <div className="divide-y divide-cizgi border-y border-cizgi">
            {SSS.map(([s, c]) => (
              <details key={s} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {s}<span className="text-2xl transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-soluk">{c}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
