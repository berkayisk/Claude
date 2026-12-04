import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SATIRLAR, FPS } from "./zaman";
import { RENK, Telefon, KagitUcak, ArkaPlan } from "./cizim";
import { CiltKesit, KaynakKarti } from "./cizim2";
import { Mikrop } from "./cizim4";
import { Elif } from "./cizim2";
import { Sise, KremTupu, BitkiRozet, BITKILER, Recine, ZeytinYaprak, Tarcin, CedvarKok, Safran, Kakule, Muskat, BogaDikeni, Bagirsak, Kalkan, Simsek, Terazi } from "./cizim5";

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
const Etiket: React.FC<{ x: number; y: number; m: string; renk?: string; g: number }> = ({ x, y, m, renk = RENK.mor, g }) => (
  <g transform={`translate(${x} ${y}) scale(${g})`}>
    <rect x={-(m.length * 17 + 50)} y={-55} width={m.length * 34 + 100} height={100} rx={50} fill={renk} stroke={RENK.cizgi} strokeWidth={6} />
    <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#fff">{m}</text>
  </g>
);

const B01: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const tup = interpolate(f, [0, 20], [-300, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const krem = interpolate(f, [12, 36], [0, 1], clamp);
  const in_ = interpolate(f, [dur * 0.5, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0}>
      <g transform={`translate(0 ${-in_ * 420})`}>
        <g transform="translate(540 900)">
          <CiltKesit w={900} leke={0} />
          <rect x={-450} y={-26 * krem} width={900 * krem} height={26 * krem} fill="#F7F3FF" stroke={RENK.cizgi} strokeWidth={4} opacity={krem} />
          {/* içeride: bağırsak + kalkan ipuçları */}
          <g opacity={in_} transform="translate(0 420)">
            <g transform="translate(-220 0) scale(0.8)"><Kalkan /></g>
            <g transform="translate(0 0) scale(0.8)"><Bagirsak /></g>
            <g transform="translate(220 0) scale(0.8)"><Simsek /></g>
          </g>
        </g>
        <g transform={`translate(${760 + tup} 640)`}><KremTupu /></g>
      </g>
    </Sahne>
  );
};

const B02: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 10);
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.06}>
      <g transform="translate(540 900)"><CiltKesit w={860} leke={g} /></g>
      {[0, 1, 2].map((i) => { const y = useYay(GECIS + 6 + i * 4, 8); return <text key={i} x={300 + i * 240} y={680 - (i % 2) * 50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={150} fill={RENK.mor} stroke="#fff" strokeWidth={8} paintOrder="stroke" opacity={y}>?</text>; })}
    </Sahne>
  );
};

const B03: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const ikon = [<Kalkan />, <Bagirsak />, <Simsek />];
  const ad = ["BAĞIŞIKLIK", "BAĞIRSAK", "STRES"];
  return (
    <Sahne dur={dur} zemin={RENK.mint} vurgu="#FFFFFF" zoom={0.04}>
      <g transform="translate(540 1060) scale(0.7)"><CiltKesit w={700} leke={1} /></g>
      {[0, 1, 2].map((i) => {
        const g = useYay(GECIS + i * 8, 10);
        const x = 220 + i * 320, y = 620;
        const ok = interpolate(f, [GECIS + i * 8 + 10, GECIS + i * 8 + 26], [0, 1], clamp);
        return (
          <g key={i}>
            <g transform={`translate(${x} ${y}) scale(${g * 0.8})`}>{ikon[i]}</g>
            <text x={x} y={y + 130} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.cizgi} opacity={g}>{ad[i]}</text>
            <path d={`M${x} ${y + 160} L ${x + (540 - x) * ok} ${y + 160 + 220 * ok}`} stroke={RENK.mor} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 14" />
          </g>
        );
      })}
    </Sahne>
  );
};

const B04: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const s = useYay(GECIS, 11);
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.05}>
      {BITKILER.map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + f / 50 - Math.PI / 2;
        const g = useYay(GECIS + 8 + i * 3, 10);
        return <g key={i} transform={`translate(${540 + Math.cos(a) * 340} ${840 + Math.sin(a) * 340}) scale(${g})`}><BitkiRozet i={i} r={70} etiket={false} /></g>;
      })}
      <g transform={`translate(540 ${1060 + (1 - s) * 800}) scale(0.8)`}><Sise parla={0.5 + 0.5 * Math.sin(f / 8)} /></g>
    </Sahne>
  );
};

const B05: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 10);
  const lab = interpolate(f, [dur * 0.45, dur * 0.6], [0, 1], clamp);
  const kart = useYay(dur * 0.55, 13);
  return (
    <Sahne dur={dur} zemin="#F6E7C8" vurgu="#FFE2C4" zoom={0.05}>
      {/* piramitler → laboratuvar */}
      <g opacity={1 - lab}>
        <path d="M120 1060 L 330 760 L 540 1060 Z" fill="#E2B970" stroke={RENK.cizgi} strokeWidth={6} />
        <path d="M480 1060 L 720 700 L 960 1060 Z" fill="#D9A95E" stroke={RENK.cizgi} strokeWidth={6} />
      </g>
      <g opacity={lab} transform="translate(540 900)">
        <path d="M-60 -200 L -60 -60 L -170 140 Q -180 170 -150 170 L 150 170 Q 180 170 170 140 L 60 -60 L 60 -200 Z" fill="#E8F4FA" stroke={RENK.cizgi} strokeWidth={7} />
        <path d="M-120 60 L 120 60 L 165 145 Q 170 160 150 160 L -150 160 Q -170 160 -165 145 Z" fill="#D9A441" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={20 - ((f * 2 + i * 15) % 80)} r={10} fill="#D9A441" opacity={0.7} />)}
      </g>
      <g transform={`translate(540 ${640 - lab * 120}) scale(${g * 1.4})`}><Recine /></g>
      <g transform={`translate(${540 + (1 - kart) * 1100} 1210)`}><KaynakKarti ust="Nature, 1996 · 2023 derleme" alt="laboratuvar ve hayvan çalışmaları" /></g>
    </Sahne>
  );
};

const B06: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 10);
  return (
    <Sahne dur={dur} zemin={RENK.mint} vurgu="#FFFFFF" zoom={0.04}>
      <g transform={`translate(540 860) scale(${2.2 * g})`} opacity={0.9}><Kalkan renk="#BFE3C0" /></g>
      <g transform={`translate(540 860) scale(${1.7 * g})`}><ZeytinYaprak /></g>
      {Array.from({ length: 8 }).map((_, i) => {
        const t = ((f - GECIS + i * 7) % 50) / 50;
        const a = (i / 8) * Math.PI * 2;
        const r = t < 0.5 ? 560 - t * 2 * 260 : 300 + (t - 0.5) * 2 * 300;
        return <circle key={i} cx={540 + Math.cos(a) * r} cy={860 + Math.sin(a) * r} r={20} fill="#FF6B6B" stroke={RENK.cizgi} strokeWidth={4} opacity={f > GECIS ? 1 : 0} />;
      })}
    </Sahne>
  );
};

const B07: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const aci = interpolate(f, [GECIS + 10, dur * 0.7], [18, 0], { ...clamp, easing: Easing.out(Easing.elastic(1)) });
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.04}>
      <g transform="translate(540 1080) scale(1.6)"><Terazi aci={aci} /></g>
      {(() => { const r = (aci * Math.PI) / 180; const sx = 240 * Math.cos(r), sy = 240 * Math.sin(r); return (<>
        <g transform={`translate(${540 - sx} ${930 - sy}) scale(${0.7})`}><Tarcin /></g>
        <g transform={`translate(${540 + sx} ${950 + sy}) scale(${0.75})`}><CedvarKok /></g>
      </>); })()}
    </Sahne>
  );
};

const B08: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const ik = dur * 0.45;
  const acil = interpolate(f, [ik, ik + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.05}>
      <g transform="translate(400 1260) scale(1.1)"><Elif yuz={f < ik + 10 ? "agri" : "rahat"} goz={f % 70 > 64 ? 0.15 : 1} /></g>
      {f < ik && [0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 30} ${620 - i * 30} l 30 -20 l -10 30 l 30 -20`} fill="none" stroke="#F4D03F" strokeWidth={8} strokeLinecap="round" opacity={(Math.sin(f / 3 + i) + 1) / 2} />)}
      <g transform={`translate(780 640) scale(${acil * 1.3}) rotate(${(1 - acil) * 90})`}><Safran /></g>
    </Sahne>
  );
};

const B09: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const ik = dur * 0.4;
  const yol = interpolate(f, [ik, ik + 30], [0, 1], clamp);
  return (
    <Sahne dur={dur} zemin={RENK.mint} vurgu="#FFFFFF" zoom={0.04}>
      <g transform={`translate(330 560) scale(${useYay(GECIS, 10)})`}><Kakule /></g>
      <g transform={`translate(750 560) scale(${useYay(GECIS + 6, 10) * 0.9})`}><Muskat /></g>
      <g transform="translate(300 1000) scale(1.1)"><Bagirsak /></g>
      <g transform="translate(790 1000) scale(0.5)"><CiltKesit w={500} leke={0} /></g>
      <path d={`M400 1000 Q 540 ${900 - 60 * yol} ${400 + 260 * yol} 1000`} fill="none" stroke="#F4D03F" strokeWidth={14} strokeLinecap="round" strokeDasharray="24 16" strokeDashoffset={-f * 3} opacity={yol > 0 ? 1 : 0} />
      {yol > 0.95 && <circle cx={660} cy={1000} r={22 + 6 * Math.sin(f / 3)} fill="#F4D03F" opacity={0.8} />}
    </Sahne>
  );
};

const B10: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Sahne dur={dur} zemin="#E6F0F2" vurgu="#FFFFFF" zoom={0.06}>
      <path d="M0 1120 Q 200 960 420 1060 Q 640 960 860 1050 Q 980 1000 1080 1040 L 1080 1400 L 0 1400 Z" fill="#C9D9A8" stroke={RENK.cizgi} strokeWidth={6} />
      <g transform={`translate(540 ${880 + Math.sin(f / 12) * 6}) scale(${useYay(GECIS, 9) * 2})`}><BogaDikeni /></g>
    </Sahne>
  );
};

const B11: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const ak = interpolate(f, [GECIS, dur * 0.7], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <Sahne dur={dur} zemin={RENK.krem} vurgu="#FFE2C4" zoom={0.04}>
      <g transform="translate(540 1150) scale(0.95)"><Sise parla={ak} /></g>
      {BITKILER.map((_, i) => {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const p = Math.min(1, Math.max(0, ak * 1.4 - i * 0.05));
        const x = 540 + Math.cos(a) * 380 * (1 - p), y = 820 + Math.sin(a) * 330 * (1 - p) + p * 100;
        return <g key={i} transform={`translate(${x} ${y}) scale(${0.55 * (1 - p * 0.8)})`} opacity={1 - p * 0.9}><BitkiRozet i={i} r={110} etiket={false} /></g>;
      })}
    </Sahne>
  );
};

const B12: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = useYay(GECIS, 12);
  return (
    <Sahne dur={dur} zemin={RENK.lila} vurgu="#FFFFFF" zoom={0.03}>
      <g transform={`translate(540 ${880 + (1 - g) * 700})`}>
        <path d="M-360 -200 Q -360 -260 -300 -260 L 300 -260 Q 360 -260 360 -200 L 360 120 Q 360 180 300 180 L -100 180 L -200 270 L -180 180 L -300 180 Q -360 180 -360 120 Z" fill="#fff" stroke={RENK.cizgi} strokeWidth={8} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-90 + i * 90} cy={-40} r={34} fill={RENK.mor} opacity={0.35 + 0.65 * ((Math.sin(f / 4 - i) + 1) / 2)} />)}
      </g>
      <g transform={`translate(860 520) scale(${useYay(GECIS + 10, 10) * 0.5})`}><Sise /></g>
    </Sahne>
  );
};

const SAHNE: Record<string, { C?: React.FC<any>; gecis: GecisTip; baslik?: string; sfx?: [string, number][] }> = {
  b01: { C: B01, gecis: "yok", baslik: "YA İÇERİDEYSE?", sfx: [["whoosh_giris", 0.05], ["whoosh_cikis", 0.55]] },
  b02: { C: B02, gecis: "kaydirSol", sfx: [["pop", 0.3]] },
  b03: { C: B03, gecis: "daire", baslik: "KÖK NEDEN", sfx: [["blip1", 0.2], ["blip2", 0.4], ["blip3", 0.6]] },
  b04: { C: B04, gecis: "zoom", baslik: "8 BİTKİ", sfx: [["whoosh_giris", 0], ["basari", 0.4]] },
  b05: { C: B05, gecis: "sil", baslik: "MÜRRİSAFİ", sfx: [["whoosh_giris", 0], ["secim", 0.55]] },
  b06: { C: B06, gecis: "kaydirSol", baslik: "ANTİOKSİDAN", sfx: [["whoosh_giris", 0], ["pop", 0.4]] },
  b07: { C: B07, gecis: "kaydirYukari", baslik: "DENGE", sfx: [["whoosh_giris", 0], ["tik", 0.5]] },
  b08: { C: B08, gecis: "daire", baslik: "STRES & CİLT", sfx: [["uyari", 0.15], ["onay1", 0.5]] },
  b09: { C: B09, gecis: "sil", baslik: "BAĞIRSAK – CİLT", sfx: [["whoosh_giris", 0], ["blip2", 0.45]] },
  b10: { C: B10, gecis: "kaydirSol", baslik: "GELENEK", sfx: [["whoosh_giris", 0]] },
  b11: { C: B11, gecis: "zoom", baslik: "İÇERİDEN DESTEK", sfx: [["basari", 0.3]] },
  b12: { C: B12, gecis: "kaydirSol", baslik: "BİZE YAZ", sfx: [["bildirim", 0.2]] },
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
          Takviye edici gıdadır, ilaç değildir.
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
