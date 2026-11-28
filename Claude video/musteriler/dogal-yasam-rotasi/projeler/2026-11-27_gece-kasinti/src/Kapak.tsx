import React from "react";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill } from "remotion";
import { RENK, ArkaPlan } from "./cizim";
import { Ay, Yildizlar, YataktaElif, Saat24 } from "./cizim3";
const FONT = "'Baloo 2', sans-serif";
// 1080x1920; yazılar ortadaki 1:1 ızgara kırpımında (y 420–1500)
export const Kapak: React.FC = () => (
  <AbsoluteFill style={{ background: "#22204A" }}>
    <ArkaPlan renk="#22204A" vurgu="#3B3878" t={0.5} koyu />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <Yildizlar t={0.4} />
      <g transform="translate(860 760)"><Ay t={0} r={90} /></g>
      <g transform="translate(250 820) scale(0.42)"><Saat24 r={270} vurgu={[20, 24]} p={1} akrep={22} /></g>
      <g transform="translate(560 1170) scale(0.98)"><YataktaElif kasi={0.6} goz={1} /></g>
    </svg>
    <div style={{ position: "absolute", top: 450, left: 40, right: 40, textAlign: "center", fontFamily: FONT, fontWeight: 800, lineHeight: 1.0 }}>
      <div style={{ fontSize: 90, color: "#FFF3C4", textShadow: "0 6px 0 #22204A" }}>GECE KAŞINTISI</div>
      <div style={{ display: "inline-block", marginTop: 14, background: "#FF6B6B", color: "#fff", fontSize: 76, padding: "10px 34px 0", borderRadius: 30, border: "7px solid #fff", whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,0.25)" }}>NEDEN GECE ARTIYOR?</div>
    </div>
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#fff", border: `6px solid ${RENK.morAcik}`, color: RENK.mor, fontFamily: FONT, fontWeight: 800, fontSize: 52, padding: "8px 36px 0", borderRadius: 999 }}>2 bilimsel sebep</div>
    </div>
  </AbsoluteFill>
);
