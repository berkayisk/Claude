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
// Yerleşim kuralı (güvenli bölge): grafikler y 250–1150; tam boy karakterin yüzü ≤1250; yakın plan yüzleri y 600–1150 arasında; altyazı alttan 1500'e hizalı.
const Faks: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={420 * s} height={300 * s} viewBox="0 0 420 300">
    <rect x={20} y={90} width={380} height={190} rx={28} fill="#e9edf5" stroke="#1b2442" strokeWidth={8} />
    <rect x={80} y={30} width={260} height={90} rx={10} fill="#fff" stroke="#1b2442" strokeWidth={8} />
    {[0, 1, 2].map((i) => <line key={i} x1={110} y1={55 + i * 20} x2={310 - i * 40} y2={55 + i * 20} stroke="#9aa6bf" strokeWidth={8} strokeLinecap="round" />)}
    <rect x={60} y={150} width={140} height={60} rx={10} fill="#1b2442" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={250 + (i % 3) * 45} cy={160 + Math.floor(i / 3) * 45} r={14} fill="#9aa6bf" />)}
  </svg>
);
const Kapi: React.FC<{ x: number; y: number; acik: number }> = ({ x, y, acik }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={150} height={260} rx={8} fill="#3a2a1f" />
    <rect x={10} y={10} width={130} height={250} rx={6} fill="#8a5a3a" transform={`skewY(${-acik * 10})`} />
    <circle cx={115} cy={140} r={8} fill={SARI} />
  </g>
);

const CEKIMLER: Cekim[] = [
  // 1 — kanca: 5.000 $ + ampul (fikir)
  { bas: 0, son: n("n2") - 0.05, gecis: "kes", alt: 1500, kam: [[0,540,620,1.25],[1.2,540,640,1.25],[1.8,540,900,1],[3,540,900,1]], render: (t) => {
    const g = sp(t, 0.05, 9), a = sp(t, 1.0, 7);
    return (<>
      <Duz ust="#151a2c" alt="#0b0e18" /><Bokeh t={t} renk={SARI} seed={2} />
      <Mutlak y={280}>
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <div style={{ transform: `scale(${g}) rotate(${(1 - g) * -20}deg)`, background: "#2ED47A", color: "#06301b", fontFamily: POP, fontWeight: 900, fontSize: 120, borderRadius: 30, padding: "20px 44px", boxShadow: "0 30px 80px rgba(46,212,122,0.35)" }}>$5.000</div>
          <div style={{ fontSize: 80, color: "white", fontFamily: POP, fontWeight: 900, opacity: a }}>+</div>
          <div style={{ fontSize: 170, transform: `scale(${a})`, filter: `drop-shadow(0 0 ${30 * a}px ${SARI})` }}>💡</div>
        </div>
        <Yazi boy={66} g={sp(t, 1.6)} style={{ marginTop: 40 }}>NE YAPARDIN?</Yazi>
      </Mutlak>
      <Kisi t={t} mod="tam" x={540} y={760} olcek={0.5} poz="dusun" ifade={{ kasAci: 0.4, bakX: 0.5, bakY: -0.8 }} bas0={0.4} />
    </>);
  } },
  // 2 — 7 yıl kapı kapı faks
  { bas: n("n2") - 0.05, son: n("n3"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,420,600,1.3],[2.2,700,600,1.3],[2.8,540,960,1]], render: (t) => {
    const yil = Math.round(interpolate(t, [n("n2") + 0.4, n("n2") + 2.6], [1, 7], kl));
    return (<>
      <Duz ust="#e9eef7" alt="#cdd6e6" />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[0, 1, 2, 3, 4].map((i) => <Kapi key={i} x={60 + i * 200} y={420} acik={Math.max(0, Math.sin(t * 2 + i))} />)}
        <rect x={0} y={680} width={1080} height={20} fill="#9aa6bf" />
      </svg>
      <Mutlak y={250}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 64, color: "#1b2442" }}>KAPI KAPI · <span style={{ color: KIRMIZI }}>{yil}. YIL</span></div></Mutlak>
      <div style={{ position: "absolute", left: 140 + ((t - n("n2")) * 120) % 700, top: 760 }}><Faks s={0.8} /></div>
      <Kisi t={t} mod="tam" x={830} y={760} olcek={0.48} poz="anlat" ayna ifade={{ kas: 0.3 }} bas0={n("n2")} />
    </>);
  } },
  // 3 — kendi derdi: çorap + makas
  { bas: n("n3"), son: n("n4"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[1.0,540,760,1.25],[2.6,540,760,1.25],[3.1,540,960,1]], render: (t) => {
    const kes = interpolate(t, [n("n3") + 1.6, n("n3") + 2.4], [0, 1], kl);
    return (<>
      <Duz ust="#ffe3ee" alt="#ffc7dc" />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <path d="M390,260 L690,260 L690,560 C690,640 640,700 600,760 L600,900" stroke="#3a2a3a" strokeWidth={0} fill="none" />
        <path d="M400,260 L520,260 L520,840 C520,880 500,900 470,900 L430,900 C410,900 400,880 400,860 Z" fill="#2b2230" />
        <path d="M560,260 L680,260 L680,860 C680,880 670,900 650,900 L610,900 C580,900 560,880 560,840 Z" fill="#2b2230" />
        <g opacity={1 - kes} transform={`translate(0,${kes * 200})`}>
          <path d="M400,800 L520,800 L520,840 C520,880 500,900 470,900 L430,900 C410,900 400,880 400,860 Z" fill="#433650" />
          <path d="M560,800 L680,800 L680,860 C680,880 670,900 650,900 L610,900 C580,900 560,880 560,840 Z" fill="#433650" />
        </g>
        <line x1={360} y1={800} x2={720} y2={800} stroke={KIRMIZI} strokeWidth={6} strokeDasharray="18 12" opacity={1 - kes * 0.5} />
        <g transform={`translate(${300 + kes * 460},800) rotate(${Math.sin(t * 18) * 14})`}>
          <circle cx={-40} cy={-30} r={22} fill="none" stroke="#1b2442" strokeWidth={10} /><circle cx={-40} cy={30} r={22} fill="none" stroke="#1b2442" strokeWidth={10} />
          <path d="M-22,-20 L60,8 M-22,20 L60,-8" stroke="#8a93a6" strokeWidth={10} strokeLinecap="round" />
        </g>
      </svg>
      <Mutlak y={930} x={60} w={620}><Yazi boy={60} renk="#7a1d4a" g={sp(t, n("n3") + 2.4)}>KENDİ SORUNU<br />= İLK ÜRÜN</Yazi></Mutlak>
      <Kisi t={t} mod="yakin" x={830} y={700} olcek={0.6} ayna ifade={{ kas: 0.8, goz: 1.1, agiz: "sasir" }} />
    </>);
  } },
  // 4 — 5.000 $ birikim, tek ürün, patenti kendisi yazdı
  { bas: n("n4"), son: n("n5"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.6,380,620,1.35],[2.2,380,620,1.35],[2.8,700,700,1.35],[4,700,700,1.35]], render: (t) => (<>
      <Duz ust="#1b2442" alt="#0f1424" /><Izgara />
      <div style={{ position: "absolute", left: 90, top: 320, width: 440, background: "#2ED47A", borderRadius: 30, padding: 34, transform: `scale(${sp(t, n("n4"))})`, textAlign: "center" }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 92, color: "#06301b" }}>$5.000</div>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 36, color: "#06301b" }}>TÜM BİRİKİM</div>
        <div style={{ marginTop: 20, background: "#06301b", color: "white", fontFamily: POP, fontWeight: 900, fontSize: 52, borderRadius: 18, padding: "8px 0" }}>1 ÜRÜN</div>
      </div>
      <div style={{ position: "absolute", left: 590, top: 300, width: 400, height: 520, background: "white", borderRadius: 18, padding: 34, transform: `rotate(4deg) translateY(${(1 - sp(t, n("n4") + 1.6)) * 600}px)`, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 40, color: "#1b2442" }}>PATENT</div>
        {Array.from({ length: 7 }).map((_, j) => <div key={j} style={{ height: 14, width: `${88 - ((j * 19) % 35)}%`, background: "#c4cde0", borderRadius: 7, marginTop: 22 }} />)}
        <div style={{ marginTop: 30, fontFamily: "cursive", fontSize: 50, color: "#2a5bd7", transform: "rotate(-6deg)" }}>S. Blakely</div>
      </div>
      <Mutlak y={900}><Yazi boy={54} renk={SARI} g={sp(t, n("n4") + 2.4)}>AVUKAT YOK · KENDİ YAZDI</Yazi></Mutlak>
      <Kisi t={t} mod="tam" x={540} y={1000} olcek={0.44} poz="goster" ifade={{ bakX: 0.5, bakY: -0.7, kas: 0.4 }} bas0={n("n4")} />
    </>) },
  // 5 — köprü: nasıl sattı? (yakın plan ortada, soru işaretleri)
  { bas: n("n5"), son: n("n6"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[0.4,540,860,1.15],[2.4,540,860,1.15]], render: (t) => (<>
      <Duz ust="#2a1f4d" alt="#120d24" /><Bokeh t={t} renk={MOR} n={18} seed={9} />
      {[0, 1, 2, 3].map((i) => { const g = sp(t, n("n5") + i * 0.12, 7);
        return <div key={i} style={{ position: "absolute", left: [110, 860, 150, 840][i], top: [330, 300, 1050, 1000][i] - Math.sin(t * 2 + i) * 20, fontFamily: POP, fontWeight: 900, fontSize: [150, 120, 110, 140][i], color: [TURUNCU, "white", PEMBE, SARI][i], transform: `scale(${g}) rotate(${(i - 1.5) * 12}deg)` }}>?</div>; })}
      <Kisi t={t} mod="yakin" x={540} y={420} olcek={1.55} ifade={{ kasAci: 0.6, bakX: 0.6, bakY: -0.6, egim: -5 }} />
    </>) },
  // 6 — alıcıyı tuvalete götürdü, kendi üstünde gösterdi
  { bas: n("n6"), son: n("n7"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.6,540,620,1.3],[2.6,540,620,1.3],[3.2,540,900,1.05],[4.5,540,900,1.05]], render: (t) => {
    const ac = interpolate(t, [n("n6") + 1.0, n("n6") + 1.8], [0, 1], kl);
    return (<>
      <Duz ust="#dfe7ef" alt="#c2cfdd" />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={(i % 6) * 180} y={260 + Math.floor(i / 6) * 180} width={176} height={176} fill="#eef3f8" stroke="#c9d4e0" strokeWidth={4} />)}
        <g transform="translate(330,280)">
          <rect x={0} y={0} width={420} height={620} rx={14} fill="#5a6f8a" />
          <rect x={14} y={14} width={392} height={606} rx={10} fill="#7a90ad" transform={`skewY(${-ac * 14})`} style={{ transformOrigin: "14px 0" }} />
          <rect x={150} y={70} width={120} height={120} rx={60} fill="#ffffff" opacity={0.9} />
          <text x={210} y={150} textAnchor="middle" fontSize={70}>🚻</text>
        </g>
      </svg>
      <Mutlak y={960}><div style={{ background: "#1b2442", color: "white", fontFamily: POP, fontWeight: 900, fontSize: 56, borderRadius: 999, padding: "14px 44px", transform: `scale(${sp(t, n("n6") + 2.2)})` }}>"ÖNCE / SONRA" CANLI DEMO</div></Mutlak>
      <Kisi t={t} mod="tam" x={180} y={760} olcek={0.46} poz="goster" ifade={{ gozGul: 0.4, kas: 0.4, bakX: 0.7 }} bas0={n("n6")} />
    </>);
  } },
  // 7 — 7 şubede rafta
  { bas: n("n7"), son: n("n8"), gecis: "flas", alt: 1500, kam: [[0,540,700,1.2],[1.6,540,700,1.2],[2.1,540,960,1]], render: (t) => (<>
      <Duz ust="#2b1d3f" alt="#141a2e" />
      <Mutlak y={250}><Yazi boy={80} renk={SARI} g={sp(t, n("n7"))}>7 MAĞAZA RAFI</Yazi></Mutlak>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 7 }).map((_, i) => { const g = sp(t, n("n7") + 0.2 + i * 0.15), x = 70 + (i % 4) * 240, y = 400 + Math.floor(i / 4) * 300;
          return <g key={i} transform={`translate(${x},${y + (1 - g) * 200})`} opacity={g}>
            <rect width={200} height={250} rx={14} fill="#3a2f55" /><rect y={170} width={200} height={14} fill="#5a4a80" />
            {[0, 1, 2].map((j) => <rect key={j} x={20 + j * 60} y={80} width={46} height={90} rx={8} fill={[PEMBE, "#2b2230", PEMBE][j]} />)}
          </g>; })}
      </svg>
      <Kisi t={t} mod="tam" x={830} y={760} olcek={0.48} poz="selam" ayna ifade={{ gozGul: 0.6, kas: 0.5 }} bas0={n("n7") + 0.3} />
    </>) },
  // 8 — ilk yıl 4 milyon $
  { bas: n("n8"), son: n("n9"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.8,540,700,1.2],[2.6,540,700,1.2]], render: (t) => {
    const v = interpolate(t, [n("n8") + 0.4, n("n8") + 2.2], [0, 4], { ...kl, easing: Easing.out(Easing.cubic) });
    return (<>
      <Duz ust="#0b3d2e" alt="#04170f" /><Izgara renk="rgba(46,212,122,0.08)" />
      <Mutlak y={280}>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 44, color: "#bfeedd" }}>İLK YIL SATIŞ</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 230, color: YESIL, lineHeight: 1.05, textShadow: "0 0 50px rgba(46,212,122,0.5)" }}>${v.toFixed(1).replace(".", ",")}</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 80, color: "white" }}>MİLYON DOLAR</div>
      </Mutlak>
      <Kisi t={t} mod="yakin" x={540} y={700} olcek={0.8} ifade={{ kas: 0.9, goz: 1.1, agiz: "sasir" }} />
    </>);
  } },
  // 9 — 21 yıl dış yatırım yok
  { bas: n("n9"), son: n("n10"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.6,540,620,1.3],[2.8,540,620,1.3],[3.3,540,960,1]], render: (t) => {
    const yil = Math.round(interpolate(t, [n("n9") + 0.5, n("n9") + 2.6], [0, 21], kl));
    return (<>
      <Duz ust="#151a2c" alt="#0b0e18" />
      <Mutlak y={260}><Yazi boy={200} renk={SARI} g={sp(t, n("n9"))}>{yil} YIL</Yazi>
        <div style={{ marginTop: 30, display: "flex", gap: 20, alignItems: "center", transform: `scale(${sp(t, n("n9") + 1.2)})` }}>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: "white" }}>YATIRIMCI</div>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: "white", background: KIRMIZI, borderRadius: 16, padding: "4px 24px" }}>0 ₺</div>
        </div>
      </Mutlak>
      <Kisi t={t} mod="tam" x={540} y={880} olcek={0.42} poz="anlat" ifade={{ kas: 0.4 }} bas0={n("n9")} />
    </>);
  } },
  // 10 — 2021, 1,2 milyar $
  { bas: n("n10"), son: n("n11"), gecis: "flas", alt: 1500, kam: [[0,540,640,1.3],[2.6,540,640,1.3],[3.2,540,960,1]], render: (t) => {
    const v = interpolate(t, [n("n10") + 1.2, n("n10") + 3.0], [0, 1.2], { ...kl, easing: Easing.out(Easing.cubic) });
    return (<>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #3a2a00 0%, #0b0800 70%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 40 }).map((_, i) => { const d = Math.max(0, t - n("n10") - 2.4); if (d <= 0) return null;
          const x = 540 + Math.cos(i * 2.4) * (200 + (i % 7) * 60) * Math.min(1, d * 2), y = 560 + Math.sin(i * 1.7) * 260 * Math.min(1, d * 2) + d * d * 300;
          return <rect key={i} x={x} y={y} width={18} height={10} fill={[TURUNCU, YESIL, MAVI, SARI, PEMBE][i % 5]} transform={`rotate(${i * 40 + d * 300} ${x} ${y})`} />; })}
      </svg>
      <Mutlak y={300}><Yazi boy={70} g={sp(t, n("n10"))}>2021 · ŞİRKET DEĞERİ</Yazi>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 210, color: SARI, lineHeight: 1.05, textShadow: "0 0 50px rgba(255,217,61,0.4)" }}>${v.toFixed(1).replace(".", ",")}</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 90, color: "white" }}>MİLYAR</div>
      </Mutlak>
      <Kisi t={t} mod="tam" x={540} y={950} olcek={0.4} poz="selam" ifade={{ gozGul: 0.6, kas: 0.5 }} bas0={n("n10") + 2.4} />
    </>);
  } },
  // 11 — "sen de satıcıysan" (doğrudan izleyiciye: yakın plan, işaret)
  { bas: n("n11"), son: n("n12"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[0.5,540,820,1.15],[2.4,540,820,1.15]], render: (t) => (<>
      <Duz ust="#ff8a1f" alt="#ff5a1f" /><Izgara renk="rgba(255,255,255,0.1)" />
      <Mutlak y={260}><Yazi boy={100} g={sp(t, n("n11") + 0.4)}>SEN DE<br /><span style={{ color: "#1b1f2e" }}>SATICIYSAN</span></Yazi></Mutlak>
      <Kisi t={t} mod="tam" x={540} y={660} olcek={0.56} poz="goster" ifade={{ kas: 0.5, gozGul: 0.2 }} bas0={n("n11")} />
    </>) },
  // 12 — ders 1: tek ürün
  { bas: n("n12"), son: n("n13"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[1.2,540,620,1.25],[3,540,620,1.25]], render: (t) => {
    const ele = interpolate(t, [n("n12") + 0.8, n("n12") + 2.0], [0, 1], kl);
    return (<>
      <Duz ust="#1b2442" alt="#0f1424" />
      <Mutlak y={250}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: SARI }}>DERS 1</div></Mutlak>
      <div style={{ position: "absolute", left: 90, top: 360, width: 900, display: "grid", gridTemplateColumns: "repeat(10, 82px)", gap: 8 }}>
        {Array.from({ length: 50 }).map((_, i) => <div key={i} style={{ width: 82, height: 82, borderRadius: 14, background: i === 24 ? PEMBE : "#3a4560", opacity: i === 24 ? 1 : 1 - ele * 0.85, transform: `scale(${i === 24 ? 1 + ele * 1.6 : 1 - ele * 0.3})`, zIndex: i === 24 ? 2 : 1, position: "relative", boxShadow: i === 24 ? `0 0 ${40 * ele}px ${PEMBE}` : "none" }} />)}
      </div>
      <Mutlak y={880}><Yazi boy={66} g={sp(t, n("n12") + 1.6)}>100 ÜRÜN DEĞİL · <span style={{ color: PEMBE }}>1 ÇÖZÜM</span></Yazi></Mutlak>
      <Kisi t={t} mod="tam" x={880} y={940} olcek={0.4} poz="goster" ayna ifade={{ bakX: -0.7, bakY: -0.6 }} bas0={n("n12")} />
    </>);
  } },
  // 13 — ders 2: kendin göster (telefon kamerası)
  { bas: n("n13"), son: n("n14"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.6,560,700,1.3],[2.8,560,700,1.3],[3.3,540,960,1]], render: (t) => {
    const g = sp(t, n("n13"), 11), kayit = Math.floor(t * 2) % 2 === 0;
    return (<>
      <Duz ust="#ffe3ee" alt="#ffc7dc" />
      <Mutlak y={250}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: "#7a1d4a" }}>DERS 2</div></Mutlak>
      <div style={{ position: "absolute", left: 300, top: 340, width: 480, height: 820, background: "#0f1320", borderRadius: 64, border: "14px solid #1b1f2e", transform: `translateY(${(1 - g) * 900}px) rotate(-3deg)`, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,0.35)" }}>
        <svg width={452} height={792} viewBox="0 0 452 792"><rect width={452} height={792} fill="#3a2f55" />
          <g transform="translate(226,170) scale(0.95) translate(-200,0)"><BerkayBas ifade={{ agiz: vizemAt(t) === "X" ? "gulumse" : vizemAt(t), gozGul: 0.3 }} /></g></svg>
        <div style={{ position: "absolute", top: 30, left: 30, display: "flex", alignItems: "center", gap: 10, fontFamily: POP, fontWeight: 800, fontSize: 30, color: "white" }}><div style={{ width: 22, height: 22, borderRadius: 11, background: kayit ? KIRMIZI : "transparent", border: `3px solid ${KIRMIZI}` }} />CANLI</div>
      </div>
      <Mutlak y={1180}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 52, color: "#7a1d4a" }}>ÜRÜNÜ <span style={{ color: KIRMIZI }}>KENDİN</span> GÖSTER</div></Mutlak>
    </>);
  } },
  // 14 — ders 3: küçük başla, satarak büyü (merdiven)
  { bas: n("n14"), son: n("n15"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[0.6,540,700,1.2],[2.6,640,600,1.3],[3.2,540,960,1]], render: (t) => (<>
      <Duz ust="#0b3d2e" alt="#04170f" />
      <Mutlak y={250}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 60, color: SARI }}>DERS 3</div></Mutlak>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[0, 1, 2, 3, 4].map((i) => { const g = sp(t, n("n14") + 0.4 + i * 0.25);
          return <g key={i} opacity={g}><rect x={120 + i * 170} y={1050 - i * 130 - (1 - g) * -100} width={150} height={60 + i * 130} rx={10} fill={i === 4 ? YESIL : "#1f6b45"} />
            <text x={195 + i * 170} y={1030 - i * 130} textAnchor="middle" fontFamily="PoppinsF" fontWeight={900} fontSize={40} fill="#bfeedd">{["1", "10", "100", "1K", "∞"][i]}</text></g>; })}
      </svg>
      <Mutlak y={360}><Yazi boy={64} g={sp(t, n("n14") + 1.4)}>KÜÇÜK BAŞLA · <span style={{ color: YESIL }}>SATARAK BÜYÜ</span></Yazi></Mutlak>
      <Kisi t={t} mod="tam" x={200} y={760} olcek={0.44} poz="anlat" ifade={{ gozGul: 0.3, kas: 0.3 }} bas0={n("n14")} />
    </>) },
  // 15 — çağrı: telefon ekranında profil + takip et, Berkay el sallar
  { bas: n("n15"), son: plan.bitis, gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.8,680,880,1.18],[1.9,680,880,1.18],[2.4,420,960,1.15],[3.2,420,960,1.15]], render: (t) => {
    const tik = (plan as any).takipTik as number, basma = interpolate(t, [tik - 0.08, tik, tik + 0.12], [1, 0.9, 1], kl), takip = t >= tik;
    const g = sp(t, n("n15"), 11);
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
      <div style={{ position: "absolute", left: 40, top: 255, width: 1000, display: "flex", justifyContent: "center", transform: `scale(${sp(t, n("n15") + 0.3)})` }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", background: "white", borderRadius: 999, padding: "14px 40px", boxShadow: "0 16px 40px rgba(0,0,0,0.25)" }}>@eticaretteperdearkasi</div>
      </div>
      <Kisi t={t} mod="tam" x={230} y={820} olcek={0.5} poz="selam" ifade={{ gozGul: 0.5, kas: 0.4 }} bas0={n("n15")} />
    </>);
  } },
];

// ---------- altyazı (çekime göre konum; yüzü kapatmaz) ----------
const VURGU = ["beş", "bin", "fikir", "yedi", "kapı", "faks", "derdine", "makasla", "tek", "kendisi", "nasıl", "tuvalete", "kendi", "rafa", "dört", "milyon", "yirmi", "kuruş", "milyar", "satıcıysan", "üç", "sorunu", "göster", "kameran", "bekleme", "büyü", "takip"];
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
          const yak = i / ws.length <= ilerleme + 0.02, temiz = w.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü]/g, "");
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
