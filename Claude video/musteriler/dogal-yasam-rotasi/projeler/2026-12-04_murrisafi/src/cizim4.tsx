// Köpek–egzama videosu çizimleri (aynı stil)
import React from "react";
import { RENK } from "./cizim";
const C = RENK.cizgi;
const SW = 7;

/** Köpek (yan, merkez alt 0,0); kuyruk: sallanma açısı, dil: 0..1 */
export const Kopek: React.FC<{ kuyruk?: number; dil?: number }> = ({ kuyruk = 0, dil = 1 }) => (
  <g>
    {/* kuyruk */}
    <g transform={`translate(-150 -170) rotate(${-30 + kuyruk * 25})`}>
      <path d="M0 0 Q -60 -40 -70 -110" fill="none" stroke={C} strokeWidth={34} strokeLinecap="round" />
      <path d="M0 0 Q -60 -40 -70 -110" fill="none" stroke="#C98B4E" strokeWidth={20} strokeLinecap="round" />
    </g>
    {/* bacaklar */}
    {[-120, -60, 70, 130].map((x, i) => <rect key={i} x={x - 20} y={-90} width={40} height={90} rx={16} fill={i % 2 ? "#B87A40" : "#C98B4E"} stroke={C} strokeWidth={SW} />)}
    {/* gövde */}
    <ellipse cx={0} cy={-150} rx={190} ry={95} fill="#C98B4E" stroke={C} strokeWidth={SW} />
    <ellipse cx={-20} cy={-120} rx={110} ry={45} fill="#E8B985" />
    {/* kafa */}
    <g transform="translate(170 -250)">
      <path d="M-40 -60 Q -95 -40 -80 40 Q -60 60 -40 30 Z" fill="#8A5A2E" stroke={C} strokeWidth={SW} />
      <ellipse cx={10} cy={0} rx={85} ry={78} fill="#C98B4E" stroke={C} strokeWidth={SW} />
      <ellipse cx={70} cy={30} rx={58} ry={40} fill="#E8B985" stroke={C} strokeWidth={SW} />
      <ellipse cx={112} cy={14} rx={16} ry={12} fill={C} />
      <circle cx={20} cy={-18} r={13} fill={C} /><circle cx={24} cy={-22} r={4} fill="#fff" />
      <path d="M55 52 Q 80 62 100 50" fill="none" stroke={C} strokeWidth={6} strokeLinecap="round" />
      {dil > 0 && <path d={`M78 58 q 6 ${30 * dil} 22 ${30 * dil} q 14 0 14 ${-26 * dil}`} fill="#F27A8A" stroke={C} strokeWidth={5} />}
      <path d="M-30 -55 Q -10 -110 30 -75 Z" fill="#8A5A2E" stroke={C} strokeWidth={SW} />
    </g>
  </g>
);

/** Kedi (oturan, merkez alt 0,0) */
export const Kedi: React.FC<{ kuyruk?: number; goz?: number }> = ({ kuyruk = 0, goz = 1 }) => (
  <g>
    <path d={`M80 -40 Q ${170 + kuyruk * 20} -60 ${150 + kuyruk * 30} -170`} fill="none" stroke={C} strokeWidth={32} strokeLinecap="round" />
    <path d={`M80 -40 Q ${170 + kuyruk * 20} -60 ${150 + kuyruk * 30} -170`} fill="none" stroke="#9AA3B5" strokeWidth={18} strokeLinecap="round" />
    <path d="M-110 0 Q -130 -150 -50 -200 L 50 -200 Q 130 -150 110 0 Z" fill="#9AA3B5" stroke={C} strokeWidth={SW} />
    <ellipse cx={0} cy={-80} rx={60} ry={70} fill="#D3D8E2" />
    <g transform="translate(0 -250)">
      <path d="M-85 -20 L -75 -110 L -20 -70 Z M85 -20 L 75 -110 L 20 -70 Z" fill="#9AA3B5" stroke={C} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse rx={95} ry={82} fill="#9AA3B5" stroke={C} strokeWidth={SW} />
      {[-36, 36].map((x) => <ellipse key={x} cx={x} cy={-8} rx={16} ry={20 * goz} fill="#7BC67E" stroke={C} strokeWidth={4} />)}
      {[-36, 36].map((x) => <ellipse key={"p" + x} cx={x} cy={-8} rx={5} ry={16 * goz} fill={C} />)}
      <path d="M-10 22 L 10 22 L 0 34 Z" fill="#F27A8A" />
      <path d="M0 34 q -12 14 -26 6 M0 34 q 12 14 26 6" fill="none" stroke={C} strokeWidth={5} strokeLinecap="round" />
      <path d="M-40 28 L -100 18 M-40 36 L -100 44 M40 28 L 100 18 M40 36 L 100 44" stroke={C} strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

/** Bebek (oturan, merkez alt 0,0); gulus 0..1 */
export const Bebek: React.FC<{ gulus?: number }> = ({ gulus = 1 }) => (
  <g>
    <ellipse cx={0} cy={-80} rx={120} ry={90} fill="#FFD6E0" stroke={C} strokeWidth={SW} />
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 90} cy={-10} rx={55} ry={30} fill="#FFD6E0" stroke={C} strokeWidth={SW} />)}
    <g transform="translate(0 -240)">
      <circle r={100} fill={RENK.ten} stroke={C} strokeWidth={SW} />
      <path d="M-20 -98 q 20 -30 40 0" fill="none" stroke="#6B3E26" strokeWidth={10} strokeLinecap="round" />
      {[-36, 36].map((x) => <circle key={x} cx={x} cy={-6} r={12} fill={C} />)}
      <ellipse cx={-62} cy={26} rx={16} ry={10} fill="#F2A3A0" opacity={0.7} /><ellipse cx={62} cy={26} rx={16} ry={10} fill="#F2A3A0" opacity={0.7} />
      <path d={`M-26 34 Q 0 ${34 + 26 * gulus} 26 34`} fill="none" stroke={C} strokeWidth={7} strokeLinecap="round" />
    </g>
  </g>
);

/** Renkli mikrop (merkez 0,0), tur 0..4 */
export const Mikrop: React.FC<{ tur: number; t: number; r?: number }> = ({ tur, t, r = 22 }) => {
  const renk = ["#7BC67E", "#F2994A", "#5DADE2", "#BB8FCE", "#F4D03F"][tur % 5];
  const d = Math.sin(t * 4 + tur) * 3;
  if (tur % 3 === 0) return <g><ellipse rx={r * 1.5} ry={r * 0.7} fill={renk} stroke={C} strokeWidth={4} transform={`rotate(${t * 40 + tur * 30})`} /></g>;
  if (tur % 3 === 1) return <g>{[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * r * 1.1} cy={i === 1 ? d : -d} r={r * 0.6} fill={renk} stroke={C} strokeWidth={3} />)}</g>;
  return <g><circle r={r} fill={renk} stroke={C} strokeWidth={4} />{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={Math.cos(i) * r} y1={Math.sin(i) * r} x2={Math.cos(i) * (r + 10 + d)} y2={Math.sin(i) * (r + 10 + d)} stroke={C} strokeWidth={4} strokeLinecap="round" />)}</g>;
};

/** Ev kapısı + çerçeve (merkez alt 0,0), acik 0..1 */
export const Kapi: React.FC<{ acik: number }> = ({ acik }) => (
  <g>
    <rect x={-170} y={-520} width={340} height={520} fill="#FFF6E9" stroke={C} strokeWidth={SW} />
    <rect x={-150} y={-500} width={300} height={500} fill="#F7E6CF" />
    <g transform={`translate(-150 0) scale(${1 - 0.75 * acik} 1)`}>
      <rect x={0} y={-500} width={300} height={500} fill="#B97C55" stroke={C} strokeWidth={SW} />
      <rect x={40} y={-450} width={220} height={170} rx={14} fill="#A86B44" stroke={C} strokeWidth={5} />
      <rect x={40} y={-240} width={220} height={190} rx={14} fill="#A86B44" stroke={C} strokeWidth={5} />
      <circle cx={260} cy={-250} r={14} fill="#F4D03F" stroke={C} strokeWidth={4} />
    </g>
  </g>
);

/** Çiftlik ahırı + inek (merkez alt 0,0) */
export const Ahir: React.FC = () => (
  <g>
    <path d="M-260 0 L -260 -280 L 0 -440 L 260 -280 L 260 0 Z" fill="#D9534F" stroke={C} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-300 -260 L 0 -460 L 300 -260" fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-300 -260 L 0 -460 L 300 -260" fill="none" stroke={C} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-100} y={-200} width={200} height={200} fill="#8E3B37" stroke={C} strokeWidth={SW} />
    <path d="M-100 -200 L 100 0 M100 -200 L -100 0" stroke="#fff" strokeWidth={10} />
    <rect x={-40} y={-360} width={80} height={70} fill="#FFF6E9" stroke={C} strokeWidth={5} />
  </g>
);
export const Inek: React.FC = () => (
  <g>
    {[-90, -40, 50, 100].map((x, i) => <rect key={i} x={x - 16} y={-80} width={32} height={80} rx={12} fill="#fff" stroke={C} strokeWidth={6} />)}
    <ellipse cx={0} cy={-130} rx={150} ry={80} fill="#fff" stroke={C} strokeWidth={SW} />
    <path d="M-80 -180 q 40 -20 60 20 q -30 40 -70 10 Z M40 -120 q 40 -10 50 30 q -40 20 -60 -10 Z" fill={C} />
    <g transform="translate(150 -170)">
      <ellipse rx={60} ry={52} fill="#fff" stroke={C} strokeWidth={SW} />
      <ellipse cx={20} cy={30} rx={44} ry={28} fill="#F7B7C3" stroke={C} strokeWidth={5} />
      <circle cx={-10} cy={-10} r={8} fill={C} /><circle cx={25} cy={-14} r={8} fill={C} />
      <path d="M-30 -45 l -20 -26 M30 -48 l 18 -26" stroke={C} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);
