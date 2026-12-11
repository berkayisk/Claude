// Kapak: MİT mi GERÇEK mi? (bölüm etiketi + konu + 2 düğme)
import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill } from "remotion";
const FONT = "'Baloo 2', sans-serif";
const C = "#2B2140", K = "#FF4D5E", Y = "#2FCB7A", SAR = "#FFD84D";
const T: React.FC<{ m: string; y: number; b: number; r: string; x?: number; rot?: number }> = ({ m, y, b, r, x = 540, rot = 0 }) => (
  <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={b} fill={r} stroke={C} strokeWidth={b / 9} paintOrder="stroke" strokeLinejoin="round">{m}</text>
);
export const Kapak: React.FC<{ bolum?: string; konu?: string }> = ({ bolum = "BÖLÜM 1", konu = "SEDEF & EGZAMA" }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <defs><radialGradient id="g" cx="50%" cy="42%" r="65%"><stop offset="0" stopColor="#4A4196" /><stop offset="1" stopColor="#1F1B3D" /></radialGradient></defs>
      <rect width={1080} height={1920} fill="url(#g)" />
      {[[-20, 180], [20, 900]].map(([a, x], i) => <path key={i} d="M0 0 L -260 1800 L 260 1800 Z" fill="#fff" opacity={0.06} transform={`translate(${x} -60) rotate(${a})`} />)}
      <g transform="translate(540 330) rotate(-3)"><rect x={-260} y={-70} width={520} height={110} rx={55} fill={SAR} stroke={C} strokeWidth={8} /><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={62} fill={C}>{bolum}</text></g>
      <T m="MİT" y={640} b={300} r={K} rot={-4} />
      <T m="mi" y={770} b={110} r="#fff" />
      <T m="GERÇEK" y={1000} b={250} r={Y} rot={-3} />
      <T m="mi?" y={1130} b={110} r="#fff" />
      <g transform="translate(540 1330)"><rect x={-430} y={-90} width={860} height={150} rx={40} fill="#fff" stroke={C} strokeWidth={9} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={78} fill="#481A78">{konu}</text></g>
      <T m="4 İDDİA · KAÇINI BİLECEKSİN?" y={1540} b={60} r={SAR} />
    </svg>
  </AbsoluteFill>
);
