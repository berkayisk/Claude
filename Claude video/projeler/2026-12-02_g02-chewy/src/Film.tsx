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
const Kopek: React.FC<{ boy: number }> = ({ boy }) => (
  <svg width={boy} height={boy} viewBox="0 0 200 200">
    <path d="M40,40 C20,40 10,90 30,120 C40,100 50,80 60,70 Z" fill="#7a4a24" />
    <path d="M160,40 C180,40 190,90 170,120 C160,100 150,80 140,70 Z" fill="#7a4a24" />
    <ellipse cx={100} cy={100} rx={62} ry={66} fill="#d79a5a" />
    <ellipse cx={100} cy={130} rx={36} ry={28} fill="#f3d2a6" />
    <circle cx={76} cy={92} r={9} fill="#1b1f2e" /><circle cx={124} cy={92} r={9} fill="#1b1f2e" />
    <circle cx={79} cy={89} r={3} fill="white" /><circle cx={127} cy={89} r={3} fill="white" />
    <ellipse cx={100} cy={118} rx={14} ry={10} fill="#1b1f2e" />
    <path d="M100,128 L100,138 M88,140 Q100,150 112,140" stroke="#1b1f2e" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M94,146 Q100,165 106,146 Z" fill="#ff6f8a" />
  </svg>
);
const Cicek: React.FC<{ t: number; g: number }> = ({ t, g }) => (
  <svg width={360} height={420} viewBox="0 0 180 210" style={{ transform: `scale(${g}) rotate(${Math.sin(t * 2) * 2}deg)`, transformOrigin: "50% 100%" }}>
    {[[90, 70], [55, 60], [125, 60], [70, 30], [110, 30]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x},${y} L90,170`} stroke="#2e8a4a" strokeWidth={5} />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * 13} cy={y + Math.sin((a * Math.PI) / 180) * 13} r={11} fill={[PEMBE, "#ffffff", SARI, PEMBE, "#ffffff"][i]} />)}
        <circle cx={x} cy={y} r={8} fill={TURUNCU} />
      </g>
    ))}
    <path d="M55,150 L125,150 L110,205 L70,205 Z" fill="#c9b38a" />
  </svg>
);

const CEKIMLER: Cekim[] = [
  // 1 — kanca: "Amazon sizi ezer" → 12,5 milyar $
  { bas: 0, son: n("n2") - 0.05, gecis: "kes", alt: 1500, kam: [[0,540,700,1.15],[2.2,540,700,1.15],[2.8,540,880,1],[5,540,880,1]], render: (t) => {
    const ez = interpolate(t, [0.3, 0.9], [0, 1], { ...kl, easing: Easing.in(Easing.cubic) });
    const ikinci = interpolate(t, [n("n1") + 2.3, n("n1") + 2.7], [0, 1], kl);
    return (<>
      <Duz ust="#1b2442" alt="#0b0e18" /><Bokeh t={t} renk={TURUNCU} seed={3} />
      <Mutlak y={280} style={{ opacity: 1 - ikinci }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 64, color: "white", background: "#2a3350", borderRadius: 30, padding: "18px 40px", transform: `scale(${sp(t, 0.05, 9)})` }}>"AMAZON SİZİ EZER"</div>
        <div style={{ position: "relative", width: 700, height: 520, marginTop: 50 }}>
          <div style={{ position: "absolute", left: 100, width: 500, top: -300 + ez * 300, height: 300, background: "#3a4560", borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: POP, fontWeight: 900, fontSize: 90, color: "#cfd6e6" }}>DEV</div>
          <div style={{ position: "absolute", left: 250, width: 200, bottom: 0, height: 200 - ez * 40, background: TURUNCU, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: POP, fontWeight: 900, fontSize: 40, color: "#1b1f2e" }}>KÜÇÜK</div>
        </div>
      </Mutlak>
      <Mutlak y={360} style={{ opacity: ikinci }}>
        <Yazi boy={60} g={ikinci}>BUGÜN YILLIK SATIŞ</Yazi>
        <Yazi boy={210} renk={YESIL} g={sp(t, n("n1") + 2.5, 8)} style={{ marginTop: 20 }}>12,5+</Yazi>
        <Yazi boy={90} renk={YESIL} g={sp(t, n("n1") + 2.7, 8)}>MİLYAR $</Yazi>
      </Mutlak>
    </>);
  } },
  // 2 — Chewy: fiyatta değil, ilgide
  { bas: n("n2") - 0.05, son: n("n3"), gecis: "flas", alt: 1500, kam: [[0,540,700,1.2],[2.5,540,700,1.2],[3.2,540,900,1]], render: (t) => {
    const c = interpolate(t, [n("n2") + 2.0, n("n2") + 2.4], [0, 1], kl);
    return (<>
      <Duz ust="#ff8a1f" alt="#ff5a1f" /><Izgara renk="rgba(255,255,255,0.1)" />
      <Mutlak y={270}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 96, color: "#1b1f2e", transform: `scale(${sp(t, n("n2"), 9)})` }}>CHEWY</div>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", opacity: 0.75 }}>online evcil hayvan mağazası</div>
        <div style={{ position: "relative", marginTop: 40, width: 820, background: "rgba(27,31,46,0.25)", borderRadius: 30, padding: "30px 0", textAlign: "center", fontFamily: POP, fontWeight: 900, fontSize: 66, color: "white", opacity: 1 - c * 0.4 }}>FİYATLA YARIŞ
          <div style={{ position: "absolute", left: 40, right: 40, top: "50%", height: 14, borderRadius: 7, background: "#1b1f2e", transform: `scaleX(${c}) rotate(-3deg)`, transformOrigin: "0 50%" }} /></div>
        <div style={{ marginTop: 30, width: 820, background: "#1b1f2e", borderRadius: 30, padding: "30px 0", textAlign: "center", fontFamily: POP, fontWeight: 900, fontSize: 66, color: YESIL, transform: `scale(${sp(t, n("n2") + 2.6, 8)})` }}>İLGİYLE YARIŞ ✓</div>
      </Mutlak>
    </>);
  } },
  // 3 — 7/24 hat + çiçek ve not
  { bas: n("n3"), son: n("n4"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,720,1.15],[3.5,540,720,1.15]], render: (t) => {
    const ikinci = interpolate(t, [n("n3") + 2.7, n("n3") + 3.0], [0, 1], kl);
    return (<>
      <Duz ust="#123c55" alt="#0a1a28" /><Bokeh t={t} renk={MAVI} seed={6} />
      <Mutlak y={300} style={{ opacity: 1 - ikinci }}>
        <div style={{ fontSize: 170, transform: `rotate(${Math.sin(t * 18) * 8 * Math.exp(-(t - n("n3")) * 2)}deg)` }}>📞</div>
        <Yazi boy={240} renk={MAVI} g={sp(t, n("n3") + 0.3, 8)}>7/24</Yazi>
        <Yazi boy={60} g={sp(t, n("n3") + 0.9)}>AÇIK MÜŞTERİ HATTI</Yazi>
      </Mutlak>
      <Mutlak y={290} style={{ opacity: ikinci }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
          <Cicek t={t} g={sp(t, n("n3") + 2.9, 9)} />
          <div style={{ width: 380, background: KREM, borderRadius: 18, padding: "34px 30px", transform: `rotate(6deg) scale(${sp(t, n("n3") + 3.4, 9)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.4)", fontFamily: "'Comic Sans MS', cursive", fontSize: 40, color: "#1b1f2e", lineHeight: 1.3 }}>Dostunu<br />kaybettiğin için<br />çok üzgünüz.<br /><span style={{ color: PEMBE }}>♥</span></div>
        </div>
        <Yazi boy={58} g={sp(t, n("n3") + 3.6)} style={{ marginTop: 40 }}>HAYVANI ÖLEN MÜŞTERİYE<br /><span style={{ color: PEMBE }}>ÇİÇEK + NOT</span></Yazi>
      </Mutlak>
    </>);
  } },
  // 4 — elle boyanmış portre
  { bas: n("n4"), son: n("n5"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[0.5,540,700,1.2],[3,540,700,1.2]], render: (t) => (<>
    <Duz ust="#3c2752" alt="#16081f" /><Bokeh t={t} renk={SARI} seed={8} />
    <Mutlak y={300}>
      <div style={{ padding: 30, background: "linear-gradient(135deg,#e8c25a,#a0761f,#f3d98a)", borderRadius: 10, transform: `rotate(-3deg) scale(${sp(t, n("n4") + 0.2, 9)})`, boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
        <div style={{ width: 460, height: 540, background: "radial-gradient(circle at 50% 40%, #7fb7d9, #2b5a7a)", display: "flex", alignItems: "center", justifyContent: "center" }}><Kopek boy={400} /></div>
      </div>
      <Yazi boy={66} g={sp(t, n("n4") + 1.0)} style={{ marginTop: 50 }}>ELLE BOYANMIŞ</Yazi>
      <Yazi boy={66} renk={SARI} g={sp(t, n("n4") + 1.3)}>PORTRE 🎨</Yazi>
    </Mutlak>
  </>) },
  // 5 — 2017: 3,35 milyar $'a satıldı
  { bas: n("n5"), son: n("n6"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,720,1.2],[3,540,720,1.2]], render: (t) => (<>
    <Duz ust="#0b3d2e" alt="#04170f" /><Izgara />
    <Mutlak y={300}>
      <Yazi boy={110} renk="#9fe8c0" g={sp(t, n("n5") + 0.1)}>2017</Yazi>
      <Yazi boy={190} renk={YESIL} g={sp(t, n("n5") + 0.9, 8)} style={{ marginTop: 10, textShadow: "0 0 60px rgba(46,212,122,0.5)" }}>3,35</Yazi>
      <Yazi boy={90} renk={YESIL} g={sp(t, n("n5") + 1.1, 8)}>MİLYAR $</Yazi>
      <div style={{ marginTop: 40, fontFamily: POP, fontWeight: 900, fontSize: 90, color: KIRMIZI, border: `10px solid ${KIRMIZI}`, borderRadius: 20, padding: "6px 40px", transform: `rotate(-8deg) scale(${interpolate(sp(t, n("n5") + 2.0, 10), [0, 1], [2.5, 1])})`, opacity: sp(t, n("n5") + 2.0, 10) }}>SATILDI</div>
    </Mutlak>
  </>) },
  // 6 — satışların %83'ü otomatik tekrar sipariş
  { bas: n("n6"), son: n("n7"), gecis: "zoom", alt: 1500, kam: [[0,540,960,1],[0.5,540,700,1.2],[3.5,540,700,1.2]], render: (t) => {
    const g = interpolate(t, [n("n6") + 0.5, n("n6") + 2.2], [0, 0.83], { ...kl, easing: Easing.out(Easing.cubic) });
    const R = 190, C = 2 * Math.PI * R;
    return (<>
      <Duz ust="#1b2442" alt="#0f1424" /><Bokeh t={t} renk={YESIL} seed={2} />
      <Mutlak y={290}>
        <div style={{ position: "relative", width: 480, height: 480 }}>
          <svg width={480} height={480} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={240} cy={240} r={R} stroke="#2a3350" strokeWidth={56} fill="none" />
            <circle cx={240} cy={240} r={R} stroke={YESIL} strokeWidth={56} fill="none" strokeDasharray={`${C * g} ${C}`} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: POP, fontWeight: 900, fontSize: 130, color: "white" }}>%{Math.round(g * 100)}</div>
        </div>
        <Yazi boy={58} g={sp(t, n("n6") + 1.6)} style={{ marginTop: 40 }}>SATIŞLARIN</Yazi>
        <Yazi boy={62} renk={YESIL} g={sp(t, n("n6") + 2.0)}>🔁 OTOMATİK TEKRAR<br />SİPARİŞTEN</Yazi>
      </Mutlak>
    </>);
  } },
  // 7 — soru: müşterini en son ne zaman şaşırttın?
  { bas: n("n7"), son: n("n8"), gecis: "kay", alt: 1500, kam: [[0,540,960,1],[0.5,540,860,1.12],[2.4,540,860,1.12]], render: (t) => (<>
    <Duz ust="#2a1f4d" alt="#120d24" /><Bokeh t={t} renk={MOR} n={16} seed={9} />
    <Mutlak y={280}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, background: "white", borderRadius: 40, padding: "26px 40px", transform: `scale(${sp(t, n("n7") + 0.2, 9)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.4)", maxWidth: 860 }}>
        <div style={{ fontSize: 70 }}>💬</div>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 56, color: "#1b1f2e", lineHeight: 1.1 }}>Müşterini en son<br />ne zaman şaşırttın?</div>
      </div>
    </Mutlak>
    <Kisi t={t} mod="yakin" x={540} y={700} olcek={0.85} ifade={{ kas: 0.5, gozGul: 0.3, bakY: -0.4 }} />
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
const VURGU = ["amazon", "ezer", "buçuk", "milyar", "chewy", "fiyatta", "ilgide", "yedi", "yirmi", "çiçek", "portresi", "üç", "otuz", "satıldılar", "yüzde", "seksen", "otomatik", "şaşırttın", "yaz", "takip"];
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
