import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/montserrat/latin-ext-700.css";
import "@fontsource/montserrat/latin-ext-800.css";
import "@fontsource/montserrat/latin-ext-900.css";
import { Olay, REELS } from "./veri";

export const C = { lacivert: "#062B3F", mavi: "#0077B6", sari: "#FFD60A", yesil: "#17C964", beyaz: "#FFFFFF" };
const F = "Montserrat, 'Noto Color Emoji', sans-serif";
const zemin = { sari: C.sari, yesil: C.yesil, beyaz: C.beyaz, mavi: C.mavi };
const yaziR = { sari: C.lacivert, yesil: C.beyaz, beyaz: C.lacivert, mavi: C.beyaz };

// emojiler yazı konturundan etkilenmesin
const emo = (t: string) => t.split(/(\p{Extended_Pictographic}\uFE0F?)/u).map((x, i) => (/\p{Extended_Pictographic}/u.test(x) ? <span key={i} style={{ WebkitTextStroke: "0px transparent", letterSpacing: 0 }}>{x}</span> : x));

const Kutu: React.FC<{ y: number; g: number; o: number; don?: number; children: React.ReactNode }> = ({ y, g, o, don = 0, children }) => (
  // güvenli alan: x 60–950
  <div style={{ position: "absolute", left: 60, width: 890, top: y, display: "flex", justifyContent: "center", opacity: o, transform: `scale(${g}) rotate(${don}deg)`, fontFamily: F }}>{children}</div>
);

const Oge: React.FC<{ o: Olay; son: number }> = ({ o, son: sure }) => {
  const k = useCurrentFrame(); const { fps } = useVideoConfig(); const s = k / fps;
  if (s < o.t || (s >= o.b && o.b < sure - 0.05)) return null;
  const f = k - Math.round(o.t * fps);
  // t=0 olan kanca ilk karede tam görünür (kapak/ilk kare boş kalmasın)
  const yay = o.t === 0 ? 1 : spring({ frame: f, fps, config: { damping: 13, stiffness: 220, mass: 0.6 } });
  const op = Math.min(1, o.t === 0 ? 1 : f / 3) * (o.b >= sure - 0.05 ? 1 : interpolate(s, [o.b - 0.1, o.b], [1, 0], { extrapolateLeft: "clamp" }));
  const g = 0.7 + 0.3 * yay;
  if (o.tip === "kanca") {
    const uz = Math.max(...o.yazi.split("\n").map((x) => x.length));
    const boy = uz > 18 ? 74 : uz > 15 ? 84 : uz > 11 ? 96 : 112;
    return <Kutu y={o.y} g={g} o={op}><div style={{ fontSize: boy, fontWeight: 900, lineHeight: 1.08, color: "#fff", textAlign: "center", whiteSpace: "pre", letterSpacing: -2, WebkitTextStroke: "14px #062B3F", paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,.35)" } as React.CSSProperties}>{emo(o.yazi)}</div></Kutu>;
  }
  if (o.tip === "damga") {
    const r = o.renk ?? "sari"; const gg = 1 + 0.7 * (1 - yay);
    return <Kutu y={o.y} g={gg} o={op} don={-4}><div style={{ fontSize: o.yazi.length > 13 ? 76 : 96, fontWeight: 900, letterSpacing: -1, background: zemin[r], color: yaziR[r], padding: "14px 40px", borderRadius: 22, whiteSpace: "pre", boxShadow: "0 14px 36px rgba(0,0,0,.35)" }}>{o.yazi}</div></Kutu>;
  }
  if (o.tip === "etiket") return <Kutu y={o.y} g={g} o={op}><div style={{ fontSize: 44, fontWeight: 800, background: C.beyaz, color: C.lacivert, padding: "16px 34px", borderRadius: 60, whiteSpace: "pre", boxShadow: "0 10px 26px rgba(0,0,0,.3)" }}>{o.yazi}</div></Kutu>;
  if (o.tip === "altyazi") {
    const m = o.renk === "mavi";
    return <Kutu y={o.y} g={0.9 + 0.1 * yay} o={op}><div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.22, textAlign: "center", background: m ? C.mavi : "rgba(6,43,63,.92)", color: "#fff", padding: "18px 34px", borderRadius: 26, whiteSpace: "pre" }}>{o.yazi}</div></Kutu>;
  }
  if (o.tip === "kurye") {
    const son = o.adimlar.filter((a) => s >= a.t).length;
    const dolu = son <= 1 ? 0 : son === 2 ? interpolate(s, [o.adimlar[1].t, o.adimlar[2].t], [50 * 0.3, 92], { extrapolateRight: "clamp" }) : 100;
    return <Kutu y={o.y} g={1} o={op}><div style={{ width: 820, background: "#fff", borderRadius: 30, padding: "22px 40px 18px", boxShadow: "0 12px 34px rgba(0,0,0,.35)" }}>
      <div style={{ position: "relative", height: 16, background: "#D7E6EE", borderRadius: 8, margin: "26px 20px 22px" }}>
        <div style={{ width: `${dolu}%`, height: 16, borderRadius: 8, background: C.yesil }} />
        <div style={{ position: "absolute", left: `calc(${dolu}% - 34px)`, top: -34, fontSize: 62 }}>🥤</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>{o.adimlar.map((a, i) => <span key={i} style={{ fontSize: 36, fontWeight: 800, color: i < son ? C.lacivert : "#9DB3BF" }}>{a.yazi}</span>)}</div>
    </div></Kutu>;
  }
  if (o.tip === "liste") return <Kutu y={o.y} g={g} o={op}><div style={{ display: "flex", gap: 18 }}>{o.maddeler.map((m, i) => {
    const ok = s >= m.t; const p = spring({ frame: k - Math.round(m.t * fps), fps, config: { damping: 10, stiffness: 240, mass: 0.5 } });
    return <div key={i} style={{ width: 270, background: ok ? C.yesil : "rgba(255,255,255,.94)", color: ok ? "#fff" : C.lacivert, borderRadius: 24, padding: "20px 0", textAlign: "center", fontSize: 42, fontWeight: 800, transform: `scale(${ok ? 0.85 + 0.15 * p : 1})`, boxShadow: "0 10px 26px rgba(0,0,0,.3)" }}>{m.yazi}{ok ? " ✓" : ""}</div>;
  })}</div></Kutu>;
  if (o.tip === "skor") {
    const c = [...o.degisim].reverse().find((d) => s >= d.t); const p = c ? spring({ frame: k - Math.round(c.t * fps), fps, config: { damping: 8, stiffness: 200, mass: 0.5 } }) : 1;
    return <Kutu y={o.y} g={1} o={op}><div style={{ display: "flex", alignItems: "center", background: C.lacivert, borderRadius: 24, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
      <span style={{ color: "#fff", fontSize: 44, fontWeight: 800, padding: "20px 34px" }}>🦈 Köpekbalığı</span>
      <span style={{ background: C.sari, color: C.lacivert, fontSize: 60, fontWeight: 900, width: 120, textAlign: "center", padding: "10px 0" }}><span style={{ display: "inline-block", transform: `scale(${0.4 + 0.6 * p})` }}>{c ? c.skor : 0}</span></span>
    </div></Kutu>;
  }
  if (o.tip === "kart") return <Kutu y={o.y} g={g} o={op}><div style={{ width: 820, background: "rgba(6,43,63,.94)", borderRadius: 34, padding: "26px 40px 30px", boxShadow: "0 14px 36px rgba(0,0,0,.4)", border: `6px solid ${C.sari}` }}>
    <div style={{ fontSize: 52, fontWeight: 900, color: C.sari, marginBottom: 10 }}>{o.ad}</div>
    {o.ozellik.map((m, i) => {
      const p = interpolate(s, [m.t, m.t + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - (1 - x) ** 3 });
      return <div key={i} style={{ opacity: s >= m.t ? 1 : 0.35, marginTop: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 42, fontWeight: 800 }}><span>{m.ad}</span><span>{s >= m.t ? Math.round(m.puan * p) : "?"}</span></div>
        <div style={{ height: 14, background: "rgba(255,255,255,.22)", borderRadius: 7, marginTop: 6 }}><div style={{ width: `${m.puan * p}%`, height: 14, borderRadius: 7, background: m.puan < 50 ? "#FF5A4F" : C.yesil }} /></div>
      </div>;
    })}</div></Kutu>;
  if (o.tip === "sayac") {
    const h = o.hiz; let d = 0;
    for (let i = 0; i < h.length - 1; i++) if (s >= h[i].t) d = interpolate(s, [h[i].t, h[i + 1].t], [h[i].sn, h[i + 1].sn], { extrapolateRight: "clamp" });
    return <Kutu y={o.y} g={g} o={op}><div style={{ display: "flex", alignItems: "center", background: C.lacivert, borderRadius: 24, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
      <span style={{ color: "#fff", fontSize: 44, fontWeight: 800, padding: "20px 34px" }}>{o.ad}</span>
      <span style={{ background: C.sari, color: C.lacivert, fontSize: 54, fontWeight: 900, width: 230, textAlign: "center", padding: "12px 0", fontVariantNumeric: "tabular-nums" }}>{d.toFixed(1).replace(".", ",")} sn</span>
    </div></Kutu>;
  }
  return null;
};

export const ReelK: React.FC<{ id: string }> = ({ id }) => {
  const r = REELS[id]; const k = useCurrentFrame(); const { fps } = useVideoConfig(); const s = k / fps;
  const son = [0, ...r.kesim].filter((c) => s >= c - 0.001).pop()!;
  const zoom = son === 0 ? 1 : interpolate(s - son, [0, 0.25], [1.05, 1], { extrapolateRight: "clamp", easing: (x) => 1 - (1 - x) ** 3 });
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={{ transform: `scale(${zoom})` }}><OffthreadVideo src={staticFile(`${id}.mp4`)} /></AbsoluteFill>
    {r.olaylar.map((o, i) => <Oge key={i} o={o} son={r.sure} />)}
    {r.ses.map((x, i) => <Sequence key={i} from={Math.round(x.t * fps)}><Audio src={staticFile(`sfx/${x.f}.wav`)} volume={x.v ?? 0.5} /></Sequence>)}
  </AbsoluteFill>;
};
