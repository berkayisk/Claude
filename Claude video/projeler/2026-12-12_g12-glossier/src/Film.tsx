import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BerkayBas, BerkayTam, Ifade, KOL_POZ, KolAci, Poz, Vizem } from "./berkay";
import plan from "./plan.json";
import vizemler from "./vizem.json";

// v4: her satır ayrı çekim — mekân, kadraj (yakın/tam boy/köşe), kamera hareketi ve geçiş değişir.
const POP = "'PoppinsF', 'Poppins', sans-serif";
const TURUNCU = "#FF8A1F", YESIL = "#2ED47A", KIRMIZI = "#FF5A5A", MAVI = "#5AB4FF", KREM = "#FFF6E8", MOR = "#B45AFF";
type VO = { k: string; metin: string; bas: number; son: number };
const VOS = plan.vo as VO[];
const vo = (k: string) => VOS.find((v) => v.k === k)!;
const kl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Font: React.FC = () => (
  <style>{`
    @font-face { font-family: 'PoppinsF'; font-weight: 600; src: url(${staticFile("fonts/Poppins-SemiBold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 700; src: url(${staticFile("fonts/Poppins-Bold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 800; src: url(${staticFile("fonts/Poppins-ExtraBold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 900; src: url(${staticFile("fonts/Poppins-Black.ttf")}); }
  `}</style>
);
const sp = (t: number, bas: number, damping = 12) => spring({ frame: Math.max(0, (t - bas) * 30), fps: 30, config: { damping, mass: 0.7 } });

// ---------- karakter durumu (dudak, göz, kollar) ----------
const VZ = vizemler as { t: number; v: Vizem }[];
const vizemAt = (t: number): Vizem => { let v: Vizem = "X"; for (const e of VZ) { if (e.t > t) break; v = e.v; } return v; };
const konusuyor = (t: number) => VOS.some((v) => t >= v.bas && t < v.son);

const Kisi: React.FC<{ t: number; mod: "tam" | "yakin"; x: number; y: number; olcek: number; ayna?: boolean; poz?: Poz; ifade?: Ifade; bas0?: number }> = ({ t, mod, x, y, olcek, ayna = false, poz = "dur", ifade = {}, bas0 = 0 }) => {
  const f = Math.round(t * 30);
  const kon = konusuyor(t);
  let ag: Vizem = kon ? vizemAt(t) : (ifade.agiz ?? "gulumse");
  if (ag === "X" && kon) ag = "duz";
  const kp = (f + 17) % 96, kirp = kp < 2 ? 0.1 : kp < 4 ? 0.5 : 1;
  const ifd: Ifade = { ...ifade, agiz: ag, egim: (ifade.egim ?? 0) + (kon ? Math.sin(t * 2.3) * 2.5 : Math.sin(t * 0.8)) };
  // kol: pozdan, çekim başında dur'dan geçiş + hareket
  const p = interpolate(t, [bas0, bas0 + 0.3], [0, 1], { ...kl, easing: Easing.out(Easing.cubic) });
  const A = KOL_POZ.dur, B = KOL_POZ[poz];
  let sag: KolAci = [A[0] + (B[0] - A[0]) * p, A[1] + (B[1] - A[1]) * p, p < 0.5 ? A[2] : B[2]];
  if (poz === "selam") sag = [sag[0] + Math.sin(t * 10) * 12 * p, sag[1] + Math.sin(t * 10) * 14 * p, sag[2]];
  if (poz === "anlat" && kon) sag = [sag[0] + Math.sin(t * 4.5) * 8, sag[1] + Math.sin(t * 4.5 + 1) * 12, sag[2]];
  if (poz === "goster") sag = [sag[0] + Math.sin(t * 3) * 3, sag[1], sag[2]];
  const sol: KolAci = [10 + Math.sin(t * 1.3) * 2, 6 + (kon ? Math.sin(t * 3.1) * 6 : 0), "yumruk"];
  const nefes = Math.sin(t * 2.2) * 3;
  const zipla = mod === "tam" ? -Math.abs(Math.sin(t * 2.2)) * 4 : Math.sin(t * 2.2) * 3;
  const tr = `translate(${x},${y + zipla}) scale(${ayna ? -olcek : olcek},${olcek}) translate(-200,0)`;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {mod === "tam" ? <ellipse cx={x} cy={y + 1128 * olcek} rx={190 * olcek} ry={26 * olcek} fill="rgba(0,0,0,0.3)" /> : null}
      <g transform={tr}>
        {mod === "tam" ? <BerkayTam ifade={ifd} kirp={kirp} sag={sag} sol={sol} nefes={nefes} /> : <BerkayBas ifade={ifd} kirp={kirp} />}
      </g>
    </svg>
  );
};

// ---------- ortak parçalar ----------
const Etiket: React.FC<{ fiyat: string; renk?: string; olcek?: number; aci?: number; vurgu?: number; ip?: boolean; yazi?: string }> = ({ fiyat, renk = KREM, olcek = 1, aci = 0, vurgu = -1, ip = true, yazi = "#1b1f2e" }) => (
  <div style={{ transform: `scale(${olcek}) rotate(${aci}deg)`, transformOrigin: "50% 0%", display: "flex", flexDirection: "column", alignItems: "center" }}>
    {ip ? <div style={{ width: 5, height: 80, background: "#c9b38a" }} /> : null}
    <div style={{ position: "relative", background: renk, borderRadius: 30, padding: "40px 56px 30px", boxShadow: "0 28px 70px rgba(0,0,0,0.45)" }}>
      <div style={{ position: "absolute", top: 12, left: "50%", marginLeft: -11, width: 22, height: 22, borderRadius: 11, background: "#121726" }} />
      <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 150, color: yazi, letterSpacing: -4, lineHeight: 1, whiteSpace: "nowrap" }}>
        {fiyat.split("").map((c, i) => <span key={i} style={{ color: i === vurgu ? TURUNCU : yazi }}>{c}</span>)}
        <span style={{ fontSize: 70, marginLeft: 12 }}>TL</span>
      </div>
    </div>
  </div>
);
const Yazi: React.FC<{ children: React.ReactNode; boy: number; renk?: string; g?: number; style?: React.CSSProperties }> = ({ children, boy, renk = "white", g = 1, style }) => (
  <div style={{ fontFamily: POP, fontWeight: 900, fontSize: boy, color: renk, lineHeight: 1.02, textAlign: "center", opacity: Math.min(1, g * 1.5), transform: `scale(${0.7 + 0.3 * g})`, textShadow: "0 8px 30px rgba(0,0,0,0.45)", ...style }}>{children}</div>
);
const Mutlak: React.FC<{ x?: number; y: number; w?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 0, y, w = 1080, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);
const Bokeh: React.FC<{ t: number; renk: string; n?: number; seed?: number }> = ({ t, renk, n = 14, seed = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => {
      const r = 30 + ((i * 37 + seed * 13) % 90), x = (i * 211 + seed * 97) % 1080, y = ((i * 353 + seed * 51) % 1920) - ((t * (20 + (i % 5) * 8)) % 200);
      return <circle key={i} cx={x} cy={y} r={r} fill={renk} opacity={0.08 + (i % 4) * 0.03} />;
    })}
  </svg>
);

// ---------- arka planlar ----------
const Market: React.FC<{ t: number }> = ({ t }) => {
  const renk = ["#FF6B6B", "#4ECDC4", "#FFD93D", "#6C5CE7", "#FF9F43", "#2ED47A", "#54A0FF"];
  const fiyatlar = ["99,99", "49,99", "199,99", "9,99", "299,99", "19,99", "79,99"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#2b1d3f 0%,#3c2752 100%)" }}>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} style={{ position: "absolute", top: 240 + r * 400, left: -60 - ((t * 40 * (r % 2 ? 1 : -1)) % 200), width: 1400, height: 380 }}>
          <div style={{ position: "absolute", bottom: 0, width: "100%", height: 26, background: "#5a3f78" }} />
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", bottom: 26, left: i * 160, width: 120, height: 150 + ((i + r) % 3) * 40, background: renk[(i + r) % 7], borderRadius: 12, opacity: 0.85 }}>
              <div style={{ position: "absolute", bottom: -64, left: 10, background: KREM, borderRadius: 8, padding: "2px 8px", fontFamily: POP, fontWeight: 800, fontSize: 26, color: "#1b1f2e" }}>{fiyatlar[(i + r * 2) % 7]}</div>
            </div>
          ))}
        </div>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, rgba(43,29,63,0) 0%, rgba(20,12,30,0.75) 75%)" }} />
    </AbsoluteFill>
  );
};
const Beyin: React.FC<{ t: number; g: number }> = ({ t, g }) => {
  const nabiz = 1 + Math.sin(t * 7) * 0.025;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #4a1d6e 0%, #16081f 70%)" }}>
      <svg width={1080} height={1920}>
        <defs><filter id="parla"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <g transform={`translate(540,560) scale(${g * nabiz * 2.3}) translate(-110,-90)`}>
          <path d="M108,10 C70,-6 30,12 26,46 C2,54 -6,88 12,108 C4,134 22,162 52,162 C64,184 96,186 108,170 Z M112,10 C150,-6 190,12 194,46 C218,54 226,88 208,108 C216,134 198,162 168,162 C156,184 124,186 112,170 Z" fill="#ff7ac8" filter="url(#parla)" opacity={0.7} />
          <path d="M108,10 C70,-6 30,12 26,46 C2,54 -6,88 12,108 C4,134 22,162 52,162 C64,184 96,186 108,170 Z M112,10 C150,-6 190,12 194,46 C218,54 226,88 208,108 C216,134 198,162 168,162 C156,184 124,186 112,170 Z" fill="#ff9bd6" />
          <path d="M40,60 C60,50 70,80 90,70 M30,110 C55,100 70,130 95,118 M180,60 C160,50 150,80 130,70 M190,110 C165,100 150,130 125,118 M110,20 L110,165" stroke="#d94fa0" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2 + t * 0.8, r = 330 + Math.sin(t * 3 + i) * 30;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={560 + Math.sin(a) * r * 0.8} r={6 + (i % 3) * 3} fill="#ffd1f0" opacity={g * 0.8} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
const Duz: React.FC<{ ust: string; alt: string; yon?: string }> = ({ ust, alt, yon = "180deg" }) => <AbsoluteFill style={{ background: `linear-gradient(${yon}, ${ust} 0%, ${alt} 100%)` }} />;
const Izgara: React.FC<{ renk?: string }> = ({ renk = "rgba(255,255,255,0.06)" }) => (
  <AbsoluteFill style={{ backgroundImage: `linear-gradient(${renk} 2px, transparent 2px), linear-gradient(90deg, ${renk} 2px, transparent 2px)`, backgroundSize: "90px 90px" }} />
);

// ---------- çekimler ----------
type Kam = [number, number, number, number]; // [çekim içi sn, odak x, odak y, zoom]
type Cekim = { bas: number; son: number; gecis: "kes" | "kay" | "kayTers" | "zoom" | "flas"; alt: number | ((y: number) => number); kam?: Kam[]; render: (t: number, yerel: number) => React.ReactNode };
// sanal kamera: anahtar kareler arasında yumuşak geçiş (zoom-in, yana kayıp kalma, geri gelme); kenar taşmaz
const kamera = (kam: Kam[] | undefined, y: number) => {
  if (!kam || !kam.length) return { x: 540, y: 960, z: 1 };
  let a = kam[0], b = kam[0];
  for (let i = 0; i < kam.length; i++) { if (kam[i][0] <= y) { a = kam[i]; b = kam[Math.min(i + 1, kam.length - 1)]; } }
  const p = b[0] > a[0] ? Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0])))) : 0;
  const z = a[3] + (b[3] - a[3]) * p;
  let x = a[1] + (b[1] - a[1]) * p, yy = a[2] + (b[2] - a[2]) * p;
  x = Math.min(1080 - 540 / z, Math.max(540 / z, x)); yy = Math.min(1920 - 960 / z, Math.max(960 / z, yy));
  return { x, y: yy, z };
};
const n = (k: string) => vo(k).bas;

const SARI = "#FFD93D", PEMBE = "#FF6FA8";
const Kart: React.FC<{ children: React.ReactNode; g: number; style?: React.CSSProperties }> = ({ children, g, style }) => (
  <div style={{ background: KREM, borderRadius: 30, padding: "34px 44px", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", transform: `scale(${g})`, fontFamily: POP, color: "#1b1f2e", ...style }}>{children}</div>
);
const Kar: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    {Array.from({ length: 40 }).map((_, i) => {
      const x = (i * 157) % 1080 + Math.sin(t * 1.2 + i) * 18, y = ((i * 263) % 1920 + t * (60 + (i % 5) * 20)) % 1920;
      return <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 2} fill="white" opacity={0.25 + (i % 3) * 0.15} />;
    })}
  </svg>
);
// başlık kartı: büyük numara + göz rozeti
const Baslik: React.FC<{ t: number; bas: number; no: string; yazi: string; ikon: string; renk: string }> = ({ t, bas, no, yazi, ikon, renk }) => (
  <Mutlak y={400}>
    <div style={{ position: "relative", fontFamily: POP, fontWeight: 900, fontSize: 420, color: renk, lineHeight: 1, transform: `scale(${sp(t, bas + 0.02, 8)})`, textShadow: "0 16px 50px rgba(0,0,0,0.45)" }}>{no}
      <div style={{ position: "absolute", right: -120, top: 30, width: 160, height: 160, borderRadius: 80, background: "white", fontSize: 96, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 40px rgba(0,0,0,0.4)", transform: `scale(${sp(t, bas + 0.5, 7)}) rotate(-8deg)` }}>{ikon}</div>
    </div>
    <div style={{ marginTop: 20, fontFamily: POP, fontWeight: 900, fontSize: 92, color: "white", textAlign: "center", lineHeight: 1.1, width: 880, transform: `scale(${sp(t, bas + 0.3, 9)})` }}>{yazi}</div>
  </Mutlak>
);
// telefon: ürün sayfası taslağı (görsel, yıldız, fiyat, açıklama)
const Telefon: React.FC<{ t: number; bas: number; odak: number; x?: number; y?: number; olcek?: number }> = ({ t, bas, odak, x = 290, y = 520, olcek = 1 }) => {
  // odak: 0 görsel, 1 yorum, 2 fiyat, 3 açıklama (-1 yok)
  const parla = (i: number) => (odak === i ? { boxShadow: `0 0 0 8px ${SARI}`, opacity: 1 } : { opacity: odak < 0 ? 1 : 0.35 });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 500, height: 930, transform: `scale(${olcek}) translateY(${(1 - sp(t, bas, 11)) * 900}px)`, transformOrigin: "50% 0", background: "#f4f1ec", borderRadius: 64, border: "14px solid #1b1f2e", boxShadow: "0 40px 90px rgba(0,0,0,0.5)", overflow: "hidden", padding: "60px 28px 0" }}>
      <div style={{ height: 380, borderRadius: 26, background: "linear-gradient(135deg,#ffd0a8,#ff9a5a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 190, ...parla(0) }}>👟</div>
      <div style={{ display: "flex", gap: 10, marginTop: 14 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ flex: 1, height: 70, borderRadius: 12, background: ["#ffc79a", "#ffb27a", "#ffd9b8", "#f7a46a"][i], opacity: odak === 0 || odak < 0 ? 1 : 0.35 }} />)}</div>
      <div style={{ marginTop: 22, borderRadius: 16, padding: "8px 12px", fontFamily: POP, fontWeight: 900, fontSize: 40, color: "#f5a623", ...parla(1) }}>★★★★★ <span style={{ fontSize: 28, color: "#555" }}>128 yorum</span></div>
      <div style={{ marginTop: 12, borderRadius: 16, padding: "8px 12px", fontFamily: POP, fontWeight: 900, fontSize: 54, color: "#1b1f2e", ...parla(2) }}>499 TL <span style={{ fontSize: 26, color: "#0f9d58" }}>+ kargo?</span></div>
      <div style={{ marginTop: 12, borderRadius: 16, padding: "8px 12px", ...parla(3) }}>{[1, 0.9, 0.95, 0.7].map((w, i) => <div key={i} style={{ height: 16, width: `${w * 100}%`, background: "#c9c2b8", borderRadius: 8, marginTop: i ? 12 : 0 }} />)}</div>
    </div>
  );
};

const Garaj: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#3a2c22 0%,#1a120c 100%)" }}>
    {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 120 + i * 60, height: 6, background: "rgba(255,255,255,0.05)" }} />)}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,200,120,0.18) 0%, rgba(0,0,0,0) 60%)" }} />
  </AbsoluteFill>
);
const Rozet: React.FC<{ g: number; renk: string; yazi: string; aci?: number; boy?: number; yaziRenk?: string }> = ({ g, renk, yazi, aci = -4, boy = 80, yaziRenk = "#1b1f2e" }) => (
  <div style={{ fontFamily: POP, fontWeight: 900, fontSize: boy, color: yaziRenk, background: renk, borderRadius: 26, padding: "8px 38px", transform: `rotate(${aci}deg) scale(${g})`, boxShadow: "0 18px 46px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>{yazi}</div>
);

// yorum balonu
const Balon: React.FC<{ g: number; yazi: string; renk?: string; boy?: number; ters?: boolean }> = ({ g, yazi, renk = "white", boy = 34, ters = false }) => (
  <div style={{ position: "relative", background: renk, borderRadius: 26, padding: "14px 24px", fontFamily: POP, fontWeight: 800, fontSize: boy, color: "#1b1f2e", transform: `scale(${g})`, boxShadow: "0 12px 30px rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>
    {yazi}<div style={{ position: "absolute", bottom: -12, [ters ? "right" : "left"]: 26, width: 26, height: 26, background: renk, transform: "rotate(45deg)" }} />
  </div>
);
// jel temizleyici şişesi (genel çizim)
const Sise: React.FC<{ g: number; olcek?: number; yazi?: string }> = ({ g, olcek = 1, yazi = "YÜZ TEMİZLEYİCİ" }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${g * olcek})` }}>
    <div style={{ width: 90, height: 60, background: "#e9e4f0", borderRadius: "14px 14px 4px 4px" }} />
    <div style={{ width: 230, height: 380, background: "linear-gradient(180deg,#fdfbff,#f3eef8)", borderRadius: "40px 40px 50px 50px", boxShadow: "0 30px 70px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 30, color: "#d45a8a", textAlign: "center", lineHeight: 1.1, transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>{yazi}</div>
    </div>
  </div>
);
const PEMBE_A = "#f7c6d6", PEMBE_K = "#c2416f";

const CEKIMLER: Cekim[] = [
  // 1 — kanca: tek soru → binlerce cevap → ürün
  { bas: 0, son: n("n2") - 0.05, gecis: "kes", alt: 1500, kam: [[0,540,700,1.1],[2.2,540,700,1.1],[2.9,540,900,1],[6,540,900,1]], render: (t) => (<>
    <Duz ust="#5a1f3d" alt="#1f0a16" /><Bokeh t={t} renk={PEMBE} seed={4} />
    <Mutlak y={280}>
      <Balon g={sp(t, 0.05, 9)} yazi="❓ TEK SORU" boy={70} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", width: 900, marginTop: 50 }}>
        {Array.from({ length: 12 }).map((_, i) => <Balon key={i} g={sp(t, 0.9 + i * 0.07, 10)} yazi={["💬", "💬💬", "💬"][i % 3]} boy={40} renk={i % 2 ? PEMBE_A : "white"} ters={i % 2 === 1} />)}
      </div>
      <div style={{ marginTop: 40 }}><Rozet g={sp(t, 2.4, 7)} renk={SARI} yazi="⭐ EN SEVİLEN ÜRÜN" boy={70} /></div>
    </Mutlak>
    <Kisi t={t} mod="yakin" x={540} y={1000} olcek={0.5} ifade={{ kas: 0.6, bakY: -0.5, agiz: "sasir" }} />
  </>) },
  // 2 — 2010: güzellik blogu
  { bas: n("n2") - 0.05, son: n("n3"), gecis: "flas", alt: 1500, kam: [[0,540,960,1],[0.4,540,820,1.08],[6,540,820,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n2") + d, 10);
    return (<>
      <Duz ust="#3d2240" alt="#140a16" /><Izgara />
      <Mutlak y={270}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 210, color: SARI, lineHeight: 1, transform: `scale(${s(0.05)})` }}>2010</div>
        <div style={{ marginTop: 30, width: 820, background: KREM, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", transform: `translateY(${(1 - s(0.8)) * 900}px)` }}>
          <div style={{ height: 50, background: "#e6dccd", display: "flex", alignItems: "center", gap: 10, paddingLeft: 20 }}>{["#ff5a5a", "#ffd93d", "#2ed47a"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}</div>
          <div style={{ padding: "26px 34px" }}>
            <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: "#1b1f2e" }}>Into The Gloss</div>
            <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#8a7f72" }}>güzellik blogu</div>
            {[0, 1, 2].map((i) => <div key={i} style={{ display: "flex", gap: 16, marginTop: 20, opacity: s(1.6 + i * 0.3) }}><div style={{ width: 120, height: 90, borderRadius: 12, background: [PEMBE_A, "#ffd9b8", "#d8c8f0"][i] }} /><div style={{ flex: 1 }}>{[1, 0.7].map((w, j) => <div key={j} style={{ height: 16, width: `${w * 100}%`, background: "#d6ccbf", borderRadius: 8, marginTop: j ? 12 : 10 }} />)}</div></div>)}
          </div>
        </div>
        <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 36, color: "#e8c6d6", marginTop: 20, opacity: s(1.2) }}>kurucu: Emily Weiss</div>
      </Mutlak>
    </>);
  } },
  // 3 — 2014: blog → marka
  { bas: n("n3"), son: n("n4"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,820,1.08],[6,540,820,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n3") + d, 10);
    return (<>
      <Duz ust="#7a2c52" alt="#2a0f1e" /><Izgara />
      <Mutlak y={300}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 170, color: SARI, lineHeight: 1, transform: `scale(${s(0.05)})` }}>2014</div>
        <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 40 }}>
          <Kart g={s(0.35)} style={{ fontWeight: 900, fontSize: 44, textAlign: "center" }}>📝<br />BLOG</Kart>
          <div style={{ fontSize: 90, color: PEMBE_A, transform: `scale(${s(0.6)})` }}>➜</div>
          <Kart g={s(0.85)} style={{ fontWeight: 900, fontSize: 44, textAlign: "center" }}>👥<br />KİTLE</Kart>
        </div>
        <div style={{ fontSize: 90, color: PEMBE_A, transform: `scale(${s(1.1)})` }}>⬇</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 140, color: "white", textShadow: `0 10px 0 ${PEMBE_K}`, transform: `scale(${sp(t, n("n3") + 1.35, 7)})` }}>Glossier.</div>
      </Mutlak>
    </>);
  } },
  // 4 — soru: hayalindeki yüz temizleyici?
  { bas: n("n4"), son: n("n5"), gecis: "flas", alt: 1500, kam: [[0,540,960,1],[0.5,540,840,1.08],[6,540,840,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n4") + d, 10);
    return (<>
      <Duz ust="#2a1f4d" alt="#120d24" /><Bokeh t={t} renk={PEMBE} seed={8} />
      <Mutlak y={300}>
        <Yazi boy={50} renk={PEMBE_A} g={s(0.05)}>OKURLARA SORU</Yazi>
        <div style={{ marginTop: 30, background: "white", borderRadius: 40, padding: "34px 44px", width: 860, transform: `scale(${s(0.4)})`, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", fontFamily: POP, fontWeight: 900, fontSize: 64, color: "#1b1f2e", lineHeight: 1.15, textAlign: "center" }}>
          Hayalindeki <span style={{ color: PEMBE_K }}>yüz temizleyici</span> nasıl olmalı? 🤔
        </div>
        <div style={{ marginTop: 50 }}><Sise g={s(1.4)} olcek={0.8} yazi="???" /></div>
      </Mutlak>
    </>);
  } },
  // 5 — binlerce cevap → Milky Jelly
  { bas: n("n5"), son: n("n6"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,820,1.08],[7,540,820,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n5") + d, 10);
    const C = ["💬 ••••", "💬 •••••••", "💬 •••••", "💬 ••••••", "💬 •••", "💬 •••••••", "💬 •••••", "💬 ••••"];
    const top = interpolate(t, [n("n5") + 2.4, n("n5") + 3.2], [0, 1], { ...kl, easing: Easing.in(Easing.cubic) });
    return (<>
      <Duz ust="#5a1f3d" alt="#1f0a16" /><Izgara />
      <Mutlak y={270}>
        <Rozet g={s(0.05)} renk={SARI} yazi="BİNLERCE CEVAP" boy={70} />
        <div style={{ position: "relative", width: 980, height: 420, marginTop: 30 }}>
          {C.map((c, i) => {
            const x0 = 40 + (i % 3) * 310 + (i % 2) * 40, y0 = Math.floor(i / 3) * 140;
            return <div key={i} style={{ position: "absolute", left: x0 + (440 - x0) * top, top: y0 + (380 - y0) * top, opacity: 1 - top * 0.9 }}><Balon g={sp(t, n("n5") + 0.4 + i * 0.12, 10) * (1 - top * 0.6)} yazi={c} boy={32} renk={i % 2 ? PEMBE_A : "white"} /></div>;
          })}
        </div>
        <Sise g={sp(t, n("n5") + 3.0, 8)} olcek={0.85} yazi="MILKY JELLY" />
        <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#e8c6d6", marginTop: 10, opacity: s(3.4) }}>markanın ilk temizleyicisi</div>
      </Mutlak>
    </>);
  } },
  // 6 — 2019: 1,2 milyar dolar
  { bas: n("n6"), son: n("n7"), gecis: "flas", alt: 1500, kam: [[0,540,960,1],[0.5,540,820,1.08],[7,540,820,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n6") + d, 10);
    return (<>
      <Duz ust="#3a2a5a" alt="#120b24" /><Bokeh t={t} renk={MOR} seed={6} />
      <Mutlak y={290}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 200, color: SARI, lineHeight: 1, transform: `scale(${s(0.05)})` }}>2019</div>
        <Kart g={s(0.8)} style={{ marginTop: 30, textAlign: "center", width: 720 }}><div style={{ fontWeight: 700, fontSize: 36, opacity: 0.6 }}>şirket değeri</div><div style={{ fontWeight: 900, fontSize: 100, color: "#0f9d58", whiteSpace: "nowrap" }}>$1,2 MİLYAR</div></Kart>
        <div style={{ fontSize: 120, marginTop: 30, transform: `scale(${s(1.6)})` }}>🦄</div>
        <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#c9b6e8", opacity: s(1.9) }}>Kaynak: Fortune, TechCrunch (Mart 2019)</div>
      </Mutlak>
    </>);
  } },
  // 7 — ders: tahmin etme ✗ → müşterine sor ✓
  { bas: n("n7"), son: n("n8"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,820,1.08],[5,540,820,1.08]], render: (t) => {
    const s = (d: number) => sp(t, n("n7") + d, 10);
    const ciz = interpolate(t, [n("n7") + 1.0, n("n7") + 1.3], [0, 1], kl);
    return (<>
      <Duz ust="#ff8a1f" alt="#c2410c" /><Izgara renk="rgba(255,255,255,0.1)" />
      <Mutlak y={320}>
        <Yazi boy={70} renk="#1b1f2e" g={s(0.05)} style={{ textShadow: "none" }}>DERS</Yazi>
        <div style={{ position: "relative", marginTop: 30, transform: `scale(${s(0.5)})` }}>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 84, color: "rgba(27,31,46,0.6)" }}>🔮 TAHMİN ETME</div>
          <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 12, background: KIRMIZI, borderRadius: 6, transform: `scaleX(${ciz}) rotate(-4deg)`, transformOrigin: "0 50%" }} />
        </div>
        <div style={{ marginTop: 40 }}><Rozet g={s(1.4)} renk="white" yazi="💬 MÜŞTERİNE SOR" boy={80} /></div>
      </Mutlak>
    </>);
  } },
  // 8 — soru
  { bas: n("n8"), son: n("n9"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,860,1.12],[2.4,540,860,1.12]], render: (t) => (<>
    <Duz ust="#2a1f4d" alt="#120d24" /><Izgara />
    <Mutlak y={280}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, background: "white", borderRadius: 40, padding: "26px 40px", transform: `scale(${sp(t, n("n8") + 0.2, 9)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
        <div style={{ fontSize: 70 }}>💬</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", lineHeight: 1.1 }}>Müşterine en son<br />ne sordun?</div>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
        {["Anket", "DM", "Yorum", "Hiç"].map((m, i) => <div key={i} style={{ fontFamily: POP, fontWeight: 900, fontSize: 38, color: "white", background: "#3a2f55", borderRadius: 22, padding: "12px 20px", transform: `scale(${sp(t, n("n8") + 1.0 + i * 0.15, 9)})` }}>{m}</div>)}
      </div>
    </Mutlak>
    <Kisi t={t} mod="yakin" x={540} y={760} olcek={0.8} ifade={{ kas: 0.5, gozGul: 0.3, bakY: -0.4 }} />
  </>) },
  // 9 — çağrı: telefon ekranında profil + takip et, Berkay el sallar
  { bas: n("n9"), son: plan.bitis, gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.8,600,900,1.08],[1.9,600,900,1.08],[2.4,480,960,1.06],[3.2,480,960,1.06]], render: (t) => {
    const tik = (plan as any).takipTik as number, basma = interpolate(t, [tik - 0.08, tik, tik + 0.12], [1, 0.9, 1], kl), takip = t >= tik;
    const g = sp(t, n("n9"), 11);
    return (<>
      <Duz ust="#ff8a1f" alt="#ff5a1f" /><Izgara renk="rgba(255,255,255,0.1)" />
      <div style={{ position: "absolute", left: 470, top: 380, width: 520, height: 1040, background: "#0f1320", borderRadius: 70, border: "14px solid #1b1f2e", boxShadow: "0 40px 90px rgba(0,0,0,0.45)", transform: `translateY(${(1 - g) * 900}px) rotate(4deg)`, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110 }}>
        <div style={{ width: 200, height: 200, borderRadius: "50%", background: "linear-gradient(135deg,#ff8a1f,#b45aff)", padding: 8 }}><div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#232c4f", overflow: "hidden" }}>
          <svg width={184} height={184} viewBox="60 40 280 280"><BerkayBas ifade={{ agiz: "gulumse", gozGul: 0.3 }} govde={false} /></svg></div></div>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 30, color: "white", marginTop: 22 }}>eticaretteperdearkasi</div>
        <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#aab3c8", marginTop: 4, textAlign: "center", lineHeight: 1.2 }}>E-ticarette<br /><span style={{ color: TURUNCU, fontWeight: 900, fontSize: 40 }}>perde arkası</span></div>
        <div style={{ transform: `scale(${basma})`, marginTop: 40, fontFamily: POP, fontWeight: 900, fontSize: 44, color: takip ? "white" : "#1b1f2e", background: takip ? "#2a3350" : "white", borderRadius: 20, padding: "18px 60px" }}>{takip ? "✓ Takip" : "Takip et"}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 150px)", gap: 8, marginTop: 44 }}>{Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ height: 150, background: ["#3c2752", "#0f5c3a", "#6e1a1a", "#123c55", "#2a1f4d", "#ff6a1f"][i], borderRadius: 8 }} />)}</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 255, width: 1000, display: "flex", justifyContent: "center", transform: `scale(${sp(t, n("n9") + 0.3)})` }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", background: "white", borderRadius: 999, padding: "14px 40px", boxShadow: "0 16px 40px rgba(0,0,0,0.25)" }}>@eticaretteperdearkasi</div>
      </div>
      <Kisi t={t} mod="tam" x={230} y={820} olcek={0.5} poz="selam" ifade={{ gozGul: 0.5, kas: 0.4 }} bas0={n("n9")} />
    </>);
  } },
];

// ---------- altyazı (çekime göre konum; yüzü kapatmaz) ----------
const VURGU = ["soru", "cevaplar", "sevilen", "2010", "blogu", "2014", "glossier", "hayalinizdeki", "binlerce", "milky", "2019", "1,2", "milyar", "tahmin", "sor", "yorumlara", "takip"];
const VURGU_ESKI = ["yılbaşı", "üç", "hatadan", "bir", "iki", "son", "kargo", "yetişmeyecekse", "sipariş", "iade", "değişim", "yüzde", "seksen", "hediye", "fiyatsız", "not", "rakibinden", "hazırladın", "yaz", "takip"];
// Instagram Reels güvenli bölgesi (1080x1920): üstte 250 px (profil/başlık), altta 420 px (açıklama, kullanıcı adı, müzik),
// sağda 130 px (beğen/yorum/paylaş düğmeleri). Altyazı ve önemli yazılar bu kutunun içinde kalır: x 60–950, y 250–1500.
export const GUVENLI = { ust: 250, alt: 1500, sol: 60, sag: 950 };
const Altyazi: React.FC<{ t: number; y: number }> = ({ t, y }) => {
  const v = VOS.find((x) => t >= x.bas - 0.05 && t < x.son + 0.2);
  if (!v) return null;
  const ws = v.metin.split(" "), ilerleme = (t - v.bas) / Math.max(0.1, v.son - v.bas);
  // istenen konum güvenli bölgeye kırpılır; alt yarıda ise blok alttan 1500'e hizalanır (satır sayısı ne olursa olsun taşmaz)
  const konum: React.CSSProperties = y > 1250 ? { bottom: 1920 - GUVENLI.alt } : { top: Math.max(GUVENLI.ust, y) };
  return (
    <div style={{ position: "absolute", ...konum, left: GUVENLI.sol, width: GUVENLI.sag - GUVENLI.sol, textAlign: "center", lineHeight: 1.2 }}>
      <span style={{ background: "rgba(10,12,22,0.55)", borderRadius: 18, padding: "6px 18px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {ws.map((w, i) => {
          const yak = i / ws.length <= ilerleme + 0.02, temiz = w.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9%,]/g, "");
          const vur = VURGU.some((x) => temiz.startsWith(x));
          return <span key={i} style={{ fontFamily: POP, fontWeight: 800, fontSize: 48, color: vur ? "#FFB347" : "white", opacity: yak ? 1 : 0.4 }}>{w} </span>;
        })}
      </span>
    </div>
  );
};

// ---------- geçişler + kamera ----------
const GECIS = 0.24;
const CekimKatmani: React.FC<{ c: Cekim; t: number; giris: number; cikis: number }> = ({ c, t, giris, cikis }) => {
  // giris: 0..1 (yeni çekim giriyor), cikis: 0..1 (bu çekim çıkıyor); kamera: yavaş itme + hafif kayma
  const yerel = t - c.bas, sure = c.son - c.bas;
  const p = Math.min(1, yerel / Math.max(0.5, sure));
  const k = kamera(c.kam, yerel);
  const nefesKam = 1 + 0.012 * (1 + Math.sin(yerel * 1.7)) / 2;   // el kamerası hissi
  const z = k.z * nefesKam;
  let tf = `translate(${540 - k.x * z}px, ${960 - k.y * z}px) scale(${z})`, op = 1, blur = 0;
  void p;
  const e = 1 - giris;
  if (giris < 1) {
    if (c.gecis === "kay") { tf = `translateX(${e * 1080}px) ` + tf; blur = e * 18; }
    if (c.gecis === "kayTers") { tf = `translateX(${-e * 1080}px) ` + tf; blur = e * 18; }
    if (c.gecis === "zoom") { tf = `translate(540px,960px) scale(${1 + e * 0.6}) translate(-540px,-960px) ` + tf; op = giris; blur = e * 10; }
  }
  if (cikis > 0) { const g2 = cikis; op *= c.gecis === "zoom" ? 1 : 1; tf = `translate(540px,960px) scale(${1 + g2 * 0.05}) translate(-540px,-960px) ` + tf; }
  return (
    <AbsoluteFill style={{ transform: tf, transformOrigin: "0 0", opacity: op, filter: blur > 0.5 ? `blur(${blur}px)` : undefined, overflow: "hidden" }}>
      {c.render(t, yerel)}
    </AbsoluteFill>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let i = 0;
  for (let j = 0; j < CEKIMLER.length; j++) if (t >= CEKIMLER[j].bas) i = j;
  const c = CEKIMLER[i], once = i > 0 ? CEKIMLER[i - 1] : null;
  const yerel = t - c.bas;
  const giris = c.gecis === "kes" || c.gecis === "flas" ? 1 : interpolate(yerel, [0, GECIS], [0, 1], { ...kl, easing: Easing.out(Easing.cubic) });
  const flas = c.gecis === "flas" ? interpolate(yerel, [0, 0.05, 0.22], [0.9, 0.9, 0], kl) : 0;
  return (
    <AbsoluteFill style={{ background: "#0b0e18" }}>
      <Font />
      {once && giris < 1 ? <CekimKatmani c={once} t={t} giris={1} cikis={giris} /> : null}
      <CekimKatmani c={c} t={t} giris={giris} cikis={0} />
      {flas > 0 ? <AbsoluteFill style={{ background: "white", opacity: flas }} /> : null}
      <Altyazi t={t} y={typeof c.alt === "number" ? c.alt : c.alt(yerel)} />
      {(plan as any).ses ? <Audio src={staticFile((plan as any).ses)} /> : null}
    </AbsoluteFill>
  );
};
