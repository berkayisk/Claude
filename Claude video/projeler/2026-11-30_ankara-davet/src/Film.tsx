import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, OffthreadVideo, Sequence } from "remotion";
import plan from "./plan.json";

// Ankara etkinliği — başvuranlara davet videosu. Sade hareketli yazı + kodla çizilmiş görseller. Marka adı yok (voice.md).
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
const SAHNELER: Sahne[] = [
  // 1 — soru: kilit / engel
  { bas: 0, son: n("n2") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Orta y={420}>
      <div style={{ transform: `scale(${sp(t, 0.1, 9)})` }}><Ikon tip="soru" boy={230} /></div>
      <Bas g={sp(t, 0.4)} boy={88}>E-TİCARETE<br />BAŞLAMAK İSTİYORSUN</Bas>
      <Bas g={sp(t, n("n1") + 2.0)} boy={64} renk={R.turuncu}>ama bir şey seni durduruyor…</Bas>
    </Orta>
  </>) },
  // 2–4 — üç engel: kart kart gelir
  { bas: n("n2") - 0.1, son: n("n5") - 0.1, render: (t) => {
    const E: [string, string, "para" | "kutu" | "harita", number][] = [["SERMAYE", "yok", "para", n("n2")], ["SATACAK ÜRÜN", "yok", "kutu", n("n3")], ["NEREDEN BAŞLAYACAĞINI", "bilmiyorsun", "harita", n("n4")]];
    return (<>
      <Zemin t={t} />
      <Orta y={420} gap={40}>
        {E.map(([a, b, ik, bas], i) => { const g = sp(t, bas - 0.05);
          return <div key={i} style={{ width: 900, display: "flex", alignItems: "center", gap: 30, background: R.kart, border: `4px solid ${R.turuncu}`, borderRadius: 34, padding: "26px 36px", opacity: g, transform: `translateX(${(1 - g) * -400}px)` }}>
            <Ikon tip={ik} boy={130} />
            <div style={{ fontFamily: POP, lineHeight: 1.05 }}><div style={{ fontWeight: 900, fontSize: i === 2 ? 46 : 62, color: "white" }}>{a}</div><div style={{ fontWeight: 700, fontSize: 44, color: R.turuncu }}>{b}</div></div>
          </div>; })}
      </Orta>
    </>);
  } },
  // 5 — "büyük engel değil": aynı kartların üstü çizilir
  { bas: n("n5") - 0.1, son: n("n6") - 0.1, render: (t) => {
    const E: [string, "para" | "kutu" | "harita"][] = [["SERMAYE", "para"], ["SATACAK ÜRÜN", "kutu"], ["NEREDEN BAŞLAMALI?", "harita"]];
    return (<>
      <Zemin t={t} />
      <Orta y={420} gap={40}>
        {E.map(([a, ik], i) => { const c = interpolate(t, [n("n5") + 1.0 + i * 0.35, n("n5") + 1.35 + i * 0.35], [0, 1], kl); const kucul = 1 - c * 0.12;
          return <div key={i} style={{ position: "relative", width: 900, display: "flex", alignItems: "center", gap: 30, background: R.kart, border: `4px solid ${c > 0.5 ? R.soluk : R.turuncu}`, borderRadius: 34, padding: "26px 36px", transform: `scale(${kucul})`, opacity: 1 - c * 0.45 }}>
            <Ikon tip={ik} boy={130} renk={c > 0.5 ? R.soluk : R.turuncu} />
            <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 58, color: "white" }}>{a}</div>
            <div style={{ position: "absolute", left: 30, right: 30, top: "50%", height: 14, borderRadius: 7, background: R.pembe, transform: `scaleX(${c}) rotate(-4deg)`, transformOrigin: "0 50%" }} />
          </div>; })}
        <Bas g={sp(t, n("n5") + 2.2)} boy={70} renk={R.yesil} style={{ marginTop: 20 }}>DÜŞÜNDÜĞÜN KADAR<br />BÜYÜK DEĞİL</Bas>
      </Orta>
    </>);
  } },
  // 6 — 6 Aralık, Ankara: önceki etkinlikten dolu salon (b-roll) + takvim
  { bas: n("n6") - 0.1, son: n("n7") - 0.1, render: (t) => {
    const g = sp(t, n("n6") + 0.6, 9);
    return (<>
      <Zemin t={t} />
      <Broll dosya="broll/salon.mp4" bas={n("n6") - 0.1} hiz={0.9} y={290} etiket="ÖNCEKİ BULUŞMADAN" t={t} />
      <div style={{ position: "absolute", top: 880, left: 80, width: 920, display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
        <div style={{ width: 230, background: "white", borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.4)", transform: `translateY(${(1 - g) * 300}px) rotate(-3deg)`, opacity: g }}>
          <div style={{ background: R.turuncu, color: "white", fontFamily: POP, fontWeight: 900, fontSize: 34, textAlign: "center", padding: "6px 0" }}>ARALIK</div>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 130, color: R.lacivert, textAlign: "center", lineHeight: 1.1 }}>6</div>
          <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 30, color: R.lacivert, textAlign: "center", paddingBottom: 10 }}>PAZAR</div>
        </div>
        <div style={{ fontFamily: POP, lineHeight: 1.0, opacity: sp(t, n("n6") + 1.0), transform: `translateX(${(1 - sp(t, n("n6") + 1.0)) * 120}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Ikon tip="pin" boy={80} /><div style={{ fontWeight: 900, fontSize: 96, color: "white" }}>ANKARA</div></div>
          <div style={{ fontWeight: 700, fontSize: 40, color: R.turuncu, marginTop: 10 }}>e-ticaretin farklı yüzü</div>
        </div>
      </div>
    </>);
  } },
  // 7 — stoksuz, ürünsüz başla
  { bas: n("n7") - 0.1, son: n("n8") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Orta y={460} gap={50}>
      {[["kutu", "STOK TUTMADAN", n("n7")], ["para", "KENDİ ÜRÜNÜN OLMADAN", n("n7") + 1.4]].map(([ik, m, b], i) => { const g = sp(t, b as number);
        return <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, opacity: g, transform: `scale(${0.8 + 0.2 * g})` }}>
          <div style={{ position: "relative" }}><Ikon tip={ik as "kutu"} boy={150} renk={R.soluk} />
            <svg width={150} height={150} style={{ position: "absolute", left: 0, top: 0 }}><line x1={20} y1={130} x2={130} y2={20} stroke={R.pembe} strokeWidth={14} strokeLinecap="round" /></svg></div>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: i ? 60 : 72, color: "white", maxWidth: 640 }}>{m as string}</div>
        </div>; })}
      <Bas g={sp(t, n("n7") + 2.6)} boy={80} renk={R.turuncu}>NASIL BAŞLANIR?</Bas>
    </Orta>
  </>) },
  // 8 — bir günde kendi mağazan
  { bas: n("n8") - 0.1, son: n("n9") - 0.1, render: (t) => {
    const p = interpolate(t, [n("n8") + 0.3, n("n8") + 2.8], [0, 1], { ...kl, easing: Easing.inOut(Easing.cubic) });
    return (<>
      <Zemin t={t} ton="krem" />
      <Orta y={290} gap={30}>
        <div style={{ transform: `scale(${0.6 + 0.4 * sp(t, n("n8"), 9)})` }}><Ikon tip="magaza" boy={330} /></div>
        <div style={{ width: 760, height: 40, background: "#d9d2b8", borderRadius: 20, overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: R.turuncu, borderRadius: 20 }} /></div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}><Ikon tip="saat" boy={90} renk={R.lacivert} /><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 86, color: R.lacivert }}>1 GÜNDE</div></div>
        <Bas g={sp(t, n("n8") + 1.6)} boy={66} renk={R.turuncu}>KENDİ MAĞAZAN</Bas>
      </Orta>
    </>);
  } },
  // 9 — ama mağaza tek başına yetmez (boş mağaza)
  { bas: n("n9") - 0.1, son: n("n10") - 0.1, render: (t) => (<>
    <Zemin t={t} />
    <Orta y={420} gap={30}>
      <div style={{ opacity: 0.85 }}><Ikon tip="magaza" boy={280} renk={R.soluk} /></div>
      <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 40, color: R.soluk, letterSpacing: 6 }}>· · · ziyaretçi: 0 · · ·</div>
      <Bas g={sp(t, n("n9") + 0.2, 8)} boy={96}>MAĞAZA<br /><span style={{ color: R.pembe }}>TEK BAŞINA YETMEZ</span></Bas>
    </Orta>
  </>) },
  // 10 — müşteri, sosyal medya, satış yolu (yol haritası)
  { bas: n("n10") - 0.1, son: n("n11") - 0.1, render: (t) => {
    const A: [("kisi" | "telefon" | "grafik"), string][] = [["kisi", "MÜŞTERİYİ BUL"], ["telefon", "SOSYAL MEDYAYI KULLAN"], ["grafik", "SATIŞA GİDEN YOL"]];
    const zaman = [n("n10") + 0.1, n("n10") + 1.6, n("n10") + 3.4];
    const cizgi = interpolate(t, [zaman[0], zaman[2] + 0.4], [0, 1], kl);
    return (<>
      <Zemin t={t} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}><line x1={180} y1={400} x2={180} y2={400 + 680 * cizgi} stroke={R.turuncu} strokeWidth={10} strokeDasharray="22 16" /></svg>
      {A.map(([ik, m], i) => { const g = sp(t, zaman[i]);
        return <div key={i} style={{ position: "absolute", left: 90, top: 300 + i * 290, display: "flex", alignItems: "center", gap: 34, opacity: g, transform: `translateX(${(1 - g) * 200}px)` }}>
          <div style={{ width: 180, height: 180, borderRadius: 90, background: R.kart, border: `6px solid ${R.turuncu}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ikon tip={ik} boy={120} /></div>
          <div style={{ fontFamily: POP, lineHeight: 1.05 }}><div style={{ fontWeight: 800, fontSize: 36, color: R.turuncu }}>ADIM {i + 1}</div><div style={{ fontWeight: 900, fontSize: 52, color: "white", maxWidth: 600 }}>{m}</div></div>
        </div>; })}
    </>);
  } },
  // 11 — 3 saatini ayır: önceki etkinlikten sahne görüntüsü (b-roll) + 3 SAAT
  { bas: n("n11") - 0.1, son: n("n12") - 0.1, render: (t) => {
    const d = interpolate(t, [n("n11") + 1.8, n("n11") + 3.4], [0, 1], { ...kl, easing: Easing.in(Easing.cubic) });
    return (<>
      <Zemin t={t} />
      <Broll dosya="broll/sahne.mp4" bas={n("n11") - 0.1} hiz={0.72} y={290} etiket="SORULARIN CEVAP BULDUĞU YER" t={t} />
      {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * Math.PI * 2, r = 330 + d * 600;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * r - 30, top: 1200 + Math.sin(a) * r * 0.22 - 40, fontFamily: POP, fontWeight: 900, fontSize: 64, color: R.turuncu, opacity: (1 - d) * 0.9, transform: `rotate(${(i - 3) * 14 + d * 200}deg)` }}>?</div>; })}
      <div style={{ position: "absolute", top: 900, left: 80, width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${sp(t, n("n11"), 9)})` }}><Ikon tip="saat" boy={130} /><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 120, color: "white" }}>3 SAAT</div></div>
        <Bas g={sp(t, n("n11") + 1.9)} boy={54} renk={R.turuncu}>soru işaretlerini birlikte giderelim</Bas>
      </div>
    </>);
  } },
  // 12 — başvurun alındı + etkinlik kartı
  { bas: n("n12") - 0.1, son: plan.bitis, render: (t) => {
    const ok = sp(t, n("n12"), 8), kart = sp(t, n("n12") + 1.2, 11);
    return (<>
      <Zemin t={t} />
      <Orta y={270} gap={26}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: R.yesil, borderRadius: 999, padding: "14px 40px", transform: `scale(${ok})` }}>
          <svg width={60} height={60} viewBox="0 0 60 60"><circle cx={30} cy={30} r={28} fill="white" /><path d="M16,31 l9,9 l19,-21" stroke={R.yesil} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#06301b" }}>BAŞVURUN ALINDI</div>
        </div>
        <div style={{ width: 900, background: R.krem, borderRadius: 36, padding: "40px 46px", boxShadow: "0 30px 80px rgba(0,0,0,0.4)", opacity: kart, transform: `translateY(${(1 - kart) * 300}px)` }}>
          {[["📅", "6 Aralık 2026, Pazar"], ["🕑", "14.00 – 17.00"], ["📍", "COZONE ODTÜ Teknokent\nİnovasyon Merkezi"]].map(([e, m], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: i < 2 ? 26 : 10 }}>
              <div style={{ fontSize: 58 }}>{e}</div>
              <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 48, color: R.lacivert, lineHeight: 1.15, whiteSpace: "pre-line" }}>{m}</div>
            </div>))}
          <div style={{ fontFamily: POP, fontWeight: 600, fontSize: 28, color: "#4a5a78", lineHeight: 1.35, marginTop: 10 }}>Mustafa Kemal Mah., Bilişim İnovasyon Merkezi,<br />ODTÜ Teknokent 280, D:G, 06510 Çankaya/Ankara</div>
        </div>
        <Bas g={sp(t, n("n12") + 2.6)} boy={66} renk={R.turuncu}>GÖRÜŞMEK ÜZERE! 👋</Bas>
      </Orta>
    </>);
  } },
];

// ---------- altyazı (güvenli bölge: alttan 1500'e hizalı) ----------
const VURGU = ["durduran", "sermayen", "ürünün", "nereden", "büyük", "altı", "ankara'da", "farklı", "stok", "kendi", "bir", "günde", "mağazana", "yetmez", "müşteriyi", "sosyal", "satışa", "üç", "saatini", "soru", "başvurun", "pazar", "teknokent'te"];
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
