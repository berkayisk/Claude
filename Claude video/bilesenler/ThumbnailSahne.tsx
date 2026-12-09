import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { RENK, FONT } from "./marka";
import { ThumbSatir } from "./Thumbnail";

// Tek kişilik YouTube thumbnail'i, farklı arka plan + süs seçenekleriyle.
// arka: "lacivert" (kanal kartı), "bulanik" (çekim mekânının bulanık hali), "jenerik" (jenerik renkleri: lacivert→mor)
// sus: "yok" | "noktalar" (yazı altında 1–7) | "merdiven" (7 basamak, tepede paket) | "yol" (7 duraklı yol) | "telefon" (sipariş bildirimleri)
export type SahneProps = {
  kisi: string; foto?: string; satirlar: ThumbSatir[]; ust?: string;
  arka: "lacivert" | "bulanik" | "jenerik"; sus: "yok" | "noktalar" | "merdiven" | "yol" | "telefon"; vurgu?: string;
};
const EMOJI = "'Noto Color Emoji', sans-serif";
const golge = "10px 12px 0 rgba(0,0,0,0.85)";

const Arka: React.FC<{ arka: SahneProps["arka"]; foto?: string }> = ({ arka, foto }) => {
  if (arka === "bulanik" && foto)
    return (
      <AbsoluteFill>
        <Img src={foto} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(12px) brightness(0.85) saturate(1.15)", transform: "scale(1.08)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,10,30,0.62) 0%, rgba(2,10,30,0.35) 45%, rgba(2,10,30,0) 70%)" }} />
      </AbsoluteFill>
    );
  if (arka === "jenerik")
    return (
      <AbsoluteFill style={{ background: `linear-gradient(135deg, ${RENK.jenerikLacivert} 0%, #1b0d63 50%, #5a1678 100%)` }}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 50% at 75% 40%, rgba(230,36,94,0.35) 0%, rgba(230,36,94,0) 70%)" }} />
        <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 30%, transparent 36%)", backgroundSize: "34px 34px", opacity: 0.08 }} />
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 45%, #183463 0%, ${RENK.kartLacivert} 55%, #040b18 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(circle, ${RENK.turuncu} 36%, transparent 40%)`, backgroundSize: "30px 30px", opacity: 0.26, WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, transparent 35%, black 80%)", maskImage: "radial-gradient(ellipse at 50% 50%, transparent 35%, black 80%)" }} />
    </AbsoluteFill>
  );
};

const Noktalar: React.FC<{ v: string }> = ({ v }) => (
  <div style={{ position: "absolute", left: 90, top: 690, display: "flex", alignItems: "center" }}>
    {Array.from({ length: 7 }, (_, i) => (
      <React.Fragment key={i}>
        {i > 0 && <div style={{ width: 34, height: 8, background: i < 7 ? v : RENK.krem, borderRadius: 4 }} />}
        <div style={{ width: i === 6 ? 110 : 84, height: i === 6 ? 110 : 84, borderRadius: "50%", background: i === 6 ? v : RENK.krem, border: `6px solid ${i === 6 ? RENK.krem : v}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.baslik, fontSize: i === 6 ? 62 : 46, color: i === 6 ? RENK.krem : RENK.lacivert, boxShadow: "0 8px 18px rgba(0,0,0,0.5)" }}>{i + 1}</div>
      </React.Fragment>
    ))}
  </div>
);

const Merdiven: React.FC<{ v: string }> = ({ v }) => {
  const g = 100, h = 46, x0 = 40, taban = 1080;
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => {
        const ust = taban - (i + 1) * h - 40;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * g, top: ust, width: g + 2, height: taban - ust }}>
            <div style={{ height: 22, background: v, borderRadius: "6px 6px 0 0" }} />
            <div style={{ height: "100%", background: i % 2 ? "#0e2a55" : "#12336a", borderLeft: "3px solid rgba(0,0,0,0.35)", display: "flex", justifyContent: "center", paddingTop: 6 }}>
              <span style={{ fontFamily: FONT.baslik, fontSize: 50, color: RENK.krem, textShadow: "3px 3px 0 rgba(0,0,0,0.6)" }}>{i + 1}</span>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: x0 + 6 * g - 18, top: taban - 7 * h - 40 - 112, fontSize: 110, fontFamily: EMOJI, transform: "rotate(-8deg)", filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.6))" }}>📦</div>
    </>
  );
};

const Yol: React.FC<{ v: string }> = ({ v }) => {
  const n = [[90, 1000], [200, 925], [320, 975], [430, 890], [520, 815], [630, 845], [735, 735]];
  const d = n.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : (() => { const q = n[i - 1]; const mx = (q[0] + p[0]) / 2; return `C ${mx} ${q[1]}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`; })())).join(" ");
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={22} strokeLinecap="round" transform="translate(6,8)" />
        <path d={d} fill="none" stroke={RENK.krem} strokeWidth={14} strokeLinecap="round" strokeDasharray="2 30" />
      </svg>
      {n.map(([x, y], i) => {
        const r = i === 6 ? 62 : 44;
        return (
          <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: i === 6 ? v : RENK.krem, border: `6px solid ${i === 6 ? RENK.krem : v}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.baslik, fontSize: i === 6 ? 64 : 48, color: i === 6 ? RENK.krem : RENK.lacivert, boxShadow: "0 8px 18px rgba(0,0,0,0.55)" }}>{i + 1}</div>
        );
      })}
      <div style={{ position: "absolute", left: 790, top: 600, fontSize: 110, fontFamily: EMOJI, transform: "rotate(10deg)", filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.6))" }}>📦</div>
    </AbsoluteFill>
  );
};

const Telefon: React.FC<{ v: string }> = ({ v }) => {
  const bild = [
    { e: "🛍️", m: "Yeni sipariş!", a: "2 adet · Kapıda ödeme" },
    { e: "💬", m: "Fiyatı ne kadar?", a: "Yeni mesaj" },
    { e: "✅", m: "Sipariş onaylandı", a: "Kargoya hazır" },
  ];
  return (
    <div style={{ position: "absolute", left: 110, top: 690, width: 440, height: 640, borderRadius: 54, background: "#0a0a0f", padding: 14, transform: "rotate(-9deg)", boxShadow: "18px 22px 0 rgba(0,0,0,0.55)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 42, background: "linear-gradient(180deg, #f6f3ea 0%, #e9e4d6 100%)", padding: "54px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
        {bild.map((b, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 20, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", boxShadow: "0 6px 14px rgba(0,0,0,0.18)", borderLeft: i === 0 ? `8px solid ${v}` : "8px solid transparent" }}>
            <span style={{ fontSize: 40, fontFamily: EMOJI }}>{b.e}</span>
            <div>
              <div style={{ fontFamily: FONT.metin, fontWeight: 800, fontSize: 27, color: "#111", whiteSpace: "nowrap" }}>{b.m}</div>
              <div style={{ fontFamily: FONT.metin, fontWeight: 600, fontSize: 19, color: "#666", whiteSpace: "nowrap" }}>{b.a}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ThumbnailSahne: React.FC<SahneProps> = ({ kisi, foto, satirlar, ust, arka, sus, vurgu }) => {
  const v = vurgu ?? RENK.turuncu;
  const fircali = arka === "lacivert";
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Arka arka={arka} foto={foto} />
      {fircali && (
        <>
          <div style={{ position: "absolute", top: 90, left: 1150, width: 900, height: 90, background: v, transform: "rotate(-12deg)", borderRadius: "40% 10% 60% 15%", opacity: 0.92 }} />
          {sus === "yok" && <div style={{ position: "absolute", top: 760, left: -160, width: 1150, height: 120, background: v, transform: "rotate(-10deg)", borderRadius: "40% 10% 60% 15%", opacity: 0.92 }} />}
        </>
      )}
      {sus === "telefon" && <Telefon v={v} />}
      <Img src={kisi} style={{ position: "absolute", right: -90, top: 70, height: 1180, filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.6))" }} />
      {sus === "noktalar" && <Noktalar v={v} />}
      {sus === "merdiven" && <Merdiven v={v} />}
      {sus === "yol" && <Yol v={v} />}
      {ust ? (
        <div style={{ position: "absolute", top: 56, left: 70 }}>
          <div style={{ fontFamily: FONT.metin, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: RENK.krem, background: RENK.lacivert, border: `4px solid ${v}`, padding: "8px 30px", borderRadius: 60, boxShadow: "0 8px 20px rgba(0,0,0,0.5)" }}>{ust}</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 170, left: 40, width: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        {satirlar.map((s, i) => (
          <div key={i} style={{ fontFamily: FONT.baslik, fontSize: s.boyut, lineHeight: 1.14, color: s.renk ?? RENK.krem, background: s.kutu ? v : "transparent", padding: s.kutu ? "16px 30px 2px" : 0, transform: `rotate(${s.egim ?? -3}deg)`, textShadow: s.kutu ? "none" : golge, boxShadow: s.kutu ? golge : "none", WebkitTextStroke: s.kutu ? "0" : "4px black", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{s.metin}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
