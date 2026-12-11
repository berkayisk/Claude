// MİT mi GERÇEK mi? — oyun şovu biçimi: iddia kartı + MİT/GERÇEK düğmeleri + geri sayım, sonra damga + açıklama çizimi.
// Hızlı kesim altyapısı (kelime kelime altyazı, ani yakınlaşma, ilerleme çubuğu) 2026-12-11_gece-kasinti-hizli'den.
import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SATIRLAR, FPS } from "./zaman";
import { RENK, Tirnak } from "./cizim";
import { Elif, Kisi, Halka } from "./cizim2";
import { Kalkan, Simsek } from "./cizim5";

const FONT = "'Baloo 2', sans-serif";
const C = RENK.cizgi;
const SAHNE = "#1F1B3D";
const KIRMIZI = "#FF4D5E";
const YESIL = "#2FCB7A";
const fr = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
type Satir = { k: string; metin: string; bas: number; sure: number; kelimeler: [string, number, number][] };
const L = SATIRLAR as unknown as Satir[];
const satir = (k: string) => L.find((s) => s.k === k)!;
const kz = (k: string, i: number) => { const s = satir(k); return s.bas + s.kelimeler[Math.min(i, s.kelimeler.length - 1)][1]; };
const son = (k: string) => { const s = satir(k); return s.bas + s.sure; };

// iddialar: soru satırı, cevap, kart metni
const IDDIA = [
  { s: "m1s", c: "m1c", mit: true, kart: ["Sedef", "bulaşıcıdır"] },
  { s: "m2s", c: "m2c", mit: false, kart: ["Stres sedefi", "alevlendirebilir"] },
  { s: "m3s", c: "m3c", mit: true, kart: ["Sıcak duş", "egzamaya iyi gelir"] },
  { s: "m4s", c: "m4c", mit: false, kart: ["Sedef tırnakları da", "etkileyebilir"] },
];

const useYay = (gecikme = 0, damp = 12, stiff = 160) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - gecikme, fps, config: { damping: damp, stiffness: stiff, mass: 0.6 } });
};

// ---------- sahne zemini: koyu stüdyo + dönen spot ışıkları ----------
const Studyo: React.FC<{ t: number; renk?: string }> = ({ t, renk = SAHNE }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    <defs>
      <radialGradient id="sp" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#3D3680" /><stop offset="1" stopColor={renk} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#sp)" />
    {[0, 1].map((i) => {
      const a = Math.sin(t / 1.6 + i * 2) * 14 + (i ? 18 : -18);
      return <path key={i} d="M0 0 L -240 1700 L 240 1700 Z" fill="#fff" opacity={0.05} transform={`translate(${i ? 900 : 180} -60) rotate(${a})`} />;
    })}
    {Array.from({ length: 14 }).map((_, i) => (
      <circle key={"l" + i} cx={40 + i * 77} cy={1880} r={10} fill={i % 2 === Math.floor(t * 2) % 2 ? "#FFD84D" : "#6A5FB0"} />
    ))}
  </svg>
);

const Cekim: React.FC<{ children: React.ReactNode; zoom?: number; dur: number; yon?: number; zemin?: string }> = ({ children, zoom = 0.06, dur, yon = 1, zemin }) => {
  const f = useCurrentFrame();
  const giris = interpolate(f, [0, 5], [1.12, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const s = giris * interpolate(f, [0, dur], [1, 1 + zoom], clamp);
  const x = interpolate(f, [0, dur], [0, 24 * yon], clamp);
  return (
    <AbsoluteFill>
      <Studyo t={f / 30} renk={zemin} />
      <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${s})` }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{children}</svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Yazi: React.FC<{ m: string; x?: number; y: number; boyut: number; renk?: string; gecikme?: number; kontur?: string }> = ({ m, x = 540, y, boyut, renk = "#fff", gecikme = 0, kontur = C }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={boyut} fill={renk} stroke={kontur} strokeWidth={boyut / 10} paintOrder="stroke" strokeLinejoin="round">
      {m.split("").map((h, i) => {
        const s = spring({ frame: f - gecikme - i * 1.1, fps, config: { damping: 9, stiffness: 220 } });
        return <tspan key={i} opacity={s} style={{ fontSize: boyut * (0.6 + 0.4 * s) }}>{h}</tspan>;
      })}
    </text>
  );
};

/** MİT / GERÇEK düğmesi (merkez 0,0) */
const Dugme: React.FC<{ mit: boolean; parla?: number; sondur?: number; bas?: number }> = ({ mit, parla = 0, sondur = 0, bas = 0 }) => {
  const r = mit ? KIRMIZI : YESIL;
  return (
    <g opacity={1 - 0.65 * sondur} transform={`scale(${1 + 0.12 * parla})`}>
      {parla > 0 && <rect x={-215} y={-105} width={430} height={210} rx={60} fill={r} opacity={0.35 * parla} />}
      <rect x={-190} y={-62} width={380} height={150} rx={46} fill="#0006" />
      <rect x={-190} y={-80 + bas * 14} width={380} height={150} rx={46} fill={r} stroke={C} strokeWidth={8} />
      <text y={22 + bas * 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill="#fff" stroke={C} strokeWidth={7} paintOrder="stroke">{mit ? "MİT" : "GERÇEK"}</text>
    </g>
  );
};

/** Skor şeridi: 4 iddia noktası */
const Skor: React.FC<{ acik: number; aktif: number }> = ({ acik, aktif }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 190)">
      {IDDIA.map((d, i) => {
        const x = (i - 1.5) * 120; const a = i < acik;
        const nab = i === aktif ? 1 + 0.08 * Math.sin(f / 3) : 1;
        return (
          <g key={i} transform={`translate(${x} 0) scale(${nab})`}>
            <circle r={44} fill={a ? (d.mit ? KIRMIZI : YESIL) : "#3A3470"} stroke={i === aktif ? "#FFD84D" : C} strokeWidth={i === aktif ? 9 : 6} />
            <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#fff">{a ? (d.mit ? "✗" : "✓") : i + 1}</text>
          </g>
        );
      })}
    </g>
  );
};

// ---------- çekimler ----------
type CP = { dur: number };

const Acilis: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.08}>
      {[0, 1, 2, 3].map((i) => {
        const s = spring({ frame: f - 6 - i * 4, fps: FPS, config: { damping: 11, stiffness: 170 } });
        const a = (i - 1.5) * 12;
        return (
          <g key={i} transform={`translate(${540 + (i - 1.5) * 150 * s} ${1080 + Math.abs(i - 1.5) * 30}) rotate(${a * s}) scale(${s})`}>
            <rect x={-130} y={-180} width={260} height={360} rx={30} fill="#fff" stroke={C} strokeWidth={8} />
            <rect x={-110} y={-160} width={220} height={320} rx={22} fill={i % 2 ? "#E9E3FF" : "#FFF3C4"} />
            <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={150} fill={RENK.mor}>?</text>
          </g>
        );
      })}
      <g transform={`translate(540 560) scale(${g})`}>
        <Yazi m="MİT" x={0} y={-40} boyut={210} renk={KIRMIZI} />
        <Yazi m="mi" x={0} y={60} boyut={90} renk="#fff" gecikme={4} />
      </g>
      <g transform={`translate(540 560) scale(${g})`}>
        <Yazi m="GERÇEK" x={0} y={250} boyut={190} renk={YESIL} gecikme={7} />
        <Yazi m="mi?" x={0} y={350} boyut={90} renk="#fff" gecikme={12} />
      </g>
    </Cekim>
  );
};
const Kaci: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = Math.min(4, Math.floor(f / 4));
  return (
    <Cekim dur={dur} zoom={0.12}>
      <Yazi m="?/4" y={900} boyut={380} renk="#FFD84D" />
      <g transform="translate(0 820)"><Skor acik={0} aktif={n % 4} /></g>
    </Cekim>
  );
};

/** İddia kartı + düğmeler + geri sayım. sayim: geri sayımın başladığı yerel kare, sayimSure: kare */
const IddiaCekim: React.FC<CP & { i: number; sayim: number; sayimSure: number }> = ({ dur, i, sayim, sayimSure }) => {
  const f = useCurrentFrame(); const g = useYay(0, 11); const gb = useYay(6, 11);
  const d = IDDIA[i];
  const p = interpolate(f, [sayim, sayim + sayimSure], [0, 1], clamp);
  const kalan = Math.max(1, 3 - Math.floor(p * 3));
  const sayiyor = f >= sayim;
  const sall = Math.sin(f / 2.2) * 3 * (sayiyor ? 1 : 0);
  return (
    <Cekim dur={dur} zoom={0.05} yon={i % 2 ? -1 : 1}>
      <Skor acik={i} aktif={i} />
      <g transform={`translate(540 ${560 + (1 - g) * -500}) rotate(${-2 + (1 - g) * 8})`}>
        <rect x={-330} y={-90} width={660} height={120} rx={60} fill="#FFD84D" stroke={C} strokeWidth={8} />
        <text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70} fill={C}>{`İDDİA ${i + 1}`}</text>
      </g>
      <g transform={`translate(540 860) scale(${g})`}>
        <rect x={-470} y={-210} width={940} height={420} rx={44} fill="#0005" transform="translate(0 18)" />
        <rect x={-470} y={-210} width={940} height={420} rx={44} fill="#fff" stroke={C} strokeWidth={9} />
        <text y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={RENK.mor}>{d.kart[0]}</text>
        <text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={C}>{d.kart[1]}</text>
      </g>
      <g transform={`translate(285 ${1180 + (1 - gb) * 400}) rotate(${sall})`}><Dugme mit /></g>
      <g transform={`translate(795 ${1180 + (1 - gb) * 400}) rotate(${-sall})`}><Dugme mit={false} /></g>
      {sayiyor && (
        <g transform={`translate(540 1180) scale(${1 + 0.15 * (1 - ((p * 3) % 1))})`}>
          <circle r={92} fill={SAHNE} stroke="#3A3470" strokeWidth={16} />
          <circle r={92} fill="none" stroke="#FFD84D" strokeWidth={16} strokeDasharray={`${2 * Math.PI * 92}`} strokeDashoffset={2 * Math.PI * 92 * p} transform="rotate(-90)" strokeLinecap="round" />
          <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill="#fff">{kalan}</text>
        </g>
      )}
      {sayiyor && <text x={540} y={1400} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#FFF3C4" opacity={0.6 + 0.4 * Math.sin(f / 3)}>Sence hangisi?</text>}
    </Cekim>
  );
};

/** Cevap damgası */
const Cevap: React.FC<CP & { i: number }> = ({ dur, i }) => {
  const f = useCurrentFrame(); const d = IDDIA[i];
  const dmg = interpolate(f, [0, 6], [3.2, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const tit = f > 6 && f < 12 ? Math.sin(f * 4) * 12 : 0;
  const renk = d.mit ? KIRMIZI : YESIL;
  return (
    <Cekim dur={dur} zoom={0.06} zemin={d.mit ? "#3A1630" : "#123A2C"}>
      <Skor acik={i + 1} aktif={-1} />
      <g transform={`translate(${540 + tit} 860)`} opacity={0.5}>
        <rect x={-470} y={-210} width={940} height={420} rx={44} fill="#fff" stroke={C} strokeWidth={9} />
        <text y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={RENK.mor}>{d.kart[0]}</text>
        <text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={C}>{d.kart[1]}</text>
      </g>
      <g transform={`translate(540 860) rotate(-9) scale(${dmg})`} opacity={Math.min(1, f / 3)}>
        <rect x={-380} y={-130} width={760} height={260} rx={36} fill={renk} stroke="#fff" strokeWidth={14} />
        <text y={58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={170} fill="#fff" stroke={C} strokeWidth={10} paintOrder="stroke">{d.mit ? "MİT ✗" : "GERÇEK ✓"}</text>
      </g>
      <g transform={`translate(${d.mit ? 285 : 795} 1180)`}><Dugme mit={d.mit} parla={Math.min(1, f / 4)} bas={1} /></g>
      <g transform={`translate(${d.mit ? 795 : 285} 1180)`}><Dugme mit={!d.mit} sondur={1} /></g>
    </Cekim>
  );
};

const Kaynak: React.FC<{ m: string; y?: number }> = ({ m, y = 1235 }) => (
  <g transform={`translate(540 ${y})`}>
    <rect x={-300} y={-42} width={600} height={70} rx={35} fill="#0007" />
    <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#E6E0FF">{m}</text>
  </g>
);

// 1 — bulaşmaz: iki kişi yan yana, araya ok değil kalp/tik
const Bulasmaz: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10); const g2 = useYay(8, 9);
  return (
    <Cekim dur={dur} zoom={0.08}>
      <g transform={`translate(330 960) scale(${1.4 * g})`}><Kisi renk="#B79CE8" /></g>
      <g transform={`translate(750 960) scale(${1.4 * g})`}><Kisi renk="#F4C9A6" /></g>
      {[0, 1, 2].map((k) => <circle key={k} cx={330 + 50 + ((f * 6 + k * 60) % 300)} cy={720 + Math.sin(f / 4 + k) * 20} r={14} fill="#FF8A8A" opacity={0.25} />)}
      <g transform={`translate(540 650) scale(${g2})`}>
        <circle r={110} fill={KIRMIZI} stroke="#fff" strokeWidth={12} />
        <path d="M-70 0 L 70 0" stroke="#fff" strokeWidth={20} strokeLinecap="round" transform="rotate(45)" />
        <path d="M-70 0 L 70 0" stroke="#fff" strokeWidth={20} strokeLinecap="round" transform="rotate(-45)" />
      </g>
      <Yazi m="BULAŞMAZ" y={480} boyut={120} renk="#fff" gecikme={4} />
      <Kaynak m="Kaynak: AAD, NPF" />
    </Cekim>
  );
};
// 1b — bağışıklık
const Bagisiklik: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.1} yon={-1}>
      <g transform={`translate(540 820) scale(${2.3 * g}) rotate(${Math.sin(f / 6) * 3})`}><Kalkan renk="#7B9BFF" /></g>
      {Array.from({ length: 8 }).map((_, k) => {
        const a = (k / 8) * Math.PI * 2 + f / 20; const r = 340 + Math.sin(f / 5 + k) * 20;
        return <circle key={k} cx={540 + Math.cos(a) * r} cy={820 + Math.sin(a) * r * 0.8} r={34} fill="#FFD84D" stroke={C} strokeWidth={6} opacity={g} />;
      })}
      <Yazi m="BAĞIŞIKLIK" y={480} boyut={120} renk="#fff" gecikme={3} />
    </Cekim>
  );
};
// 2 — stres
const Stres: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.1}>
      <g transform="translate(540 1230) scale(1.25)"><Elif yuz="saskin" /></g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${540 + s * 300} ${560 + Math.sin(f / 2 + s) * 14}) rotate(${s * 18}) scale(${1.6 * g})`} opacity={f % 8 < 6 ? 1 : 0.5}><Simsek /></g>
      ))}
      <Yazi m="STRES" y={470} boyut={160} renk="#FFD84D" gecikme={2} />
      <Kaynak m="Kaynak: National Psoriasis Foundation" y={290} />
    </Cekim>
  );
};
const Tetik: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  const alev = (k: number) => 1 + 0.12 * Math.sin(f / 2 + k);
  return (
    <Cekim dur={dur} zoom={0.1} yon={-1}>
      <g transform="translate(540 980)">
        <rect x={-420} y={0} width={840} height={110} fill="#F2B9A0" stroke={C} strokeWidth={8} />
        <rect x={-420} y={110} width={840} height={200} fill="#E8A486" stroke={C} strokeWidth={8} />
        {[-240, 0, 240].map((x, k) => (
          <g key={k} transform={`translate(${x} 0) scale(${g * alev(k)})`}>
            <ellipse cx={0} cy={0} rx={130} ry={36} fill="#E9F0F7" stroke="#FF7A7A" strokeWidth={10} />
            <ellipse cx={0} cy={-6} rx={90} ry={20} fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <g transform={`translate(540 640) scale(${1.4 * g})`}><Simsek /></g>
      <Yazi m="TETİKLEYİCİ" y={460} boyut={120} renk="#fff" gecikme={2} />
    </Cekim>
  );
};
// 3 — sıcak su kurutur
const SicakDus: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  const kuru = interpolate(f, [8, 40], [0, 1], clamp);
  return (
    <Cekim dur={dur} zoom={0.08}>
      <g transform={`translate(540 520) scale(${g})`}>
        <rect x={-40} y={-200} width={80} height={120} fill="#B9C2D0" stroke={C} strokeWidth={7} />
        <path d="M-160 -80 L 160 -80 L 110 0 L -110 0 Z" fill="#DDE3EC" stroke={C} strokeWidth={7} strokeLinejoin="round" />
      </g>
      {Array.from({ length: 14 }).map((_, k) => {
        const x = 420 + (k % 7) * 40; const y = 560 + ((f * 18 + k * 47) % 330);
        return <path key={k} d={`M${x} ${y} q 8 18 0 28 q -8 -10 0 -28`} fill="#FF8A5C" />;
      })}
      {[0, 1, 2].map((k) => <path key={"b" + k} d={`M${380 + k * 160} 900 q 26 -40 0 -80 q -26 -40 0 -80`} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={14} strokeLinecap="round" transform={`translate(0 ${-((f * 2 + k * 25) % 60)})`} />)}
      <g transform="translate(540 1000)">
        <rect x={-420} y={0} width={840} height={140} fill={`rgb(${242 - 20 * kuru},${185 - 10 * kuru},${160 - 10 * kuru})`} stroke={C} strokeWidth={8} />
        {Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${-340 + k * 130} 10 l 20 40 l -16 30 l 22 40`} fill="none" stroke={C} strokeWidth={6} strokeLinecap="round" opacity={kuru} />)}
      </g>
      <Yazi m="KURUTUR" y={1270} boyut={120} renk="#FFD84D" gecikme={10} />
    </Cekim>
  );
};
const IlikKisa: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10); const g2 = useYay(10, 10);
  const isi = interpolate(f, [0, 16], [0.95, 0.45], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Cekim dur={dur} zoom={0.08} yon={-1}>
      <g transform={`translate(300 820) scale(${1.4 * g})`}>
        <rect x={-34} y={-260} width={68} height={360} rx={34} fill="#fff" stroke={C} strokeWidth={8} />
        <rect x={-16} y={60 - 300 * isi} width={32} height={60 + 300 * isi} rx={16} fill={isi > 0.7 ? "#FF5A5A" : "#FFB347"} />
        <circle cy={130} r={62} fill={isi > 0.7 ? "#FF5A5A" : "#FFB347"} stroke={C} strokeWidth={8} />
      </g>
      <g transform={`translate(760 760) scale(${1.2 * g2})`}>
        <circle r={150} fill="#fff" stroke={C} strokeWidth={10} />
        <path d={`M0 0 L 0 -120 A 120 120 0 0 1 ${120 * Math.sin(1.2)} ${-120 * Math.cos(1.2)} Z`} fill={YESIL} />
        <circle r={14} fill={C} />
        <rect x={-30} y={-190} width={60} height={34} rx={8} fill={C} />
      </g>
      <Yazi m="ILIK" x={300} y={1150} boyut={110} renk="#FFB347" gecikme={2} />
      <Yazi m="KISA" x={760} y={1150} boyut={110} renk={YESIL} gecikme={12} />
      <Kaynak m="Kaynak: American Academy of Dermatology" />
    </Cekim>
  );
};
// 4 — yarısı + tırnak
const Yarisi: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = interpolate(f, [0, 18], [0, 0.5], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Cekim dur={dur} zoom={0.1}>
      <g transform="translate(540 800) scale(1.3)"><Halka oran={n} r={240} metin="~½" renk={YESIL} /></g>
      <Yazi m="YAKLAŞIK YARISI" y={1210} boyut={96} renk="#fff" gecikme={6} />
    </Cekim>
  );
};
const TirnakYakin: React.FC<CP> = ({ dur }) => {
  const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.12} yon={-1}>
      <g transform={`translate(540 820) scale(${g})`}>
        <circle r={330} fill="#fff" stroke={C} strokeWidth={12} />
        <circle r={300} fill="#F4C9A6" />
        <g transform="translate(-130 -200)"><Tirnak w={260} h={330} tip="cukur" sw={9} /></g>
      </g>
      <path d="M770 1060 L 900 1190" stroke={C} strokeWidth={40} strokeLinecap="round" opacity={g} />
      <Kaynak m="Kaynak: National Psoriasis Foundation" />
    </Cekim>
  );
};
const Final: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  const donus = interpolate(f, [dur - 8, dur], [0, 1], clamp);
  return (
    <Cekim dur={dur} zoom={0.05}>
      <Skor acik={4} aktif={-1} />
      <g opacity={1 - donus}>
        <Yazi m="?/4" y={820} boyut={330} renk="#FFD84D" />
        <g transform={`translate(540 ${1080 + (1 - g) * 500})`}>
          <rect x={-380} y={-80} width={760} height={150} rx={40} fill="#fff" stroke={C} strokeWidth={8} />
          <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill={RENK.mor}>💬 Yorumlara yaz!</text>
        </g>
      </g>
    </Cekim>
  );
};

// satır → [kelime indeksi, çekim, sfx]
const sayimF = (k: string, kb: string) => [fr(son(k) - satir(k).bas + 0.08), fr(satir(kb).bas - son(k))] as const;
const iddiaC = (i: number): React.FC<CP> => (p) => { const [a, b] = sayimF(IDDIA[i].s, IDDIA[i].c); return <IddiaCekim {...p} i={i} sayim={a} sayimSure={b} />; };
const cevapC = (i: number): React.FC<CP> => (p) => <Cevap {...p} i={i} />;
const PLAN: Record<string, [number, React.FC<CP>, string][]> = {
  s01: [[0, Acilis, "baslik"], [6, Kaci, "pop"]],
  m1s: [[0, iddiaC(0), "whoosh_giris"]],
  m1c: [[0, cevapC(0), "damga"], [1, Bulasmaz, "whoosh_giris"], [3, Bagisiklik, "pop"]],
  m2s: [[0, iddiaC(1), "whoosh_giris"]],
  m2c: [[0, cevapC(1), "damga"], [1, Stres, "uyari"], [3, Tetik, "pop"]],
  m3s: [[0, iddiaC(2), "whoosh_giris"]],
  m3c: [[0, cevapC(2), "damga"], [1, SicakDus, "whoosh_giris"], [5, IlikKisa, "secim"]],
  m4s: [[0, iddiaC(3), "whoosh_giris"]],
  m4c: [[0, cevapC(3), "damga"], [3, Yarisi, "secim"], [5, TirnakYakin, "pop"]],
  s99: [[0, Final, "bildirim"]],
};
const SONUC_SFX: Record<string, string> = { m1c: "uyari", m2c: "basari", m3c: "uyari", m4c: "basari" };

// ---------- kelime kelime altyazı ----------
const ANAHTAR = new Set(["dört", "iddia.", "bileceksin?", "bulaşıcıdır.", "bulaşmaz.", "Bağışıklık", "Stres,", "alevlendirebilir.", "tetikleyebilen", "Sıcak", "kurutabilir.", "Ilık", "kısa", "tırnakları", "yarısında", "tırnak", "Yorumlara"]);
const OZEL: Record<string, string> = { "Mit!": KIRMIZI, "Gerçek!": YESIL };
type Jet = { m: string; b: number; e: number; anahtar: boolean };
const jetonlar = (s: Satir): Jet[] => s.kelimeler.map(([m, b, e]) => ({ m, b: s.bas + b, e: s.bas + e, anahtar: ANAHTAR.has(m) || m in OZEL }));
const gruplar = (j: Jet[]) => { const g: Jet[][] = []; let c: Jet[] = []; for (const x of j) { c.push(x); if (c.length >= 3 || /[,.?:!]$/.test(x.m)) { g.push(c); c = []; } } if (c.length) g.push(c); return g; };
const TUM_GRUP = L.flatMap((s) => gruplar(jetonlar(s)).map((g) => ({ g, son: s.bas + s.sure })));

const Altyazi: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const { fps } = useVideoConfig();
  let gi = -1; TUM_GRUP.forEach((x, i) => { if (t >= x.g[0].b - 0.06) gi = i; });
  if (gi < 0) return null;
  const { g, son: ss } = TUM_GRUP[gi];
  if (t > ss + 0.25 && (gi + 1 >= TUM_GRUP.length || t < TUM_GRUP[gi + 1].g[0].b - 0.06)) return null; // geri sayımda altyazı yok
  const pop = spring({ frame: f - fr(g[0].b - 0.06), fps, config: { damping: 12, stiffness: 260 } });
  return (
    <div style={{ position: "absolute", top: 1440, left: 40, right: 40, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, transform: `scale(${0.85 + 0.15 * pop})` }}>
      {g.map((w, i) => {
        const aktif = t >= w.b - 0.03 && t < w.e + 0.08;
        const ws = spring({ frame: f - fr(w.b - 0.03), fps, config: { damping: 10, stiffness: 300 } });
        const zemin = OZEL[w.m] ?? (w.anahtar ? "#F2994A" : RENK.mor);
        return (
          <span key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: w.anahtar ? 92 : 74, lineHeight: 1.1, padding: "6px 18px 0", borderRadius: 18,
            color: "#fff", background: aktif ? zemin : "transparent",
            WebkitTextStroke: aktif ? "0px" : `5px ${C}`, paintOrder: "stroke", textShadow: aktif ? "none" : `0 4px 0 ${C}`,
            transform: `scale(${aktif ? 1 + 0.12 * ws : 1}) rotate(${aktif && w.anahtar ? -2 : 0}deg)`, display: "inline-block" }}>{w.m}</span>
        );
      })}
    </div>
  );
};

const ANAHTAR_ZAMAN = TUM_GRUP.flatMap((x) => x.g).filter((w) => w.anahtar).map((w) => w.b);
const useYumruk = () => {
  const t = useCurrentFrame() / FPS; let v = 0;
  for (const a of ANAHTAR_ZAMAN) { const d = t - a; if (d >= 0 && d < 0.35) v = Math.max(v, 1 - d / 0.35); }
  return 1 + 0.06 * Math.pow(v, 2);
};

// geri sayım tıkları
const TIKLAR = IDDIA.flatMap((d) => { const a = son(d.s) + 0.08; const b = satir(d.c).bas; const n = 3; return Array.from({ length: n }, (_, k) => a + ((b - a) / n) * k); });

export const Video: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const f = useCurrentFrame();
  const yumruk = useYumruk();
  const cekimler: { bas: number; C: React.FC<CP>; sfx: string }[] = [];
  L.forEach((s) => PLAN[s.k].forEach(([wi, Cc, sfx]) => cekimler.push({ bas: wi === 0 ? (s.k === "s01" ? 0 : s.bas - 0.08) : kz(s.k, wi) - 0.06, C: Cc, sfx })));
  return (
    <AbsoluteFill style={{ background: SAHNE }}>
      <AbsoluteFill style={{ transform: `scale(${yumruk})` }}>
        {cekimler.map((c, i) => {
          const bas = fr(c.bas); const sn = i + 1 < cekimler.length ? fr(cekimler[i + 1].bas) : durationInFrames;
          const Cc = c.C;
          return <Sequence key={i} from={bas} durationInFrames={sn - bas}><Cc dur={sn - bas} /></Sequence>;
        })}
      </AbsoluteFill>
      {cekimler.map((c, i) => <Sequence key={"x" + i} from={Math.max(0, fr(c.bas) - 2)}><Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={0.28} /></Sequence>)}
      {Object.entries(SONUC_SFX).map(([k, s]) => <Sequence key={"r" + k} from={fr(satir(k).bas) + 2}><Audio src={staticFile(`sfx/${s}.wav`)} volume={0.22} /></Sequence>)}
      {TIKLAR.map((t, i) => <Sequence key={"t" + i} from={fr(t)}><Audio src={staticFile("sfx/tik.wav")} volume={0.45} /></Sequence>)}
      {L.map((s) => <Sequence key={"a" + s.k} from={fr(s.bas)}><Audio src={staticFile(`ses/${s.k}.wav`)} /></Sequence>)}
      <Audio src={staticFile("muzik.wav")} volume={0.13} />
      <Altyazi />
      <div style={{ position: "absolute", top: 0, left: 0, height: 14, width: `${(f / durationInFrames) * 100}%`, background: "#FFD84D" }} />
      <Sequence from={durationInFrames - fr(2.5)}>
        <div style={{ position: "absolute", top: 1640, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#CFC8E8" }}>Bilgilendirme amaçlıdır, tanı ve tedavi yerine geçmez.</div>
      </Sequence>
    </AbsoluteFill>
  );
};
