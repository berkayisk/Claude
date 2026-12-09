import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { RENK, FONT } from "./marka";
import { ThumbSatir } from "./Thumbnail";

// Sıfırdan Satışa dikey Reels kapağı (1080x1920) — YouTube thumbnail'inin (ThumbnailSahne "bulanik") dikey hali.
// Instagram profil ızgarası ortadaki 1080x1440'ı (y 240-1680) gösterir: başlık ve yüz bu alanda.
const EMOJI = "'Noto Color Emoji', sans-serif";
const golge = "10px 12px 0 rgba(0,0,0,0.85)";

export type ReelsKapakProps = { kisi: string; foto: string; satirlar: ThumbSatir[]; ust?: string; emoji?: string; vurgu?: string };

export const ReelsKapak: React.FC<ReelsKapakProps> = ({ kisi, foto, satirlar, ust, emoji, vurgu }) => {
  const v = vurgu ?? RENK.turuncu;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img src={foto} style={{ position: "absolute", height: 1920, left: -900, filter: "blur(14px) brightness(0.8) saturate(1.15)", transform: "scale(1.08)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,10,30,0.78) 0%, rgba(2,10,30,0.45) 40%, rgba(2,10,30,0.1) 65%, rgba(2,10,30,0.55) 100%)" }} />
      <div style={{ position: "absolute", top: 1060, left: -160, width: 1400, height: 130, background: v, transform: "rotate(-10deg)", borderRadius: "40% 10% 60% 15%", opacity: 0.92 }} />
      <Img src={kisi} style={{ position: "absolute", left: 540 - 1200 * 0.5, top: 830, width: 1200, filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.6))" }} />
      {emoji ? <div style={{ position: "absolute", right: 60, top: 980, fontSize: 190, fontFamily: EMOJI, transform: "rotate(12deg)", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.6))" }}>{emoji}</div> : null}
      {ust ? (
        <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: FONT.metin, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: RENK.krem, background: RENK.lacivert, border: `4px solid ${v}`, padding: "8px 30px", borderRadius: 60, boxShadow: "0 8px 20px rgba(0,0,0,0.5)" }}>{ust}</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 400, left: 20, width: 1040, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        {satirlar.map((s, i) => (
          <div key={i} style={{ fontFamily: FONT.baslik, fontSize: s.boyut, lineHeight: 1.14, color: s.renk ?? RENK.krem, background: s.kutu ? v : "transparent", padding: s.kutu ? "16px 30px 2px" : 0, transform: `rotate(${s.egim ?? -3}deg)`, textShadow: s.kutu ? "none" : golge, boxShadow: s.kutu ? golge : "none", WebkitTextStroke: s.kutu ? "0" : "4px black", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{s.metin}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
