// Mürrisafi şurup videosu: şişe ve 8 bitki (aynı stil)
import React from "react";
import { RENK } from "./cizim";
const C = RENK.cizgi;
const SW = 7;
const FONT = "'Baloo 2', sans-serif";

/** Amber şurup şişesi (merkez alt 0,0); parla 0..1 */
export const Sise: React.FC<{ parla?: number }> = ({ parla = 0 }) => (
  <g>
    {parla > 0 && <ellipse cx={0} cy={-260} rx={260 * (0.8 + 0.2 * parla)} ry={330 * (0.8 + 0.2 * parla)} fill="#FFD27A" opacity={0.35 * parla} />}
    <rect x={-50} y={-560} width={100} height={70} rx={14} fill="#2B2140" />
    <rect x={-58} y={-520} width={116} height={30} rx={8} fill="#3A3150" stroke={C} strokeWidth={5} />
    <path d="M-42 -490 L -42 -440 Q -150 -410 -150 -320 L -150 -30 Q -150 0 -120 0 L 120 0 Q 150 0 150 -30 L 150 -320 Q 150 -410 42 -440 L 42 -490 Z" fill="#B5651D" stroke={C} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-120 -320 L -120 -40" stroke="#E8A35A" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
    {/* etiket */}
    <rect x={-130} y={-330} width={260} height={230} rx={18} fill="#FFF6E9" stroke={C} strokeWidth={5} />
    <path d="M-60 -290 q 60 -40 120 0" fill="none" stroke={RENK.teal} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={-250} r={16} fill="#D9A441" stroke={C} strokeWidth={4} />
    <text y={-185} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RENK.mor}>MÜRRİSAFİ</text>
    <text y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C}>bitkisel şurup</text>
  </g>
);

/** Krem tüpü (merkez 0,0) */
export const KremTupu: React.FC = () => (
  <g transform="rotate(-25)">
    <path d="M-60 -170 L 60 -170 L 75 120 L -75 120 Z" fill="#F7F3FF" stroke={C} strokeWidth={SW} strokeLinejoin="round" />
    <rect x={-80} y={110} width={160} height={30} rx={6} fill="#D8D0EA" stroke={C} strokeWidth={5} />
    <rect x={-35} y={-230} width={70} height={60} rx={10} fill={RENK.teal} stroke={C} strokeWidth={5} />
    <rect x={-45} y={-90} width={90} height={110} rx={10} fill="#CDEFEA" />
  </g>
);

// ---- 8 bitki (merkez 0,0, yaklaşık 200 px) ----
export const Recine: React.FC = () => (
  <g>
    {[[-50, 20, 55], [30, -20, 65], [55, 50, 40]].map(([x, y, r], i) => (
      <g key={i}><path d={`M${x} ${y - r} Q ${x + r} ${y - r * 0.4} ${x + r * 0.8} ${y + r * 0.5} Q ${x} ${y + r} ${x - r * 0.8} ${y + r * 0.5} Q ${x - r} ${y - r * 0.4} ${x} ${y - r} Z`} fill="#D9A441" stroke={C} strokeWidth={SW} />
        <ellipse cx={x - r * 0.3} cy={y - r * 0.3} rx={r * 0.25} ry={r * 0.15} fill="#FFF3C4" opacity={0.8} /></g>
    ))}
  </g>
);
export const ZeytinYaprak: React.FC = () => (
  <g>
    <path d="M-110 90 Q 0 0 110 -90" fill="none" stroke="#6B4F2A" strokeWidth={10} strokeLinecap="round" />
    {[[-60, 50, -40], [-10, 10, 30], [40, -30, -35], [80, -70, 25]].map(([x, y, a], i) => (
      <ellipse key={i} cx={x} cy={y} rx={70} ry={20} fill={i % 2 ? "#8FAF6B" : "#6E8E4E"} stroke={C} strokeWidth={5} transform={`rotate(${a} ${x} ${y})`} />
    ))}
    <ellipse cx={-80} cy={-20} rx={22} ry={28} fill="#3E4A2A" stroke={C} strokeWidth={5} />
  </g>
);
export const Tarcin: React.FC = () => (
  <g>
    {[-30, 10, 50].map((x, i) => (
      <g key={i} transform={`rotate(${-20 + i * 8})`}>
        <rect x={x - 22} y={-110} width={44} height={220} rx={20} fill="#A0522D" stroke={C} strokeWidth={6} />
        <path d={`M${x - 10} -100 Q ${x + 14} -60 ${x - 10} -20 Q ${x + 14} 20 ${x - 10} 60 Q ${x + 14} 90 ${x - 10} 100`} fill="none" stroke="#7A3B1E" strokeWidth={5} />
      </g>
    ))}
  </g>
);
export const CedvarKok: React.FC = () => (
  <g>
    <path d="M-100 0 Q -60 -60 0 -40 Q 60 -70 100 -10 Q 70 50 0 40 Q -60 60 -100 0 Z" fill="#E2A75B" stroke={C} strokeWidth={SW} />
    <path d="M-40 -45 q 10 -50 30 -60 M30 -55 q 20 -40 40 -40" fill="none" stroke="#7BAA5A" strokeWidth={10} strokeLinecap="round" />
    <path d="M-60 0 h40 M10 0 h50" stroke="#C4863E" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Safran: React.FC = () => (
  <g>
    <path d="M0 110 L 0 10" stroke="#5E8A3A" strokeWidth={10} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-45} rx={30} ry={70} fill="#A98BD6" stroke={C} strokeWidth={5} transform={`rotate(${a} 0 0)`} />)}
    {[-20, 0, 20].map((x, i) => <path key={i} d={`M0 0 Q ${x} -30 ${x * 1.6} -70`} fill="none" stroke="#E0421B" strokeWidth={9} strokeLinecap="round" />)}
    <circle r={14} fill="#F4D03F" stroke={C} strokeWidth={4} />
  </g>
);
export const Kakule: React.FC = () => (
  <g>
    {[[-50, 10, -20], [30, -20, 25], [40, 50, -10]].map(([x, y, a], i) => (
      <g key={i} transform={`rotate(${a} ${x} ${y})`}>
        <ellipse cx={x} cy={y} rx={34} ry={60} fill="#9CC46E" stroke={C} strokeWidth={6} />
        <path d={`M${x} ${y - 55} L ${x} ${y + 55} M${x - 18} ${y - 40} Q ${x - 26} ${y} ${x - 18} ${y + 40}`} fill="none" stroke="#6E9A45" strokeWidth={4} />
      </g>
    ))}
  </g>
);
export const Muskat: React.FC = () => (
  <g>
    <ellipse rx={95} ry={80} fill="#8B5A2B" stroke={C} strokeWidth={SW} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-70 + i * 20} -50 q 10 50 0 100`} fill="none" stroke="#6A3F1A" strokeWidth={5} />)}
    <path d="M-60 -70 Q 0 -110 60 -70 Q 70 -20 30 0 Q 0 -40 -30 0 Q -70 -20 -60 -70 Z" fill="#D9442F" stroke={C} strokeWidth={5} opacity={0.9} />
  </g>
);
export const BogaDikeni: React.FC = () => (
  <g>
    <path d="M0 110 L 0 -10 M0 40 L -60 -20 M0 30 L 60 -30" stroke="#7FA7B5" strokeWidth={10} strokeLinecap="round" />
    {[[0, -40], [-70, -40], [70, -50]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        {Array.from({ length: 10 }).map((_, k) => <line key={k} x1={0} y1={0} x2={Math.cos((k * Math.PI) / 5) * 40} y2={Math.sin((k * Math.PI) / 5) * 40} stroke="#5D8FA3" strokeWidth={6} strokeLinecap="round" />)}
        <circle r={24} fill="#8FB8C8" stroke={C} strokeWidth={5} />
      </g>
    ))}
  </g>
);

export const BITKILER: { ad: string; C: React.FC }[] = [
  { ad: "Mürrisafi", C: Recine }, { ad: "Zeytin yaprağı", C: ZeytinYaprak }, { ad: "Seylan tarçını", C: Tarcin }, { ad: "Safran", C: Safran },
  { ad: "Muskat", C: Muskat }, { ad: "Kakule", C: Kakule }, { ad: "Boğa dikeni", C: BogaDikeni }, { ad: "Cedvar", C: CedvarKok },
];

/** Bitki rozeti: daire içinde bitki + alt etiket */
export const BitkiRozet: React.FC<{ i: number; r?: number; etiket?: boolean }> = ({ i, r = 110, etiket = true }) => {
  const B = BITKILER[i];
  return (
    <g>
      <circle r={r} fill="#fff" stroke={C} strokeWidth={6} />
      <g transform={`scale(${r / 150})`}><B.C /></g>
      {etiket && <g transform={`translate(0 ${r + 34})`}><rect x={-r * 1.15} y={-28} width={r * 2.3} height={52} rx={26} fill={RENK.mor} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 0.3} fill="#fff">{B.ad}</text></g>}
    </g>
  );
};

/** Bağırsak ikonu (merkez 0,0) */
export const Bagirsak: React.FC<{ renk?: string }> = ({ renk = "#F2A3A0" }) => (
  <g>
    <path d="M-90 -80 Q -110 -110 -60 -110 L 60 -110 Q 110 -110 90 -60 L 90 70 Q 90 110 50 100" fill="none" stroke={C} strokeWidth={40} strokeLinecap="round" />
    <path d="M-90 -80 Q -110 -110 -60 -110 L 60 -110 Q 110 -110 90 -60 L 90 70 Q 90 110 50 100" fill="none" stroke={renk} strokeWidth={28} strokeLinecap="round" />
    <path d="M-60 -60 Q 40 -70 40 -30 Q 40 0 -40 0 Q -60 30 -20 40 Q 40 50 40 70" fill="none" stroke={C} strokeWidth={34} strokeLinecap="round" />
    <path d="M-60 -60 Q 40 -70 40 -30 Q 40 0 -40 0 Q -60 30 -20 40 Q 40 50 40 70" fill="none" stroke={renk} strokeWidth={22} strokeLinecap="round" />
  </g>
);
export const Kalkan: React.FC<{ renk?: string }> = ({ renk = "#5DADE2" }) => (
  <path d="M0 -100 L 85 -70 Q 90 40 0 105 Q -90 40 -85 -70 Z" fill={renk} stroke={C} strokeWidth={SW} strokeLinejoin="round" />
);
export const Simsek: React.FC = () => (
  <path d="M20 -100 L -50 10 L 0 10 L -20 100 L 60 -20 L 10 -20 Z" fill="#F4D03F" stroke={C} strokeWidth={SW} strokeLinejoin="round" />
);
export const Terazi: React.FC<{ aci: number }> = ({ aci }) => (
  <g>
    <rect x={-10} y={-120} width={20} height={200} fill="#8C84A3" stroke={C} strokeWidth={5} />
    <rect x={-70} y={70} width={140} height={24} rx={10} fill="#8C84A3" stroke={C} strokeWidth={5} />
    <g transform={`translate(0 -120) rotate(${aci})`}>
      <rect x={-160} y={-8} width={320} height={16} rx={8} fill="#B8B0CC" stroke={C} strokeWidth={5} />
      {[-150, 150].map((x) => <g key={x} transform={`translate(${x} 0) rotate(${-aci})`}><path d="M-50 70 L 50 70 L 30 100 L -30 100 Z" fill="#E6E0F0" stroke={C} strokeWidth={5} /><line x1={-40} y1={70} x2={0} y2={0} stroke={C} strokeWidth={3} /><line x1={40} y1={70} x2={0} y2={0} stroke={C} strokeWidth={3} /></g>)}
    </g>
  </g>
);
