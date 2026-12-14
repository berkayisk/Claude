import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { FONT } from "./marka";

// youtube-kapak skill'inin bileşeni: YouTube thumbnail (yatay 1920x1080 → 1280x720) ve Reels kapağı (dikey 1080x1920).
// Gerçek kareden kesilmiş kişi + kısa yazı. Düzenler: rakam | kelime | karsi | nesne. Her videoda farklı düzen/renk seç
// (bkz. .claude/skills/youtube-kapak/SKILL.md). Yatayda sağ alt köşe (süre rozeti) önemli bir şey taşımaz.

export type KapakYazi = { metin: string; vurgu?: boolean; renk?: string; boyut?: number };
export type KapakTaraf = { baslik: string; alt?: string; iyi: boolean };
export type KapakProps = {
  oran: "yatay" | "dikey";
  duzen: "rakam" | "kelime" | "karsi" | "nesne";
  kisi: string;               // kesilmiş kişi PNG (dekupe.py)
  arka?: string;              // aynı çekimden tam kare (bulanık zemin için); yoksa düz koyu zemin
  renk: string;               // vurgu rengi
  zeminRenk?: string;         // arka yoksa zemin
  ust?: string;               // küçük üst etiket
  satirlar?: KapakYazi[];     // ana yazı (en fazla 3–4 kelime toplam)
  rakam?: { eski?: string; yeni: string; not?: string; yeniRenk?: string };
  sol?: KapakTaraf; sag?: KapakTaraf;   // karsi düzeni
  nesne?: string;             // nesne düzeni: görsel (gerçek ürün/B-roll karesi)
  emoji?: string;
  kisiYukseklik?: number;     // kişinin piksel yüksekliği (varsayılan: yatay 1120, dikey 1300)
};

const EMOJI = "'Noto Color Emoji', sans-serif";
const KIRMIZI = "#FF3B30", YESIL = "#2BD46A";
const golge = "0 10px 0 rgba(0,0,0,0.9), 0 18px 40px rgba(0,0,0,0.6)";

const Zemin: React.FC<{ p: KapakProps }> = ({ p }) => (
  <>
    {p.arka ? (
      <Img src={p.arka} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(26px) brightness(0.42) saturate(1.1)", transform: "scale(1.12)" }} />
    ) : (
      <AbsoluteFill style={{ background: p.zeminRenk ?? "#101114" }} />
    )}
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${p.oran === "yatay" ? "72% 60%" : "50% 78%"}, ${p.renk}55 0%, transparent 55%)` }} />
    <AbsoluteFill style={{ background: p.oran === "yatay" ? "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0) 75%)" : "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0) 70%)" }} />
  </>
);

const Kisi: React.FC<{ p: KapakProps; x?: number; dikeyH?: number }> = ({ p, x, dikeyH }) => {
  const yat = p.oran === "yatay";
  const h = p.kisiYukseklik ?? (yat ? 1120 : dikeyH ?? 1300);
  const stil: React.CSSProperties = yat
    ? { position: "absolute", bottom: -40, right: x ?? -60, height: h }
    : { position: "absolute", bottom: -40, left: "50%", transform: "translateX(-50%)", height: h };
  return <Img src={p.kisi} style={{ ...stil, filter: `drop-shadow(0 0 3px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 30px 50px rgba(0,0,0,0.7)) drop-shadow(0 0 60px ${p.renk}66)` }} />;
};

const Ust: React.FC<{ p: KapakProps; ortala?: boolean }> = ({ p, ortala }) =>
  p.ust ? (
    <div style={{ display: "inline-block", alignSelf: ortala ? "center" : "flex-start", fontFamily: FONT.metin, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: "#111", background: "#fff", padding: "6px 22px", borderRadius: 10, marginBottom: 18, textTransform: "uppercase" }}>{p.ust}</div>
  ) : null;

const Satirlar: React.FC<{ p: KapakProps; varsayilan: number; ortala?: boolean }> = ({ p, varsayilan, ortala }) => (
  <>
    {(p.satirlar ?? []).map((s, i) => (
      <div key={i} style={{ alignSelf: ortala ? "center" : "flex-start", fontFamily: FONT.baslik, fontSize: s.boyut ?? varsayilan, lineHeight: 1.02, textTransform: "uppercase",
        color: s.vurgu ? "#111" : s.renk ?? "#fff", background: s.vurgu ? (s.renk ?? p.renk) : "transparent", padding: s.vurgu ? "4px 24px 10px" : 0,
        transform: s.vurgu ? "rotate(-2deg)" : undefined, margin: s.vurgu ? "10px 0" : 0, textShadow: s.vurgu ? "none" : golge,
        boxShadow: s.vurgu ? "10px 12px 0 rgba(0,0,0,0.85)" : undefined }}>{s.metin}</div>
    ))}
  </>
);

const Emoji: React.FC<{ p: KapakProps; stil: React.CSSProperties }> = ({ p, stil }) =>
  p.emoji ? <div style={{ position: "absolute", fontFamily: EMOJI, filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.6))", ...stil }}>{p.emoji}</div> : null;

// ---------- düzenler ----------
const Rakam: React.FC<{ p: KapakProps }> = ({ p }) => {
  const yat = p.oran === "yatay";
  const r = p.rakam!;
  return (
    <>
      <Kisi p={p} dikeyH={980} />
      <div style={{ position: "absolute", left: yat ? 90 : 0, right: yat ? undefined : 0, top: yat ? 90 : 240, width: yat ? 1050 : undefined, display: "flex", flexDirection: "column", alignItems: yat ? "flex-start" : "center" }}>
        <Ust p={p} ortala={!yat} />
        {r.eski && (
          <div style={{ position: "relative", fontFamily: FONT.baslik, fontSize: yat ? 190 : 170, color: "#fff", lineHeight: 1, textShadow: golge }}>
            {r.eski}
            <div style={{ position: "absolute", left: -20, right: -20, top: "52%", height: 26, background: KIRMIZI, transform: "rotate(-8deg)", borderRadius: 6, boxShadow: "0 6px 0 rgba(0,0,0,0.7)" }} />
          </div>
        )}
        <div style={{ fontFamily: FONT.baslik, fontSize: yat ? 330 : 300, color: r.yeniRenk ?? p.renk, lineHeight: 1, textShadow: golge, marginTop: 6 }}>{r.yeni}</div>
        {r.not && <div style={{ fontFamily: FONT.baslik, fontSize: yat ? 120 : 120, color: "#fff", background: KIRMIZI, padding: "2px 26px 8px", transform: "rotate(-3deg)", marginTop: 10, boxShadow: "10px 12px 0 rgba(0,0,0,0.85)", textTransform: "uppercase" }}>{r.not}</div>}
      </div>
      <Emoji p={p} stil={yat ? { left: 860, top: 120, fontSize: 170, transform: "rotate(12deg)" } : { right: 70, top: 640, fontSize: 170, transform: "rotate(12deg)" }} />
    </>
  );
};

const Kelime: React.FC<{ p: KapakProps }> = ({ p }) => {
  const yat = p.oran === "yatay";
  return (
    <>
      <Kisi p={p} />
      <div style={{ position: "absolute", left: yat ? 90 : 60, right: yat ? undefined : 60, top: yat ? 0 : 260, bottom: yat ? 0 : undefined, width: yat ? 1100 : undefined, display: "flex", flexDirection: "column", justifyContent: yat ? "center" : undefined }}>
        <Ust p={p} ortala={!yat} />
        <Satirlar p={p} varsayilan={yat ? 210 : 190} ortala={!yat} />
      </div>
      <Emoji p={p} stil={yat ? { left: 960, top: 90, fontSize: 170, transform: "rotate(-10deg)" } : { right: 60, top: 860, fontSize: 170, transform: "rotate(10deg)" }} />
    </>
  );
};

const Taraf: React.FC<{ t: KapakTaraf; yat: boolean }> = ({ t, yat }) => (
  <div style={{ flex: 1, position: "relative", background: t.iyi ? `linear-gradient(180deg, ${YESIL}cc, ${YESIL}33)` : `linear-gradient(180deg, ${KIRMIZI}cc, ${KIRMIZI}33)`,
    display: "flex", flexDirection: "column", alignItems: "center", paddingTop: yat ? 60 : 370 }}>
    <div style={{ width: yat ? 120 : 110, height: yat ? 120 : 110, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: FONT.metin, fontWeight: 800, fontSize: yat ? 90 : 80, color: t.iyi ? YESIL : KIRMIZI, boxShadow: "0 10px 0 rgba(0,0,0,0.6)" }}>{t.iyi ? "✓" : "✗"}</div>
    <div style={{ fontFamily: FONT.baslik, fontSize: yat ? 170 : 130, color: "#fff", textShadow: golge, marginTop: 14, lineHeight: 1, textTransform: "uppercase" }}>{t.baslik}</div>
    {t.alt && <div style={{ fontFamily: FONT.baslik, fontSize: yat ? 80 : 70, color: "#111", background: "#fff", padding: "0 18px 4px", marginTop: 14, textTransform: "uppercase" }}>{t.alt}</div>}
  </div>
);
const Karsi: React.FC<{ p: KapakProps }> = ({ p }) => {
  const yat = p.oran === "yatay";
  return (
    <>
      <AbsoluteFill style={{ display: "flex", flexDirection: "row" }}>
        <Taraf t={p.sol!} yat={yat} />
        <div style={{ width: 14, background: "#fff", boxShadow: "0 0 30px rgba(0,0,0,0.6)" }} />
        <Taraf t={p.sag!} yat={yat} />
      </AbsoluteFill>
      {yat ? <Img src={p.kisi} style={{ position: "absolute", bottom: -40, left: "50%", transform: "translateX(-50%)", height: p.kisiYukseklik ?? 760, filter: "drop-shadow(0 0 3px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 30px 50px rgba(0,0,0,0.7))" }} /> : <Kisi p={p} />}
      {p.ust && <div style={{ position: "absolute", top: yat ? 20 : 270, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Ust p={p} ortala /></div>}
    </>
  );
};

const Nesne: React.FC<{ p: KapakProps }> = ({ p }) => {
  const yat = p.oran === "yatay";
  const kart: React.CSSProperties = yat
    ? { left: 110, top: 330, width: 620, height: 620, transform: "rotate(-5deg)" }
    : { left: 90, top: 720, width: 560, height: 560, transform: "rotate(-5deg)" };
  return (
    <>
      <Kisi p={p} />
      <div style={{ position: "absolute", ...kart, borderRadius: 26, overflow: "hidden", border: "12px solid #fff", boxShadow: "16px 18px 0 rgba(0,0,0,0.8)" }}>
        <Img src={p.nesne!} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <svg style={{ position: "absolute", ...(yat ? { left: 640, top: 210 } : { left: 560, top: 600 }), width: 260, height: 200, overflow: "visible" }} viewBox="0 0 260 200">
        <path d="M20 30 C 120 0, 200 40, 170 150" stroke={p.renk} strokeWidth="22" fill="none" strokeLinecap="round" />
        <path d="M120 130 L 172 175 L 215 115" stroke={p.renk} strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: yat ? 90 : 60, right: yat ? undefined : 60, top: yat ? 70 : 250, display: "flex", flexDirection: "column" }}>
        <Ust p={p} ortala={!yat} />
        <Satirlar p={p} varsayilan={yat ? 150 : 150} ortala={!yat} />
      </div>
    </>
  );
};

export const Kapak: React.FC<KapakProps> = (p) => (
  <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <Zemin p={p} />
    {p.duzen === "rakam" && <Rakam p={p} />}
    {p.duzen === "kelime" && <Kelime p={p} />}
    {p.duzen === "karsi" && <Karsi p={p} />}
    {p.duzen === "nesne" && <Nesne p={p} />}
  </AbsoluteFill>
);
