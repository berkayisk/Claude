// MİT mi GERÇEK mi? — oyun şovu biçimi: iddia kartı + MİT/GERÇEK düğmeleri + geri sayım, sonra damga + açıklama çizimi.
// Bölüm 2. Hızlı kesim altyapısı (kelime kelime altyazı, ani yakınlaşma, ilerleme çubuğu) 2026-12-11_gece-kasinti-hizli'den.
import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SATIRLAR, FPS } from "./zaman";
import { RENK, Tirnak } from "./cizim";
import { Elif, Kisi, Halka } from "./cizim2";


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
  { s: "m1s", c: "m1c", mit: true, kart: ["Kepek kuru", "saç derisinden olur"] },
  { s: "m2s", c: "m2c", mit: true, kart: ["Egzama sadece", "çocuklarda olur"] },
  { s: "m3s", c: "m3c", mit: false, kart: ["Sedef", "kışın artabilir"] },
  { s: "m4s", c: "m4c", mit: true, kart: ["Kaşımak", "kaşıntıyı geçirir"] },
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

// 1 — kepek: yağlı saç derisi
const Kepek: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.08}>
      <g transform={`translate(540 900) scale(${g})`}>
        <path d="M-420 0 Q 0 -260 420 0 L 420 160 L -420 160 Z" fill="#F4C9A6" stroke={C} strokeWidth={8} />
        {Array.from({ length: 13 }).map((_, k) => { const x = -360 + k * 60; const y = -0.0016 * x * x * 0 - 150 * Math.cos((x / 420) * 1.2) + 30;
          return <path key={k} d={`M${x} ${y} q ${10 + (k % 3) * 8} -160 ${-20 + (k % 2) * 40} -300`} fill="none" stroke="#5A3A22" strokeWidth={14} strokeLinecap="round" />; })}
        {[[-200, -130], [60, -190], [250, -120], [-60, -150]].map(([x, y], k) => (
          <path key={"y" + k} d={`M${x} ${y - 36} q 26 34 0 52 q -26 -18 0 -52`} fill="#FFD84D" stroke={C} strokeWidth={5} transform={`translate(0 ${Math.sin(f / 5 + k) * 6})`} />
        ))}
      </g>
      {Array.from({ length: 12 }).map((_, k) => <rect key={k} x={200 + ((k * 137) % 680)} y={1080 + ((f * 5 + k * 61) % 260)} width={22} height={14} rx={4} fill="#fff" opacity={0.9} transform={`rotate(${k * 30} ${200 + ((k * 137) % 680)} 1100)`} />)}
      <Yazi m="YAĞLI SAÇ DERİSİ" y={480} boyut={100} renk="#FFD84D" gecikme={3} />
      <Kaynak m="Kaynak: American Academy of Dermatology" y={1380} />
    </Cekim>
  );
};
const Maya: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.1} yon={-1}>
      <g transform={`translate(540 860) scale(${g})`}>
        <circle r={330} fill="#fff" stroke={C} strokeWidth={14} />
        <circle r={300} fill="#FFF3D6" />
        {[[-120, -90], [90, -130], [130, 80], [-90, 120], [0, 0], [-190, 30], [200, -20]].map(([x, y], k) => {
          const s = 1 + 0.06 * Math.sin(f / 4 + k);
          return (<g key={k} transform={`translate(${x} ${y}) rotate(${k * 40}) scale(${s})`}>
            <ellipse rx={58} ry={40} fill="#C9A8F0" stroke={C} strokeWidth={6} />
            <ellipse cx={58} rx={24} ry={18} fill="#C9A8F0" stroke={C} strokeWidth={6} opacity={k % 2 ? 1 : 0} />
          </g>);
        })}
      </g>
      <path d="M775 1095 L 910 1230" stroke={C} strokeWidth={44} strokeLinecap="round" opacity={g} />
      <Yazi m="MAYA" y={440} boyut={150} renk="#fff" gecikme={2} />
    </Cekim>
  );
};
// 2 — yetişkinlerde de
const Yetiskin: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10); const g2 = useYay(5, 10);
  const leke = (x: number, y: number, k: number) => <ellipse key={k} cx={x} cy={y} rx={22} ry={14} fill="#FF7A7A" opacity={0.6 + 0.4 * Math.sin(f / 4 + k)} />;
  return (
    <Cekim dur={dur} zoom={0.08}>
      <g transform={`translate(380 1150) scale(${2.2 * g})`}><Kisi renk="#7B9BFF" />{leke(-30, -50, 1)}{leke(35, -30, 2)}</g>
      <g transform={`translate(780 1150) scale(${1.3 * g2})`}><Kisi renk="#FFB38A" />{leke(20, -45, 3)}</g>
      <Yazi m="YETİŞKİNLERDE DE" y={480} boyut={100} renk="#FFD84D" gecikme={3} />
    </Cekim>
  );
};
const Yuzde7: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(14, 10);
  const n = Math.round(interpolate(f, [0, 20], [0, 7], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <Cekim dur={dur} zoom={0.1} yon={-1}>
      <g transform="translate(540 760) scale(1.2)"><Halka oran={n / 100} r={240} metin={`%${n}`} renk="#FF7A7A" /></g>
      <g transform={`translate(540 1180) scale(${g})`}>
        <rect x={-380} y={-60} width={760} height={110} rx={30} fill="#fff" stroke={C} strokeWidth={7} />
        <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={RENK.mor}>J. Invest. Dermatol., 2019 · ABD</text>
      </g>
    </Cekim>
  );
};
// 3 — kış
const Kis: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  return (
    <Cekim dur={dur} zoom={0.08} zemin="#1B2A4A">
      <g transform={`translate(800 470) scale(${g})`}><circle r={70} fill="#FFE7A0" opacity={0.45} /><circle r={70} fill="none" stroke={C} strokeWidth={6} opacity={0.5} /></g>
      <g transform={`translate(480 560) scale(${1.3 * g})`}>
        <path d="M-200 60 Q -230 -40 -120 -50 Q -90 -140 20 -110 Q 110 -170 170 -70 Q 260 -60 230 60 Z" fill="#E6ECF5" stroke={C} strokeWidth={7} />
      </g>
      {Array.from({ length: 22 }).map((_, k) => {
        const x = 80 + ((k * 211) % 920) + Math.sin(f / 10 + k) * 20; const y = 680 + ((f * 4 + k * 83) % 760);
        return <g key={k} transform={`translate(${x} ${y}) rotate(${f * 2 + k * 20})`} opacity={0.9}>
          {[0, 60, 120].map((a) => <path key={a} d="M-18 0 L 18 0" stroke="#fff" strokeWidth={5} strokeLinecap="round" transform={`rotate(${a})`} />)}
        </g>;
      })}
      <Yazi m="SOĞUK + KURU" y={1120} boyut={120} renk="#fff" gecikme={4} />
    </Cekim>
  );
};
const SedefArtar: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame();
  const b = interpolate(f, [0, 26], [0.5, 1.15], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Cekim dur={dur} zoom={0.1} yon={-1} zemin="#1B2A4A">
      <g transform="translate(540 820)">
        <rect x={-420} y={0} width={840} height={110} fill="#F2B9A0" stroke={C} strokeWidth={8} />
        <rect x={-420} y={110} width={840} height={200} fill="#E8A486" stroke={C} strokeWidth={8} />
        {[-240, 0, 240].map((x, k) => (
          <g key={k} transform={`translate(${x} 0) scale(${b})`}>
            <ellipse rx={120} ry={34} fill="#E9F0F7" stroke="#FF7A7A" strokeWidth={10} />
            <ellipse cy={-6} rx={80} ry={18} fill="#fff" />
          </g>
        ))}
      </g>
      <g transform="translate(540 560)"><path d="M0 -90 L 0 60 M -60 0 L 0 70 L 60 0" fill="none" stroke="#FF7A7A" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" transform="rotate(180)" /></g>
      <Kaynak m="Kaynak: National Psoriasis Foundation" y={1270} />
    </Cekim>
  );
};
// 4 — kaşıma
const Kasima: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame();
  const y = Math.sin(f / 1.6) * 60;
  const iz = interpolate(f, [0, 24], [0.2, 1], clamp);
  return (
    <Cekim dur={dur} zoom={0.1}>
      <g transform="translate(540 960)">
        <rect x={-440} y={-60} width={880} height={380} rx={40} fill="#F4C9A6" stroke={C} strokeWidth={8} />
        {[-150, -30, 90].map((x, k) => <path key={k} d={`M${x} -20 L ${x + 40} 260`} stroke="#FF4D5E" strokeWidth={14} strokeLinecap="round" opacity={iz} />)}
        <g transform={`translate(-30 ${-200 + y})`}>
          <rect x={-190} y={-260} width={380} height={230} rx={60} fill="#F4C9A6" stroke={C} strokeWidth={8} />
          {[-120, 0, 120].map((x, k) => <g key={k} transform={`translate(${x - 48} -60)`}><rect x={0} y={0} width={96} height={140} rx={44} fill="#F4C9A6" stroke={C} strokeWidth={8} /><g transform="translate(14 76)"><Tirnak w={68} h={60} tip="normal" sw={5} /></g></g>)}
        </g>
      </g>
      <Yazi m="TAHRİŞ" y={480} boyut={150} renk="#FF4D5E" gecikme={6} kontur="#fff" />
    </Cekim>
  );
};
const Dongu: React.FC<CP> = ({ dur }) => {
  const f = useCurrentFrame(); const g = useYay(0, 10);
  const a = f * 4;
  return (
    <Cekim dur={dur} zoom={0.08} yon={-1}>
      <g transform={`translate(540 860) scale(${g})`}>
        <g transform={`rotate(${a})`}>
          {[0, 180].map((r) => <g key={r} transform={`rotate(${r})`}>
            <path d="M 0 -300 A 300 300 0 0 1 280 108" fill="none" stroke="#FFD84D" strokeWidth={28} strokeLinecap="round" />
            <path d="M 300 50 L 280 140 L 210 80" fill="none" stroke="#FFD84D" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
          </g>)}
        </g>
        <g transform="translate(0 -110)"><rect x={-230} y={-70} width={460} height={110} rx={30} fill="#fff" stroke={C} strokeWidth={7} /><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill={KIRMIZI}>KAŞINTI</text></g>
        <g transform="translate(0 110)"><rect x={-230} y={-70} width={460} height={110} rx={30} fill="#fff" stroke={C} strokeWidth={7} /><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill={RENK.mor}>KAŞIMA</text></g>
      </g>
      <Yazi m="KISIR DÖNGÜ" y={420} boyut={120} renk="#fff" gecikme={4} />
      <Kaynak m="Kaynak: American Academy of Dermatology" y={1290} />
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
  m1c: [[0, cevapC(0), "damga"], [1, Kepek, "whoosh_giris"], [9, Maya, "pop"]],
  m2s: [[0, iddiaC(1), "whoosh_giris"]],
  m2c: [[0, cevapC(1), "damga"], [1, Yetiskin, "whoosh_giris"], [4, Yuzde7, "secim"]],
  m3s: [[0, iddiaC(2), "whoosh_giris"]],
  m3c: [[0, cevapC(2), "damga"], [1, Kis, "whoosh_giris"], [8, SedefArtar, "uyari"]],
  m4s: [[0, iddiaC(3), "whoosh_giris"]],
  m4c: [[0, cevapC(3), "damga"], [1, Kasima, "pop"], [6, Dongu, "secim"]],
  s99: [[0, Final, "bildirim"]],
};
const SONUC_SFX: Record<string, string> = { m1c: "uyari", m2c: "uyari", m3c: "basari", m4c: "uyari" };

// ---------- kelime kelime altyazı ----------
const ANAHTAR = new Set(["dört", "daha.", "bileceksin?", "kuru", "yağlı", "mayayla", "sadece", "çocuklarda", "Yetişkinlerde", "%7'sinde", "kışın", "Soğuk", "kuru", "artırabiliyor.", "Kaşımak", "geçirir.", "tahriş", "artırabilir.", "Yorumlara"]);
const OZEL: Record<string, string> = { "Mit!": KIRMIZI, "Gerçek!": YESIL };
type Jet = { m: string; b: number; e: number; anahtar: boolean };
const JETON: Record<string, [string, number, number][]> = { m2c: [["Mit!", 0, 0], ["Yetişkinlerde", 1, 1], ["de", 2, 2], ["görülür.", 3, 3], ["Bir", 4, 4], ["araştırmada", 5, 5], ["yetişkinlerin", 6, 6], ["yaklaşık", 7, 7], ["%7'sinde", 8, 9], ["bulundu.", 10, 10]] };
const jetonlar = (s: Satir): Jet[] => (JETON[s.k] ?? s.kelimeler.map((w, i) => [w[0], i, i] as [string, number, number])).map(([m, a, z]) => ({ m, b: s.bas + s.kelimeler[a][1], e: s.bas + s.kelimeler[z][2], anahtar: ANAHTAR.has(m) || m in OZEL }));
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
