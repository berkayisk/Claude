import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, OffthreadVideo, Sequence } from "remotion";
import plan from "./plan.json";

// Online etkinlik (24 Kasım 21.00, Zoom) davet videosu. Sade hareketli yazı + kodla çizilmiş görseller. Marka adı yok (voice.md).
// Kanal renkleri: lacivert + turuncu + krem. Instagram güvenli bölgesi: önemli her şey x 60–950 (ortalı 80–1000), y 250–1500.
const R = { lacivert: "#021A3B", kart: "#0B1A33", turuncu: "#F67102", krem: "#F4F1E2", pembe: "#E6245E", yesil: "#2ED47A", soluk: "#8FA0BF" };
const POP = "'PoppinsF', sans-serif";
type VO = { k: string; metin: string; bas: number; son: number };
const VOS = plan.vo as VO[];
const n = (k: string) => VOS.find((v) => v.k === k)!.bas;
const kl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sp = (t: number, b: number, d = 12) => spring({ frame: Math.max(0, (t - b) * 30), fps: 30, config: { damping: d, mass: 0.7 } });

const Font: React.FC = () => (
  <style>{`
    @font-face { font-family: 'PoppinsF'; font-weight: 600; src: url(${staticFile("fonts/Poppins-SemiBold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 700; src: url(${staticFile("fonts/Poppins-Bold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 800; src: url(${staticFile("fonts/Poppins-ExtraBold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 900; src: url(${staticFile("fonts/Poppins-Black.ttf")}); }
  `}</style>
);

// ---------- görseller (kodla) ----------
const Ikon: React.FC<{ tip: "para" | "kutu" | "harita" | "magaza" | "telefon" | "kisi" | "grafik" | "saat" | "pin" | "soru"; boy?: number; renk?: string }> = ({ tip, boy = 160, renk = R.turuncu }) => (
  <svg width={boy} height={boy} viewBox="0 0 100 100">
    {tip === "para" && <><rect x={10} y={28} width={80} height={46} rx={8} fill={renk} /><circle cx={50} cy={51} r={13} fill={R.lacivert} /><text x={50} y={57} textAnchor="middle" fontSize={18} fontWeight={900} fill={renk} fontFamily="PoppinsF">₺</text></>}
    {tip === "kutu" && <><path d="M15,35 L50,20 L85,35 L85,72 L50,88 L15,72 Z" fill={renk} /><path d="M15,35 L50,50 L85,35 M50,50 L50,88" stroke={R.lacivert} strokeWidth={5} fill="none" /></>}
    {tip === "harita" && <><path d="M12,25 L37,15 L63,25 L88,15 L88,75 L63,85 L37,75 L12,85 Z" fill={renk} /><path d="M37,15 L37,75 M63,25 L63,85" stroke={R.lacivert} strokeWidth={4} /><path d="M25,60 C40,40 55,70 75,42" stroke={R.krem} strokeWidth={4} strokeDasharray="6 5" fill="none" /></>}
    {tip === "magaza" && <><path d="M12,40 L20,18 L80,18 L88,40 Z" fill={renk} /><rect x={18} y={40} width={64} height={44} fill={R.krem} /><rect x={30} y={55} width={18} height={29} fill={R.lacivert} /><rect x={56} y={52} width={18} height={14} fill={renk} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${12 + i * 19},40 a9.5,9.5 0 0 0 19,0`} fill={i % 2 ? R.krem : renk} />)}</>}
    {tip === "telefon" && <><rect x={28} y={8} width={44} height={84} rx={9} fill={renk} /><rect x={33} y={17} width={34} height={60} rx={3} fill={R.krem} /><circle cx={50} cy={84} r={3.5} fill={R.lacivert} /><path d="M40,40 a10,10 0 1 1 20,0 c0,9 -10,9 -10,19" stroke={R.pembe} strokeWidth={0} fill="none" /><path d="M42,47 l6,6 l12,-14" stroke={R.yesil} strokeWidth={6} fill="none" strokeLinecap="round" /></>}
    {tip === "kisi" && <><circle cx={50} cy={32} r={16} fill={renk} /><path d="M18,88 C18,62 34,54 50,54 C66,54 82,62 82,88 Z" fill={renk} /></>}
    {tip === "grafik" && <><rect x={14} y={60} width={16} height={26} rx={3} fill={renk} opacity={0.6} /><rect x={42} y={44} width={16} height={42} rx={3} fill={renk} opacity={0.8} /><rect x={70} y={22} width={16} height={64} rx={3} fill={renk} /><path d="M14,40 L44,28 L60,34 L88,12" stroke={R.yesil} strokeWidth={5} fill="none" strokeLinecap="round" /></>}
    {tip === "saat" && <><circle cx={50} cy={50} r={38} fill={renk} /><circle cx={50} cy={50} r={30} fill={R.krem} /><path d="M50,28 L50,50 L66,58" stroke={R.lacivert} strokeWidth={6} fill="none" strokeLinecap="round" /></>}
    {tip === "pin" && <><path d="M50,92 C30,62 20,50 20,36 a30,30 0 0 1 60,0 C80,50 70,62 50,92 Z" fill={renk} /><circle cx={50} cy={36} r={12} fill={R.krem} /></>}
    {tip === "soru" && <><circle cx={50} cy={50} r={40} fill={renk} /><text x={50} y={66} textAnchor="middle" fontSize={50} fontWeight={900} fill={R.krem} fontFamily="PoppinsF">?</text></>}
  </svg>
);
const Bas: React.FC<{ children: React.ReactNode; g: number; boy?: number; renk?: string; style?: React.CSSProperties }> = ({ children, g, boy = 90, renk = "white", style }) => (
  <div style={{ fontFamily: POP, fontWeight: 900, fontSize: boy, lineHeight: 1.05, color: renk, textAlign: "center", opacity: Math.min(1, g * 1.4), transform: `translateY(${(1 - g) * 40}px)`, ...style }}>{children}</div>
);
const Orta: React.FC<{ y: number; children: React.ReactNode; gap?: number }> = ({ y, children, gap = 24 }) => (
  <div style={{ position: "absolute", top: y, left: 80, width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);
const Zemin: React.FC<{ t: number; ton?: "koyu" | "turuncu" | "krem" }> = ({ t, ton = "koyu" }) => {
  const bg = { koyu: `radial-gradient(ellipse at 50% 30%, #0d2a55 0%, ${R.lacivert} 70%)`, turuncu: `linear-gradient(160deg, #ff8a1f 0%, ${R.turuncu} 55%, #d65a00 100%)`, krem: `linear-gradient(180deg, ${R.krem} 0%, #e9e3cc 100%)` }[ton];
  const nokta = ton === "krem" ? "rgba(2,26,59,0.07)" : "rgba(255,255,255,0.06)";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={(i * 233) % 1080} cy={((i * 397) % 1920) - ((t * 18 + i * 40) % 160)} r={60 + (i % 4) * 30} fill={nokta} />)}
      </svg>
    </AbsoluteFill>
  );
};

// B-roll: önceki etkinlikten gerçek görüntü; arkada bulanık tam ekran, önde keskin yatay çerçeve
const Broll: React.FC<{ dosya: string; bas: number; hiz: number; y?: number; etiket?: string; t: number }> = ({ dosya, bas, hiz, y = 300, etiket, t }) => {
  const g = sp(t, bas, 13);
  return (
    <Sequence from={Math.round(bas * 30)} layout="none">
      <AbsoluteFill>
        <OffthreadVideo src={staticFile(dosya)} muted playbackRate={hiz} style={{ width: 1080, height: 1920, objectFit: "cover", filter: "blur(30px) brightness(0.35) saturate(1.1)", transform: "scale(1.15)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: y, width: 960, height: 540, borderRadius: 34, overflow: "hidden", border: `6px solid ${R.turuncu}`, boxShadow: "0 30px 80px rgba(0,0,0,0.55)", opacity: Math.min(1, g * 1.3), transform: `scale(${0.85 + 0.15 * g})` }}>
        <OffthreadVideo src={staticFile(dosya)} muted playbackRate={hiz} style={{ width: 960, height: 540, objectFit: "cover" }} />
        {etiket ? <div style={{ position: "absolute", left: 24, top: 22, display: "flex", alignItems: "center", gap: 10, background: "rgba(2,26,59,0.85)", borderRadius: 999, padding: "8px 22px", fontFamily: POP, fontWeight: 800, fontSize: 30, color: "white" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: R.pembe }} />{etiket}</div> : null}
      </div>
    </Sequence>
  );
};

// ---------- sahneler ----------
type Sahne = { bas: number; son: number; render: (t: number) => React.ReactNode };
const TR_YOL = "M120,108 L180,80 L300,70 L420,50 L560,60 L700,40 L820,60 L930,90 L980,150 L960,220 L900,250 L860,320 L780,330 L700,300 L620,340 L540,360 L470,330 L400,380 L330,400 L250,360 L180,370 L110,330 L70,260 L40,220 L60,170 L110,150 Z M30,120 L95,85 L118,104 L82,150 L40,150 Z";
const SEHIR: [number, number][] = [[120, 100], [420, 170], [70, 240], [150, 140], [320, 350], [400, 280], [270, 160], [560, 230], [700, 320], [600, 80], [790, 80], [850, 170], [780, 280], [560, 320]];
const Harita: React.FC<{ t: number; bas: number; cizgi?: number; sinir?: number }> = ({ t, bas, cizgi = 0, sinir = 1 }) => (
  <svg width={960} height={430} viewBox="0 0 1000 430">
    <path d={TR_YOL} fill="#123764" stroke={R.turuncu} strokeWidth={6} strokeOpacity={sinir} strokeDasharray={sinir < 1 ? "18 14" : undefined} />
    {SEHIR.map(([x, y], i) => { const g = sp(t, bas + 0.1 + i * 0.08, 8);
      return <g key={i} opacity={g}><circle cx={x} cy={y} r={22 * g + 10 * Math.abs(Math.sin(t * 3 + i))} fill={R.turuncu} opacity={0.25} /><circle cx={x} cy={y} r={11} fill={R.turuncu} /></g>; })}
    {cizgi > 0 ? SEHIR.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x + (500 - x) * cizgi} y2={y + (600 - y) * cizgi} stroke={R.krem} strokeWidth={3} strokeOpacity={0.5} />) : null}
  </svg>
);
const Laptop: React.FC<{ g: number; t: number; children?: React.ReactNode }> = ({ g, t, children }) => (
  <div style={{ position: "relative", width: 760, transform: `scale(${0.7 + 0.3 * g})`, opacity: Math.min(1, g * 1.4) }}>
    <div style={{ width: 640, height: 400, margin: "0 auto", background: "#0f1320", border: "18px solid #1f2a44", borderRadius: "26px 26px 0 0", position: "relative", overflow: "hidden" }}>
      {children}
      <div style={{ position: "absolute", top: 16, left: 16, display: "flex", alignItems: "center", gap: 10, background: R.pembe, borderRadius: 10, padding: "4px 14px", fontFamily: POP, fontWeight: 900, fontSize: 26, color: "white", opacity: Math.floor(t * 2) % 2 ? 1 : 0.75 }}>● CANLI</div>
    </div>
    <div style={{ width: 760, height: 34, background: "#2c3a5c", borderRadius: "0 0 30px 30px" }} />
  </div>
);
const Kutucuk: React.FC<{ renk: string }> = ({ renk }) => <div style={{ background: renk, borderRadius: 10 }} />;

const SAHNELER: Sahne[] = [
  // 1 — şehir şehir binlerce kişi: önceki etkinlik (b-roll) + harita
  { bas: 0, son: n("n2") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Broll dosya="broll/salon.mp4" bas={0} hiz={1.0} y={290} etiket="ŞEHİR ŞEHİR" t={t} />
    <Orta y={900} gap={10}>
      <Bas g={sp(t, 0.3)} boy={84}>BİNLERCE KİŞİYLE</Bas>
      <Bas g={sp(t, 0.8)} boy={84} renk={R.turuncu}>BULUŞTUK</Bas>
    </Orta>
  </>) },
  // 2 — sınırları kaldırıyoruz: harita kenarı kesikliye döner, şehirlerden ışık çizgileri
  { bas: n("n2") - 0.1, son: n("n3") - 0.1, render: (t) => {
    const s = interpolate(t, [n("n2") + 0.3, n("n2") + 1.2], [1, 0.3], kl);
    return (<>
      <Zemin t={t} />
      <Orta y={360} gap={50}>
        <Harita t={t} bas={n("n2") - 0.4} sinir={s} cizgi={interpolate(t, [n("n2") + 0.6, n("n2") + 1.6], [0, 0.6], kl)} />
        <Bas g={sp(t, n("n2") + 0.2)} boy={96}>SINIRLAR<br /><span style={{ color: R.turuncu }}>KALKIYOR</span></Bas>
      </Orta>
    </>);
  } },
  // 3 — merak ediyorsun ama…
  { bas: n("n3") - 0.1, son: n("n4") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Orta y={420}>
      <div style={{ transform: `scale(${sp(t, n("n3"), 9)})` }}><Ikon tip="soru" boy={240} /></div>
      <Bas g={sp(t, n("n3") + 0.3)} boy={84}>E-TİCARETİ<br />MERAK EDİYORSUN</Bas>
      <Bas g={sp(t, n("n3") + 1.8)} boy={60} renk={R.turuncu}>ama nereden başlayacağını bilmiyorsun</Bas>
    </Orta>
  </>) },
  // 4 — etkinlik sana geliyor: pin haritadan telefona/eve uçar
  { bas: n("n4") - 0.1, son: n("n5") - 0.1, render: (t) => {
    const p = interpolate(t, [n("n4") + 1.4, n("n4") + 2.6], [0, 1], { ...kl, easing: Easing.inOut(Easing.cubic) });
    return (<>
      <Zemin t={t} ton="turuncu" />
      <Orta y={300} gap={30}>
        <Bas g={sp(t, n("n4"))} boy={70} renk={R.lacivert}>BU KEZ</Bas>
        <div style={{ position: "relative", width: 900, height: 420 }}>
          <div style={{ position: "absolute", left: 60, top: 120, opacity: 1 - p * 0.6 }}><Ikon tip="kisi" boy={220} renk={R.lacivert} /></div>
          <div style={{ position: "absolute", left: 560, top: 60 }}><Ikon tip="telefon" boy={300} renk={R.lacivert} /></div>
          <div style={{ position: "absolute", left: 600 - p * 440, top: 40 + Math.sin(p * Math.PI) * -80 }}><Ikon tip="pin" boy={150} renk="white" /></div>
        </div>
        <Bas g={sp(t, n("n4") + 1.6)} boy={92}>ETKİNLİK<br /><span style={{ color: R.lacivert }}>SANA GELİYOR</span></Bas>
      </Orta>
    </>);
  } },
  // 5 — 24 Kasım Salı 21.00, tek bağlantı, canlı yayın (laptop)
  { bas: n("n5") - 0.1, son: n("n6") - 0.1, render: (t) => {
    const g = sp(t, n("n5"), 10);
    return (<>
      <Zemin t={t} />
      <Orta y={290} gap={34}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", opacity: g, transform: `translateY(${(1 - g) * -200}px)` }}>
          <div style={{ width: 230, background: "white", borderRadius: 24, overflow: "hidden" }}>
            <div style={{ background: R.turuncu, color: "white", fontFamily: POP, fontWeight: 900, fontSize: 34, textAlign: "center", padding: "6px 0" }}>KASIM</div>
            <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 120, color: R.lacivert, textAlign: "center", lineHeight: 1.1 }}>24</div>
            <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 30, color: R.lacivert, textAlign: "center", paddingBottom: 8 }}>SALI</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><Ikon tip="saat" boy={110} /><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 110, color: "white" }}>21.00</div></div>
        </div>
        <Laptop g={sp(t, n("n5") + 2.2)} t={t}>
          <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, padding: 60 }}>
            {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ background: ["#2a3a66", "#3a2f55", "#1f6b45", "#6e1a1a", "#123c55", "#5a3a20"][i], borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", opacity: sp(t, n("n5") + 2.6 + i * 0.15) }}><Ikon tip="kisi" boy={70} renk="rgba(255,255,255,0.7)" /></div>)}
          </div>
        </Laptop>
        <Bas g={sp(t, n("n5") + 4.0)} boy={50} renk={R.turuncu}>nerede olursan ol · tek bağlantı</Bas>
      </Orta>
    </>);
  } },
  // 6 — konular: 4 madde
  { bas: n("n6") - 0.1, son: n("n7") - 0.1, render: (t) => {
    const M: [("harita" | "grafik" | "telefon" | "magaza"), string, number][] = [["harita", "Doğru başlangıç", 0], ["grafik", "Yol haritası", 1.6], ["telefon", "Ürün tanıtımı", 3.0], ["magaza", "Dijital mağaza yönetimi", 4.4]];
    return (<>
      <Zemin t={t} />
      <Orta y={290} gap={26}>
        <Bas g={sp(t, n("n6"))} boy={60} renk={R.turuncu}>NELER KONUŞACAĞIZ?</Bas>
        {M.map(([ik, m, d], i) => { const g = sp(t, n("n6") + d);
          return <div key={i} style={{ width: 900, display: "flex", alignItems: "center", gap: 28, background: R.kart, border: `4px solid ${R.turuncu}`, borderRadius: 30, padding: "20px 32px", opacity: g, transform: `translateX(${(1 - g) * -300}px)` }}>
            <Ikon tip={ik} boy={100} /><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 52, color: "white" }}>{m}</div></div>; })}
      </Orta>
    </>);
  } },
  // 7 — sor, tanı, ilk adımı at (sahne b-roll + 3 çip)
  { bas: n("n7") - 0.1, son: n("n8") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Broll dosya="broll/sahne.mp4" bas={n("n7") - 0.1} hiz={0.68} y={290} etiket="SORULARIN CEVAPLANIYOR" t={t} />
    <Orta y={900} gap={22}>
      {["SORULARINI SOR", "SİSTEMİ TANI", "İLK ADIMINI AT"].map((m, i) => { const g = sp(t, n("n7") + i * 1.3, 9);
        return <div key={i} style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: i === 2 ? R.lacivert : "white", background: i === 2 ? R.turuncu : R.kart, border: `4px solid ${R.turuncu}`, borderRadius: 999, padding: "10px 44px", opacity: g, transform: `scale(${0.7 + 0.3 * g})` }}>{m}</div>; })}
    </Orta>
  </>) },
  // 8 — son kart: bağlantı açıklamada
  { bas: n("n8") - 0.1, son: plan.bitis, render: (t) => {
    const kart = sp(t, n("n8") + 0.2, 11);
    return (<>
      <Zemin t={t} />
      <Orta y={290} gap={28}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, background: R.pembe, borderRadius: 999, padding: "12px 38px", transform: `scale(${sp(t, n("n8"), 8)})` }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: "white", opacity: Math.floor(t * 2) % 2 ? 1 : 0.5 }} />
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 52, color: "white" }}>ONLINE · CANLI YAYIN</div>
        </div>
        <div style={{ width: 900, background: R.krem, borderRadius: 36, padding: "40px 46px", boxShadow: "0 30px 80px rgba(0,0,0,0.4)", opacity: kart, transform: `translateY(${(1 - kart) * 300}px)` }}>
          {[["📅", "24 Kasım 2026, Salı"], ["⏰", "21.00"], ["💻", "Zoom · nerede olursan ol"]].map(([e, m], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: i < 2 ? 26 : 0 }}>
              <div style={{ fontSize: 58 }}>{e}</div><div style={{ fontFamily: POP, fontWeight: 800, fontSize: 50, color: R.lacivert }}>{m}</div></div>))}
        </div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 54, color: R.turuncu, opacity: sp(t, n("n8") + 0.8), transform: `translateY(${Math.sin(t * 5) * 6}px)` }}>BAĞLANTI AÇIKLAMADA 👇</div>
        <Bas g={sp(t, n("n8") + 3.0)} boy={60}>ekran başında görüşmek üzere!</Bas>
      </Orta>
    </>);
  } },
];

// ---------- altyazı (güvenli bölge: alttan 1500'e hizalı) ----------
const VURGU = ["şehir", "binlerce", "sınırları", "merak", "nereden", "sana", "geliyor", "yirmi", "dört", "kasım", "dokuzda", "tek", "canlı", "yol", "mağazanı", "sorularını", "sistemi", "ilk", "açıklamada", "ekran"];
const Altyazi: React.FC<{ t: number }> = ({ t }) => {
  const v = VOS.find((x) => t >= x.bas - 0.05 && t < x.son + 0.2);
  if (!v) return null;
  const ws = v.metin.split(" "), il = (t - v.bas) / Math.max(0.1, v.son - v.bas);
  return (
    <div style={{ position: "absolute", bottom: 1920 - 1500, left: 60, width: 890, textAlign: "center", lineHeight: 1.2 }}>
      <span style={{ background: "rgba(2,10,25,0.78)", borderRadius: 18, padding: "6px 18px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {ws.map((w, i) => { const yak = i / ws.length <= il + 0.02, tz = w.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü']/g, "");
          return <span key={i} style={{ fontFamily: POP, fontWeight: 800, fontSize: 46, color: VURGU.some((x) => tz.startsWith(x)) ? "#FFB347" : "white", opacity: yak ? 1 : 0.4 }}>{w} </span>; })}
      </span>
    </div>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let i = 0; for (let j = 0; j < SAHNELER.length; j++) if (t >= SAHNELER[j].bas) i = j;
  const s = SAHNELER[i], yerel = t - s.bas;
  const gir = interpolate(yerel, [0, 0.22], [0, 1], { ...kl, easing: Easing.out(Easing.cubic) });
  const once = i > 0 && gir < 1 ? SAHNELER[i - 1] : null;
  const itme = 1 + 0.04 * Math.min(1, yerel / Math.max(1, s.son - s.bas));
  return (
    <AbsoluteFill style={{ background: R.lacivert }}>
      <Font />
      {once ? <AbsoluteFill style={{ transform: `translateX(${-gir * 300}px)`, opacity: 1 - gir }}>{once.render(t)}</AbsoluteFill> : null}
      <AbsoluteFill style={{ transform: `translateX(${(1 - gir) * 1080}px) scale(${itme})`, transformOrigin: "50% 40%" }}>{s.render(t)}</AbsoluteFill>
      <Altyazi t={t} />
      {(plan as any).ses ? <Audio src={staticFile((plan as any).ses)} /> : null}
    </AbsoluteFill>
  );
};
