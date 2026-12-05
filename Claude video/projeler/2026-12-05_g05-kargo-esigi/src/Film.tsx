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
const Kisi1: React.FC<{ renk: string; boy?: number }> = ({ renk, boy = 70 }) => (
  <svg width={boy} height={boy * 1.4} viewBox="0 0 50 70"><circle cx={25} cy={14} r={11} fill={renk} /><path d="M6,68 C6,40 44,40 44,68 Z" fill={renk} /></svg>
);
const Kart: React.FC<{ children: React.ReactNode; g: number; style?: React.CSSProperties }> = ({ children, g, style }) => (
  <div style={{ background: KREM, borderRadius: 30, padding: "34px 44px", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", transform: `scale(${g})`, fontFamily: POP, color: "#1b1f2e", ...style }}>{children}</div>
);
const Kamyon: React.FC<{ boy: number; renk?: string }> = ({ boy, renk = YESIL }) => (
  <svg width={boy} height={boy * 0.62} viewBox="0 0 200 124">
    <rect x={4} y={14} width={120} height={78} rx={12} fill={renk} />
    <path d="M124,40 L164,40 L192,70 L192,92 L124,92 Z" fill={renk} /><path d="M134,48 L160,48 L180,70 L134,70 Z" fill="#cfe9ff" />
    <circle cx={46} cy={100} r={18} fill="#1b1f2e" /><circle cx={46} cy={100} r={7} fill="#ddd" />
    <circle cx={158} cy={100} r={18} fill="#1b1f2e" /><circle cx={158} cy={100} r={7} fill="#ddd" />
  </svg>
);
// eşik çubuğu: dolum oranı + eşik işareti
const EsikCubuk: React.FC<{ dolu: number; esik?: number; w?: number; renk?: string }> = ({ dolu, esik = 1, w = 860, renk = YESIL }) => (
  <div style={{ position: "relative", width: w, height: 84, background: "rgba(255,255,255,0.15)", borderRadius: 42, overflow: "visible" }}>
    <div style={{ width: `${Math.min(1, dolu) * 100}%`, height: "100%", background: dolu >= esik ? renk : TURUNCU, borderRadius: 42 }} />
    <div style={{ position: "absolute", left: `${esik * 100}%`, top: -18, width: 8, height: 120, marginLeft: -4, background: "white", borderRadius: 4 }} />
  </div>
);
const Para = (n: number) => `${Math.round(n)} ₺`;

const CEKIMLER: Cekim[] = [
  // 1 — kanca: bedava kargo + daha çok kazanç, sır eşikte
  { bas: 0, son: n("n2") - 0.05, gecis: "kes", alt: 1500, kam: [[0,540,620,1.15],[2.4,540,620,1.15],[3.0,540,800,1],[5,540,800,1]], render: (t) => (<>
    <Duz ust="#0b3d2e" alt="#04170f" /><Bokeh t={t} renk={YESIL} seed={3} />
    <Mutlak y={250}>
      <div style={{ transform: `translateX(${(1 - sp(t, 0.05, 11)) * -900}px)` }}><Kamyon boy={420} /></div>
      <div style={{ marginTop: 6, fontFamily: POP, fontWeight: 900, fontSize: 84, color: "#1b1f2e", background: YESIL, borderRadius: 24, padding: "6px 40px", transform: `rotate(-3deg) scale(${sp(t, 0.6, 8)})` }}>KARGO BEDAVA</div>
      <Yazi boy={92} renk={SARI} g={sp(t, 1.4, 8)} style={{ marginTop: 34 }}>KÂR ARTIYOR?</Yazi>
    </Mutlak>
    <Kisi t={t} mod="yakin" x={540} y={760} olcek={0.6} ifade={{ kas: 0.6, gozGul: 0.4, bakY: -0.5 }} />
  </>) },
  // 2 — %81 sepete ürün ekliyor (FedEx 2024)
  { bas: n("n2") - 0.05, son: n("n3"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,760,1.12],[6,540,760,1.12]], render: (t) => {
    const s = (d: number) => sp(t, n("n2") + d, 10);
    const sayi = interpolate(t, [n("n2") + 0.2, n("n2") + 1.6], [0, 81], { ...kl, easing: Easing.out(Easing.cubic) });
    return (<>
      <Duz ust="#123c55" alt="#071a28" /><Izgara />
      <Mutlak y={290}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 260, color: YESIL, lineHeight: 1, transform: `scale(${s(0.1)})`, textShadow: "0 12px 40px rgba(0,0,0,0.4)" }}>%{Math.round(sayi)}</div>
        <Yazi boy={54} g={s(0.6)}>ALIŞVERİŞÇİ</Yazi>
        <div style={{ marginTop: 40, display: "flex", gap: 14, flexWrap: "wrap", width: 760, justifyContent: "center" }}>
          {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ opacity: Math.min(1, s(0.8 + i * 0.06) * 1.5) }}><Kisi1 renk={i < 8 ? YESIL : "#5d6f86"} boy={56} /></div>)}
        </div>
        <div style={{ marginTop: 40, fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", background: KREM, borderRadius: 24, padding: "14px 34px", transform: `scale(${s(2.2)})` }}>🛒 + ÜRÜN EKLİYOR</div>
        <div style={{ marginTop: 18, fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#9fb3c8", opacity: s(2.6) }}>Kaynak: FedEx, 2024</div>
      </Mutlak>
    </>);
  } },
  // 3 — sürpriz kargo ücreti = 1 numaralı terk sebebi
  { bas: n("n3"), son: n("n4"), gecis: "flas", alt: 1500, kam: [[0,540,740,1.12],[5,540,740,1.12]], render: (t) => {
    const s = (d: number) => sp(t, n("n3") + d, 9);
    return (<>
      <Duz ust="#4a1414" alt="#1a0606" /><Bokeh t={t} renk={KIRMIZI} seed={6} />
      <Mutlak y={300}>
        <Kart g={s(0.05)} style={{ width: 760 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 44 }}><span>Ürün</span><span>349 ₺</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 48, color: KIRMIZI, marginTop: 14, transform: `scale(${0.6 + 0.4 * s(0.6)})`, transformOrigin: "0 50%" }}><span>Kargo</span><span>+89 ₺</span></div>
          <div style={{ height: 4, background: "#1b1f2e", opacity: 0.2, margin: "18px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 52 }}><span>Toplam</span><span>438 ₺</span></div>
        </Kart>
        <div style={{ marginTop: 50, fontSize: 200, transform: `scale(${s(1.2)}) rotate(${(1 - s(1.2)) * 40}deg)` }}>🛒</div>
        <div style={{ marginTop: -40, fontFamily: POP, fontWeight: 900, fontSize: 70, color: "white", background: KIRMIZI, borderRadius: 24, padding: "10px 40px", transform: `rotate(-4deg) scale(${s(1.8)})` }}>TERK SEBEBİ #1</div>
        <div style={{ marginTop: 22, fontFamily: POP, fontWeight: 700, fontSize: 30, color: "#e0b4b4", opacity: s(2.3) }}>Kaynak: Baymard Institute</div>
      </Mutlak>
    </>);
  } },
  // 4 — ortalama sepet 400 → eşik 500
  { bas: n("n4"), son: n("n5"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,760,1.12],[5,540,760,1.12]], render: (t) => {
    const s = (d: number) => sp(t, n("n4") + d, 10);
    const dolu = interpolate(t, [n("n4") + 0.2, n("n4") + 1.0], [0, 0.8], { ...kl, easing: Easing.out(Easing.cubic) });
    return (<>
      <Duz ust="#2a1f4d" alt="#0f0b1f" /><Izgara />
      <Mutlak y={300}>
        <Yazi boy={60} g={s(0.05)}>ORTALAMA SEPET</Yazi>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 190, color: TURUNCU, lineHeight: 1.05, transform: `scale(${s(0.15)})` }}>400 ₺</div>
        <div style={{ marginTop: 40 }}><EsikCubuk dolu={dolu} /></div>
        <div style={{ width: 860, display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
          <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 64, color: "#1b1f2e", background: YESIL, borderRadius: 22, padding: "10px 30px", transform: `scale(${s(1.9)})`, transformOrigin: "100% 0" }}>EŞİK 500 ₺</div>
        </div>
        <div style={{ marginTop: 30, opacity: s(2.2) }}><Kamyon boy={220} /></div>
      </Mutlak>
    </>);
  } },
  // 5 — müşteri 100 ₺ daha ekler, kargo masrafı sepetten çıkar
  { bas: n("n5"), son: n("n6"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,760,1.12],[6,540,760,1.12]], render: (t) => {
    const s = (d: number) => sp(t, n("n5") + d, 10);
    const dolu = interpolate(t, [n("n5") + 0.5, n("n5") + 1.5], [0.8, 1.0], { ...kl, easing: Easing.out(Easing.cubic) });
    const tutar = 400 + (dolu - 0.8) / 0.2 * 100;
    return (<>
      <Duz ust="#0b3d2e" alt="#04170f" /><Bokeh t={t} renk={YESIL} seed={8} />
      <Mutlak y={290}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 110, color: "white", transform: `scale(${s(0.1)})` }}>+100 ₺ 🛍️</div>
        <div style={{ marginTop: 30 }}><EsikCubuk dolu={dolu} /></div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 150, color: dolu >= 1 ? YESIL : TURUNCU, marginTop: 26, lineHeight: 1 }}>{Para(tutar)}</div>
        <div style={{ marginTop: 40, fontFamily: POP, fontWeight: 900, fontSize: 62, color: "#1b1f2e", background: YESIL, borderRadius: 24, padding: "12px 36px", transform: `scale(${s(1.7)})` }}>🚚 KARGO BEDAVA</div>
        <Yazi boy={50} renk={KREM} g={s(2.6)} style={{ marginTop: 30 }}>masrafı büyük sepet karşılar</Yazi>
      </Mutlak>
    </>);
  } },
  // 6 — kural: eşik ortalamanın biraz üstü + kalan tutarı göster
  { bas: n("n6"), son: n("n7"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,740,1.12],[6,540,740,1.12]], render: (t) => (<>
    <Duz ust="#1b2442" alt="#0f1424" /><Izgara />
    <Mutlak y={300}>
      <Yazi boy={80} renk={SARI} g={sp(t, n("n6") + 0.05, 8)}>KURAL</Yazi>
      {[["🎯", "Eşik = ortalama sepetin biraz üstü", 0.8], ["📢", "Sepette kalan tutarı göster", 2.6]].map(([ik, y, d], i) => (
        <div key={i} style={{ marginTop: 34, width: 880, display: "flex", alignItems: "center", gap: 24, background: i ? "#0f5c3a" : "#3a2f55", borderRadius: 28, padding: "28px 34px", transform: `translateX(${(1 - sp(t, n("n6") + (d as number), 10)) * 1100}px)` }}>
          <div style={{ fontSize: 76 }}>{ik}</div>
          <div style={{ flex: 1, fontFamily: POP, fontWeight: 800, fontSize: 46, color: "white", lineHeight: 1.15 }}>{y}</div>
        </div>))}
      <div style={{ marginTop: 40, background: KREM, borderRadius: 22, padding: "18px 30px", fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", transform: `scale(${sp(t, n("n6") + 3.4, 9)})` }}>🚚 Ücretsiz kargoya <span style={{ color: "#0f9d58" }}>65 ₺</span> kaldı!</div>
    </Mutlak>
  </>) },
  // 7 — soru
  { bas: n("n7"), son: n("n8"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,860,1.12],[2.4,540,860,1.12]], render: (t) => (<>
    <Duz ust="#2a1f4d" alt="#120d24" /><Bokeh t={t} renk={MOR} n={16} seed={9} />
    <Mutlak y={280}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, background: "white", borderRadius: 40, padding: "26px 40px", transform: `scale(${sp(t, n("n7") + 0.2, 9)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
        <div style={{ fontSize: 70 }}>💬</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", lineHeight: 1.1 }}>Ücretsiz kargo<br />eşiğin kaç lira?</div>
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 36 }}>
        {["Yok", "500 ₺", "1.000 ₺"].map((m, i) => <div key={i} style={{ fontFamily: POP, fontWeight: 900, fontSize: 46, color: "white", background: "#3a2f55", borderRadius: 24, padding: "14px 26px", transform: `scale(${sp(t, n("n7") + 1.0 + i * 0.15, 9)})` }}>{m}</div>)}
      </div>
    </Mutlak>
    <Kisi t={t} mod="yakin" x={540} y={760} olcek={0.8} ifade={{ kas: 0.5, gozGul: 0.3, bakY: -0.4 }} />
  </>) },
  // 8 — çağrı: telefon ekranında profil + takip et, Berkay el sallar
  { bas: n("n8"), son: plan.bitis, gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.8,600,900,1.08],[1.9,600,900,1.08],[2.4,480,960,1.06],[3.2,480,960,1.06]], render: (t) => {
    const tik = (plan as any).takipTik as number, basma = interpolate(t, [tik - 0.08, tik, tik + 0.12], [1, 0.9, 1], kl), takip = t >= tik;
    const g = sp(t, n("n8"), 11);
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
      <div style={{ position: "absolute", left: 40, top: 255, width: 1000, display: "flex", justifyContent: "center", transform: `scale(${sp(t, n("n8") + 0.3)})` }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", background: "white", borderRadius: 999, padding: "14px 40px", boxShadow: "0 16px 40px rgba(0,0,0,0.25)" }}>@eticaretteperdearkasi</div>
      </div>
      <Kisi t={t} mod="tam" x={230} y={820} olcek={0.5} poz="selam" ifade={{ gozGul: 0.5, kas: 0.4 }} bas0={n("n8")} />
    </>);
  } },
];

// ---------- altyazı (çekime göre konum; yüzü kapatmaz) ----------
const VURGU = ["ücretsiz", "kazanabilirsin", "eşik", "seksen", "ekliyor", "sürpriz", "terkinin", "numaralı", "dört", "beş", "yüz", "karşılar", "üstüne", "kalan", "kaç", "yaz", "takip"];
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
