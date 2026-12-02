import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SATIRLAR, FPS } from "./zaman";
import { RENK, Telefon, KagitUcak, ArkaPlan } from "./cizim";
import { Antikor, KaynakKarti } from "./cizim2";
import { Kopek, Kedi, Bebek, Mikrop, Kapi, Ahir, Inek } from "./cizim4";

// Baloo 2: Türkçe karakterlerin tamamı var (Fredoka'da Ğ ğ İ Ş ş YOK)
const FONT = "'Baloo 2', sans-serif";
const fr = (s: number) => Math.round(s * FPS);
const GECIS = 10; // sahne geçişi (kare) — yeni sahne öncekinin üstüne bu sürede girer
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const useYay = (gecikme = 0, damp = 12, stiff = 140) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - gecikme, fps, config: { damping: damp, stiffness: stiff, mass: 0.7 } });
};

// ---------- geçişler ----------
type GecisTip = "yok" | "kaydirSol" | "kaydirYukari" | "daire" | "zoom" | "sil" | "donus";
const Gecis: React.FC<{ tip: GecisTip; children: React.ReactNode }> = ({ tip, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, GECIS], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  let style: React.CSSProperties = {};
  if (tip === "kaydirSol") style = { transform: `translateX(${(1 - p) * 1080}px)` };
  if (tip === "kaydirYukari") style = { transform: `translateY(${(1 - p) * 1920}px)` };
  if (tip === "daire") style = { clipPath: `circle(${p * 125}% at 50% 45%)` };
  if (tip === "zoom") style = { transform: `scale(${1.8 - 0.8 * p})`, opacity: p };
  if (tip === "sil") style = { clipPath: `polygon(0 0, ${p * 220}% 0, ${p * 220 - 100}% 100%, 0 100%)` };
  if (tip === "donus") style = { transform: `rotate(${(1 - p) * -25}deg) scale(${0.4 + 0.6 * p})`, opacity: Math.min(1, p * 2) };
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

/** Sahne kabı: arka plan + sürekli hafif kamera hareketi */
const Sahne: React.FC<{ dur: number; zemin: string; vurgu?: string; koyu?: boolean; children: React.ReactNode; zoom?: number; pan?: number }> = ({ dur, zemin, vurgu, koyu, children, zoom = 0.06, pan = 0 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1 + zoom], clamp);
  const y = interpolate(f, [0, dur], [0, pan], clamp);
  return (
    <AbsoluteFill>
      <ArkaPlan renk={zemin} vurgu={vurgu} t={f / 25} koyu={koyu} />
      <Parcaciklar koyu={koyu} />
      <AbsoluteFill style={{ transform: `translateY(${y}px) scale(${s})` }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{children}</svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Yüzen küçük parçacıklar (hareket hissi) */
const Parcaciklar: React.FC<{ koyu?: boolean }> = ({ koyu }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {Array.from({ length: 14 }).map((_, i) => {
        const x = (i * 211) % 1080;
        const y = (1920 + ((i * 397) % 1920) - f * (1.2 + (i % 4) * 0.5)) % 1920;
        return <circle key={i} cx={x + Math.sin(f / 20 + i) * 18} cy={y} r={4 + (i % 3) * 3} fill={koyu ? "#8E7CC3" : "#FFFFFF"} opacity={0.5} />;
      })}
    </svg>
  );
};

/** Üst başlık: harf harf zıplayarak gelir */
const Baslik: React.FC<{ metin: string; y?: number; gecikme?: number; boyut?: number }> = ({ metin, y = 240, gecikme = GECIS, boyut = 70 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kutu = spring({ frame: f - gecikme, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: RENK.mor, color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: boyut, padding: "12px 44px 4px", borderRadius: 999, border: "6px solid #fff", boxShadow: "0 10px 0 rgba(43,33,64,0.25)", transform: `scale(${0.5 + 0.5 * kutu})`, opacity: Math.min(1, kutu * 2), whiteSpace: "pre" }}>
        {metin.split("").map((h, i) => {
          const s = spring({ frame: f - gecikme - i * 1.2, fps, config: { damping: 9, stiffness: 180 } });
          return <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - s) * -40}px)`, opacity: s }}>{h}</span>;
        })}
      </div>
    </div>
  );
};

/** Sayaç: 0 → hedef */
const useSayac = (hedef: number, bas: number, son: number) => {
  const f = useCurrentFrame();
  return Math.round(interpolate(f, [bas, son], [0, hedef], { ...clamp, easing: Easing.out(Easing.cubic) }));
};

/** Altyazı (beyaz hap, mor yazı), satır 3–6 kelimelik parçalara bölünür */
const Altyazi: React.FC<{ metin: string; dur: number }> = ({ metin, dur }) => {
  const f = useCurrentFrame();
  const parcalar = parcala(metin);
  const toplam = parcalar.reduce((a, p) => a + p.length, 0);
  let acc = 0, aktif = parcalar[0], aktifBas = 0;
  for (const p of parcalar) {
    const bas = (acc / toplam) * dur;
    if (f >= bas) { aktif = p; aktifBas = bas; }
    acc += p.length;
  }
  const pop = spring({ frame: f - aktifBas, fps: 30, config: { damping: 14, stiffness: 220 } });
  return (
    <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#fff", border: `5px solid ${RENK.morAcik}`, color: RENK.mor, fontFamily: FONT, fontWeight: 700, fontSize: 58, padding: "10px 38px 4px", borderRadius: 999, boxShadow: "0 8px 22px rgba(43,33,64,0.18)", textAlign: "center", maxWidth: 960, lineHeight: 1.15, transform: `scale(${0.9 + 0.1 * pop})` }}>
        {aktif}
      </div>
    </div>
  );
};
function parcala(m: string): string[] {
  const out: string[] = [];
  let cur: string[] = [];
  for (const w of m.split(" ")) {
    cur.push(w);
    const n = cur.join(" ");
    if (cur.length >= 5 || (cur.length >= 2 && /[,?.:]$/.test(w)) || n.length > 22) { out.push(n); cur = []; }
  }
  if (cur.length) out.push(cur.join(" "));
  if (out.length > 1 && out[out.length - 1].split(" ").length === 1 && (out[out.length - 2] + out[out.length - 1]).length <= 24) { const s = out.pop()!; out[out.length - 1] += " " + s; }
  return out;
}

// ---------- sahneler ----------
type SP = { dur: number; ikinciBas?: number };

const S01: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const a = useYay(0, 11), b = useYay(6, 11);
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.08}>
      {/* halı */}
      <ellipse cx={540} cy={1150} rx={460} ry={90} fill="#F2C9A6" stroke={RENK.cizgi} strokeWidth={6} opacity={0.8} />
      <g transform={`translate(${370 - (1 - a) * 600} 1150) scale(1.15)`}><Bebek gulus={0.6 + 0.4 * Math.sin(f / 6)} /></g>
      <g transform={`translate(${720 + (1 - b) * 600} 1170) scale(0.95)`}><Kopek kuyruk={Math.sin(f / 2.5)} dil={0.7 + 0.3 * Math.sin(f / 4)} /></g>
      {/* kalpler */}
      {[0, 1, 2].map((i) => { const t = (f + i * 14) % 42; return <path key={i} transform={`translate(${520 + i * 40} ${760 - t * 6}) scale(${1 - t / 50})`} d="M0 10 C -30 -20 -10 -40 0 -20 C 10 -40 30 -20 0 10 Z" fill="#F27A8A" stroke={RENK.cizgi} strokeWidth={4} opacity={1 - t / 42} />; })}
    </Sahne>
  );
};

const S02: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 10);
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.06}>
      <g transform={`translate(540 ${1180 + (1 - g) * 600}) scale(1.35)`}><Kedi kuyruk={Math.sin(f / 5)} goz={f % 50 > 45 ? 0.2 : 1} /></g>
      {[0, 1, 2].map((i) => { const y = useYay(GECIS + 6 + i * 4, 8); return <text key={i} x={280 + i * 260} y={560 - (i % 2) * 60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={170} fill={RENK.mor} stroke="#fff" strokeWidth={8} paintOrder="stroke" opacity={y} transform={`rotate(${(i - 1) * 14} ${280 + i * 260} 520)`}>?</text>; })}
    </Sahne>
  );
};

/** s03 + s04: 21 çalışma birleşir → risk çubukları (temas yok 100, köpek 72) */
const S03: React.FC<SP> = ({ dur, ikinciBas = -1 }) => {
  const f = useCurrentFrame();
  const ik = ikinciBas > 0 ? ikinciBas : dur * 0.4;
  const birles = interpolate(f, [GECIS + 6, ik], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const bar = interpolate(f, [ik + 4, ik + 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sayi = Math.round(28 * interpolate(f, [ik + 26, ik + 50], [0, 1], clamp));
  const kart = useYay(GECIS + 8, 13);
  const ikinci = f > ik - 4;
  const rozet = useYay(ik + 26, 8);
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.04}>
      {!ikinci && Array.from({ length: 21 }).map((_, i) => {
        const x0 = 170 + (i % 7) * 123, y0 = 620 + Math.floor(i / 7) * 160;
        const x = x0 + (540 - x0) * birles, y = y0 + (780 - y0) * birles;
        const g = Math.min(1, Math.max(0, (f - GECIS - i * 0.8) / 6));
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${g * (1 - 0.4 * birles)})`}>
            <rect x={-42} y={-55} width={84} height={110} rx={10} fill="#fff" stroke={RENK.cizgi} strokeWidth={5} />
            <path d="M-24 -28 h48 M-24 -8 h48 M-24 12 h32" stroke="#C7BDD9" strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      })}
      {!ikinci && birles > 0.85 && (() => { const b = interpolate(birles, [0.85, 1], [0, 1], clamp); return (
        <g transform={`translate(540 820) scale(${0.6 + 1.25 * b})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#fff" stroke={RENK.cizgi} strokeWidth={6} />
          <rect x={-90} y={-115} width={180} height={56} rx={18} fill={RENK.mor} />
          <path d="M-55 -20 h110 M-55 15 h110 M-55 50 h70" stroke="#C7BDD9" strokeWidth={10} strokeLinecap="round" />
          <circle cx={62} cy={78} r={30} fill="#F2994A" stroke={RENK.cizgi} strokeWidth={5} /><text x={62} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">21</text>
        </g>); })()}
      {!ikinci && <text x={540} y={1180} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill={RENK.mor} stroke="#fff" strokeWidth={10} paintOrder="stroke">{birles > 0.85 ? "TEK ANALİZ" : "21 ÇALIŞMA"}</text>}
      {ikinci && (
        <g>
          {/* göreli risk çubukları */}
          <line x1={150} y1={1080} x2={930} y2={1080} stroke={RENK.cizgi} strokeWidth={6} />
          <rect x={220} y={1080 - 520 * bar} width={260} height={520 * bar} rx={20} fill="#C7BDD9" stroke={RENK.cizgi} strokeWidth={6} />
          <rect x={600} y={1080 - 520 * 0.72 * bar} width={260} height={520 * 0.72 * bar} rx={20} fill="#C98B4E" stroke={RENK.cizgi} strokeWidth={6} />
          <text x={350} y={1060 - 520 * bar} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={RENK.cizgi} opacity={bar}>100</text>
          <text x={730} y={1060 - 520 * 0.72 * bar} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={RENK.cizgi} opacity={bar}>72</text>
          <text x={350} y={1135} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.cizgi}>KÖPEK YOK</text>
          <text x={730} y={1135} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.cizgi}>KÖPEKLE TEMAS</text>
          <g transform={`translate(730 470) scale(${rozet})`}>
            <rect x={-170} y={-70} width={340} height={124} rx={62} fill="#2FA36B" stroke={RENK.cizgi} strokeWidth={6} />
            <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={78} fill="#fff">−%{sayi}</text>
          </g>
        </g>
      )}
      <g transform={`translate(${540 + (1 - kart) * 1100} 455)`} opacity={ikinci ? 0 : 1}><KaynakKarti ust="Pelucchi ve ark., 2013" alt="meta-analiz · 21 doğum kohortu" /></g>
    </Sahne>
  );
};

const S05: React.FC<SP> = ({ dur }) => {
  const bar = interpolate(useCurrentFrame(), [GECIS + 2, GECIS + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const f = useCurrentFrame();
  return (
    <Sahne dur={dur} zemin={RENK.mavi} vurgu="#FFFFFF" zoom={0.04}>
      <line x1={150} y1={1080} x2={930} y2={1080} stroke={RENK.cizgi} strokeWidth={6} />
      <rect x={220} y={1080 - 520 * bar} width={260} height={520 * bar} rx={20} fill="#C7BDD9" stroke={RENK.cizgi} strokeWidth={6} />
      <rect x={600} y={1080 - 520 * 0.94 * bar} width={260} height={520 * 0.94 * bar} rx={20} fill="#9AA3B5" stroke={RENK.cizgi} strokeWidth={6} />
      <text x={350} y={1060 - 520 * bar} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={RENK.cizgi} opacity={bar}>100</text>
      <text x={730} y={1060 - 520 * 0.94 * bar} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={RENK.cizgi} opacity={bar}>94</text>
      <text x={350} y={1135} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.cizgi}>KEDİ YOK</text>
      <text x={730} y={1135} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.cizgi}>KEDİYLE TEMAS</text>
      <g transform={`translate(730 470) scale(${useYay(GECIS + 22, 8)})`}>
        <rect x={-230} y={-64} width={460} height={114} rx={57} fill="#9AA3B5" stroke={RENK.cizgi} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#fff">ANLAMLI FARK YOK</text>
      </g>
      <g transform={`translate(250 520) scale(0.42)`}><Kedi kuyruk={Math.sin(f / 5)} /></g>
    </Sahne>
  );
};

const S06: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1.35], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0}>
      <g transform={`translate(470 1180) scale(${s * 1.2})`}><Kopek kuyruk={Math.sin(f / 2)} dil={1} /></g>
    </Sahne>
  );
};

/** s07 + s08: kapı açılır, köpek dışarıdan mikroplarla girer */
const S07: React.FC<SP> = ({ dur, ikinciBas = -1 }) => {
  const f = useCurrentFrame();
  const ik = ikinciBas > 0 ? ikinciBas : dur * 0.4;
  const acik = interpolate(f, [GECIS, GECIS + 16], [0, 1], clamp);
  const giris = interpolate(f, [ik - 10, ik + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Sahne dur={dur} zemin={RENK.mint} vurgu="#FFFFFF" zoom={0.04}>
      <rect x={0} y={1110} width={1080} height={300} fill="#E9D6BE" />
      <g transform="translate(300 1110)"><Kapi acik={acik} /></g>
      {/* dışarıda yeşillik */}
      <g transform="translate(300 1110)" opacity={acik}><rect x={-150} y={-500} width={300} height={500} fill="#BFE6B5" opacity={0.6} /></g>
      {/* mikrop izi */}
      {Array.from({ length: 16 }).map((_, i) => {
        const p = Math.min(1, Math.max(0, giris * 1.3 - i * 0.04));
        const x = 300 + p * (380 + (i % 4) * 60) + Math.sin(f / 8 + i) * 12;
        const y = 760 + ((i * 53) % 320) - 100 + Math.cos(f / 9 + i) * 10;
        return p > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}><Mikrop tur={i} t={f / 30} /></g> : null;
      })}
      <g transform={`translate(${300 + giris * 420} 1150) scale(0.8)`} opacity={giris > 0 ? 1 : 0}><Kopek kuyruk={Math.sin(f / 2.5)} dil={0.8} /></g>
      <g transform={`translate(540 520) scale(${useYay(GECIS + 4, 10)})`}>
        <rect x={-330} y={-60} width={660} height={110} rx={55} fill="#fff" stroke={RENK.cizgi} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill={RENK.mor}>MİKROP ÇEŞİTLİLİĞİ</text>
      </g>
    </Sahne>
  );
};

const S09: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [GECIS, dur * 0.7], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.05}>
      <g transform="translate(540 1150) scale(1.2)"><Bebek gulus={1} /></g>
      {/* kalkan */}
      <circle cx={540} cy={870} r={330 * k} fill="none" stroke="#5DADE2" strokeWidth={12} strokeDasharray="30 18" opacity={k} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + f / 40;
        return <g key={i} transform={`translate(${540 + Math.cos(a) * 390} ${870 + Math.sin(a) * 390}) rotate(${(a * 180) / Math.PI + 90}) scale(${0.9 * k})`}><Antikor /></g>;
      })}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.4 - f / 60;
        const r = 520 - 120 * k;
        return <g key={"m" + i} transform={`translate(${540 + Math.cos(a) * r} ${870 + Math.sin(a) * r})`}><Mikrop tur={i} t={f / 30} r={18} /></g>;
      })}
      <g transform={`translate(540 430) scale(${useYay(GECIS + 6, 10)})`}>
        <rect x={-330} y={-60} width={660} height={110} rx={55} fill="#5DADE2" stroke={RENK.cizgi} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#fff">BAĞIŞIKLIK EĞİTİMİ</text>
      </g>
    </Sahne>
  );
};

const S10: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const kart = useYay(GECIS + 12, 13);
  return (
    <Sahne dur={dur} zemin="#DFF2D8" vurgu="#FFFFFF" zoom={0.05}>
      <rect x={0} y={1060} width={1080} height={400} fill="#A9D98F" />
      <g transform="translate(330 1080) scale(0.95)"><Ahir /></g>
      <g transform={`translate(${760 + Math.sin(f / 20) * 10} 1110) scale(0.85)`}><Inek /></g>
      <g transform="translate(600 1200) scale(0.6)"><Bebek gulus={1} /></g>
      <g transform={`translate(${540 - (1 - kart) * 1100} 470)`}><KaynakKarti ust="Çiftlik kohortu, 2020" alt="J Allergy Clin Immunol · ABD" /></g>
    </Sahne>
  );
};

const S11: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const d1 = interpolate(f, [GECIS + 2, GECIS + 9], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const ik = Math.round(dur * 0.45);
  const d2 = interpolate(f, [ik, ik + 7], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const titre = (f > GECIS + 9 && f < GECIS + 15) || (f > ik + 7 && f < ik + 13) ? Math.sin(f * 4) * 8 : 0;
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.03}>
      <g transform={`translate(${titre} 0)`}>
        <g transform="translate(540 1180) scale(0.9)" opacity={0.85}><Kopek kuyruk={Math.sin(f / 3)} dil={0.6} /></g>
        <g transform={`translate(540 520) rotate(-6) scale(${d1})`} opacity={f > GECIS + 2 ? 1 : 0}>
          <rect x={-340} y={-80} width={680} height={150} rx={20} fill="rgba(255,255,255,0.92)" stroke="#D9443F" strokeWidth={12} />
          <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={80} fill="#D9443F">İLİŞKİ ≠ KANIT</text>
        </g>
        <g transform={`translate(540 760) rotate(4) scale(${d2})`} opacity={f > ik ? 1 : 0}>
          <rect x={-300} y={-70} width={600} height={130} rx={20} fill="rgba(255,255,255,0.92)" stroke={RENK.mor} strokeWidth={10} />
          <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill={RENK.mor}>TEDAVİ DEĞİL</text>
        </g>
      </g>
    </Sahne>
  );
};

const S12: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 12);
  const secim = Math.floor(f / 18) % 2;
  const donus = interpolate(f, [dur - 14, dur], [0, 1], clamp);
  const kutu = (x: number, i: number, etiket: string, ic: React.ReactNode, renk: string) => (
    <g transform={`translate(${x} -40) scale(${secim === i ? 1.1 : 1})`}>
      <rect x={-160} y={-150} width={320} height={300} rx={36} fill={secim === i ? renk : "#F2EEF8"} stroke={RENK.cizgi} strokeWidth={6} />
      <defs><clipPath id={`yk${i}`}><rect x={-150} y={-140} width={300} height={200} rx={28} /></clipPath></defs>
      <g clipPath={`url(#yk${i})`}>{ic}</g>
      <text y={115} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={secim === i ? "#fff" : RENK.cizgi}>{etiket}</text>
    </g>
  );
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.03}>
      <g opacity={1 - donus}>
        <g transform={`translate(540 ${820 + (1 - g) * 700}) scale(${0.9 + 0.1 * g})`}>
          <path d="M-390 -230 Q -390 -290 -330 -290 L 330 -290 Q 390 -290 390 -230 L 390 150 Q 390 210 330 210 L -120 210 L -220 300 L -200 210 L -330 210 Q -390 210 -390 150 Z" fill="#fff" stroke={RENK.cizgi} strokeWidth={8} strokeLinejoin="round" />
          {kutu(-185, 0, "KÖPEK", <g transform="translate(-60 60) scale(0.42)"><Kopek kuyruk={Math.sin(f / 3)} /></g>, "#C98B4E")}
          {kutu(185, 1, "KEDİ", <g transform="translate(0 70) scale(0.5)"><Kedi kuyruk={Math.sin(f / 5)} /></g>, "#9AA3B5")}
        </g>
        <rect x={250} y={1120} width={580} height={90} rx={45} fill="#fff" stroke={RENK.cizgi} strokeWidth={6} />
        <text x={290} y={1180} fontFamily={FONT} fontWeight={700} fontSize={44} fill="#8C84A3">Yorum ekle…</text>
        {f % 30 < 15 && <rect x={560} y={1142} width={6} height={50} fill={RENK.mor} />}
      </g>
      <g opacity={donus}>
        <rect width={1080} height={1920} fill={RENK.krem} />
        <g transform="translate(370 1150) scale(1.15)"><Bebek /></g>
        <g transform="translate(720 1170) scale(0.95)"><Kopek kuyruk={Math.sin(f / 2.5)} /></g>
      </g>
    </Sahne>
  );
};

const SAHNE: Record<string, { C?: React.FC<any>; gecis: GecisTip; baslik?: string; sfx?: [string, number][] }> = {
  s01: { C: S01, gecis: "yok", sfx: [["pop", 0.05]] },
  s02: { C: S02, gecis: "kaydirSol", sfx: [["whoosh_giris", 0], ["pop", 0.4]] },
  s03: { C: S03, gecis: "daire", baslik: "META-ANALİZ", sfx: [["whoosh_giris", 0], ["blip1", 0.3], ["blip2", 0.6]] },
  s04: { gecis: "yok", sfx: [["secim", 0.3], ["basari", 0.6]] },
  s05: { C: S05, gecis: "sil", baslik: "PEKİ KEDİ?", sfx: [["whoosh_giris", 0], ["uyari", 0.6]] },
  s06: { C: S06, gecis: "donus", baslik: "KÖPEĞİN FARKI NE?", sfx: [["whoosh_cikis", 0]] },
  s07: { C: S07, gecis: "kaydirSol", baslik: "OLASI AÇIKLAMA", sfx: [["whoosh_giris", 0], ["tik", 0.3]] },
  s08: { gecis: "yok", sfx: [["blip3", 0.2], ["blip2", 0.5]] },
  s09: { C: S09, gecis: "daire", sfx: [["onay2", 0.3]] },
  s10: { C: S10, gecis: "kaydirYukari", baslik: "ÇİFTLİK ETKİSİ", sfx: [["whoosh_giris", 0], ["pop", 0.5]] },
  s11: { C: S11, gecis: "zoom", baslik: "AMA DİKKAT", sfx: [["damga", 0.12], ["damga", 0.48]] },
  s12: { C: S12, gecis: "zoom", baslik: "YORUMLARA YAZ", sfx: [["bildirim", 0.15], ["blip1", 0.5]] },
};

export const Video: React.FC = () => {
  const L = SATIRLAR as unknown as { k: string; metin: string; bas: number; sure: number }[];
  const { durationInFrames } = useVideoConfig();
  // sahne blokları: C'si olan satır yeni sahne başlatır; C'siz satır öncekine eklenir
  const bloklar: { i: number; son: number }[] = [];
  L.forEach((s, i) => { if (SAHNE[s.k].C) bloklar.push({ i, son: i }); else bloklar[bloklar.length - 1].son = i; });
  return (
    <AbsoluteFill style={{ background: RENK.krem }}>
      {bloklar.map((b, j) => {
        const s = L[b.i];
        const bas = j === 0 ? 0 : fr(s.bas) - GECIS;
        const sonraki = bloklar[j + 1];
        const son = sonraki ? fr(L[sonraki.i].bas) : durationInFrames; // sonraki sahne GECIS kadar önce üstüne biner
        const dur = son - bas;
        const sh = SAHNE[s.k];
        const C = sh.C!;
        const ikinciBas = b.son > b.i ? fr(L[b.i + 1].bas) - bas : -1;
        return (
          <Sequence key={s.k} from={bas} durationInFrames={dur}>
            <Gecis tip={j === 0 ? "yok" : sh.gecis}>
              <C dur={dur} ikinciBas={ikinciBas} />
              {sh.baslik && <Baslik metin={sh.baslik} />}
            </Gecis>
          </Sequence>
        );
      })}
      {/* altyazılar + efektler (satır bazında) */}
      {L.map((s, i) => {
        const bas = fr(s.bas);
        const son = i + 1 < L.length ? fr(L[i + 1].bas) : durationInFrames;
        return (
          <Sequence key={"a" + s.k} from={bas} durationInFrames={son - bas}>
            <Altyazi metin={s.metin} dur={fr(s.sure)} />
            <Audio src={staticFile(`ses/${s.k}.wav`)} />
            {(SAHNE[s.k].sfx || []).map(([ad, t], j) => (
              <Sequence key={j} from={Math.max(0, Math.round(t * (son - bas)) - (t === 0 ? GECIS : 0))}>
                <Audio src={staticFile(`sfx/${ad}.wav`)} volume={0.3} />
              </Sequence>
            ))}
          </Sequence>
        );
      })}
      <Audio src={staticFile("muzik.wav")} volume={0.12} />
      <Sequence from={durationInFrames - fr(3.2)}>
        <div style={{ position: "absolute", top: 1490, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 28, color: "#5E5470" }}>
          Bilgilendirme amaçlıdır, tanı ve tedavi yerine geçmez.
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
