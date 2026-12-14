import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, Easing, staticFile } from "remotion";
import "@fontsource/anton/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/900.css";
import { HaritaPanel, HaritaVeri } from "./HaritaPanel";
import { AboneOl, InstagramEtiketi } from "./AboneOl";
import { EkranKaydi, EkranVeri, ekranDurum, ekranBloklari } from "./EkranKaydi";
import "@fontsource/poppins/800.css";

// Merdiven eğitim dersi şablonu (Etkileşim Sihirbazı) — referans: projeler/2026-12-03_es-ib-0-1
// Sakin ders dili: küçük altyazı, gerektiğinde yan kart (kamera kişiyi karşı tarafa alır), tam ekran animasyon paneli
// (stok görüntü yok), hafif vinyet, sadece giriş/çıkışta yumuşak geçiş, kısık ses efektleri.
// Veri: araclar/ders_plan.py -> src/ders.json. Kaynak video: araclar/derinlik.py çıktısı (2560x1440, arka plan bulanık).

const ANTON = "'Anton', sans-serif";
const INTER = "'Inter', sans-serif";
const SARI = "#FFE600";
const KART = "rgba(12,14,20,0.82)";
const SOLUK = "rgba(255,255,255,0.62)";
const FPS = 30;
const W = 1920, H = 1080;

type Oge = { metin: string; alt?: string; s?: number };
type Olay = { tip: string; s: number; son: number; taraf?: "sag" | "sol"; baslik?: string; alt?: string; ogeler?: Oge[]; [k: string]: any };
export type DersVeri = {
  kod: string; baslik: string; seri: string; video: string; yuz: [number, number];
  etiket?: string; // ders dışı videolar: kod/seri yerine tek etiket
  parcalar: { bas: number; kare: number; tl: number }[];
  altyazi: { m: string; s: number; e: number }[];
  olaylar: Olay[];
  temel: { t: number; mod: string }[];
  kamera: { s: number; e: number; mod: string }[];
  toplamKare: number; muzik?: string; muzikSes?: number;
  jenerikT?: number;
  ekran?: EkranVeri; // telefon ekran kaydı (EkranKaydi.tsx): yan / tam ekran parçalar + oklar // YouTube: jeneriğin videoya gireceği an (kaynak sn); yoksa en başta
  // Sıfırdan Satışa kanal öğeleri (YouTube): Abone Ol butonu + Instagram etiketi
  kanal?: {
    aboneOl?: { s: number; sure: number; x?: number; y?: number; k?: number; o?: number }[];
    instagram?: { s: number; sure: number; kullanici: string; x: number; y: number }[];
  };
};

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const yumusak = Easing.bezier(0.45, 0, 0.2, 1);

// ---------------- kamera ----------------
const MODLAR: Record<string, { z: number; x: number; y: number }> = {
  genis: { z: 1.0, x: 0, y: 0 },
  yakin: { z: 1.17, x: 960, y: 470 },
  kisi_sol: { z: 1.3, x: 600, y: 470 },   // kart sağda
  kisi_sag: { z: 1.3, x: 1320, y: 470 },  // kart solda
};
const donusum = (mod: string, yuz: [number, number]) => {
  const m = MODLAR[mod] ?? MODLAR.genis;
  if (m.z === 1) return { z: 1, tx: 0, ty: 0 };
  const tx = Math.min(0, Math.max(W - m.z * W, m.x - m.z * yuz[0]));
  const ty = Math.min(0, Math.max(H - m.z * H, m.y - m.z * yuz[1]));
  return { z: m.z, tx, ty };
};
const kameraBolumleri = (v: DersVeri) => {
  // temel planlar + kart aralıkları -> [{s, mod}] sıralı
  const sinirlar = new Set<number>([0]);
  v.temel.forEach((x) => sinirlar.add(x.t));
  v.kamera.forEach((x) => { sinirlar.add(x.s); sinirlar.add(x.e); });
  const modAt = (t: number) => {
    const k = v.kamera.find((x) => t >= x.s && t < x.e);
    if (k) return k.mod;
    let m = v.temel[0]?.mod ?? "genis";
    for (const x of v.temel) if (x.t <= t + 1e-6) m = x.mod;
    return m;
  };
  const out: { s: number; mod: string }[] = [];
  [...sinirlar].sort((a, b) => a - b).forEach((s) => {
    const mod = modAt(s + 0.001);
    if (!out.length || out[out.length - 1].mod !== mod) out.push({ s, mod });
  });
  return out;
};

// ---------------- yardımcılar ----------------
const giris = (f: number, s: number, son: number, kare = 12) => {
  const a = spring({ frame: f - s * FPS, fps: FPS, config: { damping: 200, mass: 0.7 }, durationInFrames: kare });
  const b = interpolate(f, [son * FPS - 10, son * FPS], [1, 0], clamp);
  return Math.min(a, b);
};
const ogeGor = (f: number, s?: number) => (s === undefined ? 1 : spring({ frame: f - s * FPS, fps: FPS, config: { damping: 200 }, durationInFrames: 10 }));
const sonAktif = (f: number, ogeler: Oge[]) => {
  let i = -1;
  ogeler.forEach((o, n) => { if (o.s === undefined || f >= o.s * FPS) i = n; });
  return i;
};
const Tik: React.FC<{ boy?: number; renk?: string }> = ({ boy = 30, renk = SARI }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={renk} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#111" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Kart: React.FC<{ o: Olay; f: number; children: React.ReactNode; genislik?: number }> = ({ o, f, children, genislik = 700 }) => {
  const g = giris(f, o.s + 0.25, o.son);
  const sag = o.taraf !== "sol";
  return (
    <div style={{
      position: "absolute", top: "50%", left: sag ? 1110 : 110, width: genislik,
      transform: `translate(${(1 - g) * (sag ? 40 : -40)}px, -50%)`, opacity: g,
      background: KART, borderRadius: 22, padding: "40px 44px 42px 52px", boxShadow: "0 30px 70px rgba(0,0,0,0.35)",
      border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 7, background: SARI }} />
      {children}
    </div>
  );
};
const Baslik: React.FC<{ ust?: string; metin?: string }> = ({ ust, metin }) => (
  <>
    {ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: SARI, textTransform: "uppercase", marginBottom: 8 }}>{ust}</div>}
    {metin && <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.18, color: "#fff", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 22 }}>{metin}</div>}
  </>
);

// ---------------- kart türleri ----------------
const Liste: React.FC<{ o: Olay; f: number; kod: string }> = ({ o, f, kod }) => {
  const og = o.ogeler ?? [];
  const boy = og.length > 6 ? 30 : 34;
  return (
    <Kart o={o} f={f}>
      <Baslik ust={o.alt ?? kod} metin={o.baslik} />
      {og.map((x, i) => {
        const g = ogeGor(f, x.s);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: i ? (og.length > 6 ? 14 : 20) : 0, opacity: g, transform: `translateY(${(1 - g) * 12}px)` }}>
            {o.tikli ? <Tik boy={boy} /> : <div style={{ width: 14, height: 14, borderRadius: 7, background: SARI, flexShrink: 0, margin: "0 8px" }} />}
            <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: boy, color: "#fff", lineHeight: 1.25 }}>{x.metin}</div>
          </div>
        );
      })}
    </Kart>
  );
};

const Merdiven: React.FC<{ o: Olay; f: number; kod: string }> = ({ o, f, kod }) => {
  const og = o.ogeler ?? [];
  const aktif = sonAktif(f, og);
  return (
    <Kart o={o} f={f} genislik={680}>
      <Baslik ust={kod} metin={o.baslik} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 300 }}>
        {og.map((x, i) => {
          const g = ogeGor(f, x.s);
          const ak = i === aktif;
          const yuk = 150 + i * 70;
          return (
            <div key={i} style={{
              width: 178, height: yuk * (0.35 + 0.65 * g), opacity: g, borderRadius: 14, padding: "18px 16px",
              background: ak ? SARI : "rgba(255,255,255,0.10)", transition: "none",
            }}>
              <div style={{ fontFamily: ANTON, fontSize: 30, lineHeight: 1.05, color: ak ? "#111" : "#fff", textTransform: "uppercase" }}>{x.metin}</div>
              <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 19, marginTop: 6, color: ak ? "rgba(0,0,0,0.7)" : SOLUK }}>{x.alt}</div>
            </div>
          );
        })}
      </div>
    </Kart>
  );
};

const Rakam: React.FC<{ o: Olay; f: number; kod: string }> = ({ o, f, kod }) => (
  <Kart o={o} f={f} genislik={620}>
    <Baslik ust={kod} metin={o.baslik} />
    <div style={{ display: "flex", gap: 56 }}>
      {(o.ogeler ?? []).map((x, i) => {
        const g = ogeGor(f, x.s);
        const n = parseInt(x.metin, 10);
        const say = x.s === undefined ? n : Math.round(n * interpolate(f, [x.s * FPS, x.s * FPS + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
        return (
          <div key={i} style={{ opacity: g, transform: `translateY(${(1 - g) * 14}px)` }}>
            <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1, color: SARI }}>{/^\d+$/.test(x.metin.trim()) ? say : x.metin}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: "#fff", textTransform: "uppercase", marginTop: 6 }}>{x.alt}</div>
          </div>
        );
      })}
    </div>
  </Kart>
);

const Akis: React.FC<{ o: Olay; f: number; kod: string }> = ({ o, f, kod }) => {
  const og = o.ogeler ?? [];
  const aktif = sonAktif(f, og);
  return (
    <Kart o={o} f={f} genislik={640}>
      <Baslik ust={kod} metin={o.baslik} />
      {og.map((x, i) => {
        const g = ogeGor(f, x.s);
        const ak = i === aktif;
        return (
          <div key={i} style={{ display: "flex", gap: 22, opacity: g, transform: `translateY(${(1 - g) * 12}px)` }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: 28, background: ak ? SARI : "rgba(255,255,255,0.12)", color: ak ? "#111" : "#fff",
                fontFamily: ANTON, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              {i < og.length - 1 && <div style={{ width: 3, height: 44, background: "rgba(255,255,255,0.18)", marginTop: 6, marginBottom: 6 }} />}
            </div>
            <div style={{ paddingTop: 4 }}>
              <div style={{ fontFamily: ANTON, fontSize: 40, lineHeight: 1, color: ak ? SARI : "#fff", textTransform: "uppercase" }}>{x.metin}</div>
              <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 22, color: SOLUK, marginTop: 6 }}>{x.alt}</div>
            </div>
          </div>
        );
      })}
    </Kart>
  );
};

const Siradaki: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const n = ogeGor(f, o.s + 2.6);
  return (
    <Kart o={o} f={f} genislik={620}>
      <Baslik ust="Sıradaki ders" />
      <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1, color: "#fff" }}>{o.kod2}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 40, color: SARI, marginTop: 10 }}>{o.baslik2}</div>
      <div style={{ height: 1, background: "rgba(255,255,255,0.14)", margin: "28px 0 24px" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: n, transform: `translateY(${(1 - n) * 10}px)` }}>
        <Tik boy={30} /><div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 28, color: "#fff" }}>{o.not}</div>
      </div>
    </Kart>
  );
};

const AltBant: React.FC<{ o: Olay; f: number; v: DersVeri }> = ({ o, f, v }) => {
  const g = giris(f, o.s + 0.6, o.son, 16);
  const cizgi = interpolate(f, [(o.s + 0.6) * FPS, (o.s + 0.6) * FPS + 12], [0, 1], { ...clamp, easing: yumusak });
  return (
    <div style={{ position: "absolute", left: 96, bottom: 150, opacity: g }}>
      <div style={{ display: "flex", gap: 18, alignItems: "stretch" }}>
        <div style={{ width: 6, background: SARI, borderRadius: 3, transform: `scaleY(${cizgi})`, transformOrigin: "bottom" }} />
        <div style={{ transform: `translateX(${(1 - g) * -20}px)` }}>
          <div style={{ fontFamily: ANTON, fontSize: 50, lineHeight: 1.05, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.5)", textTransform: "uppercase" }}>{o.ad}</div>
          {o.unvan && <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 24, color: "#fff", opacity: 0.88, textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>{o.unvan}</div>}
          <div style={{ display: "inline-block", marginTop: 12, background: "rgba(12,14,20,0.78)", borderRadius: 8, padding: "6px 12px",
            fontFamily: INTER, fontWeight: 800, fontSize: 16, letterSpacing: 2.5, color: SARI, textTransform: "uppercase" }}>
            {v.etiket ?? `${v.seri} · ${v.kod} · ${v.baslik}`}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- tam ekran paneller (stok görüntü yerine) ----------------
const PanelYol: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const og = o.ogeler ?? [];
  const aktif = sonAktif(f, og);
  const x0 = o.x0 ?? 420, x1 = o.x1 ?? 1500, y = 600; // 7+ düğümde x0/x1 genişletilir
  const adim = (x1 - x0) / Math.max(1, og.length - 1);
  // çizgi, aktif düğüme kadar dolar (yumuşak)
  const hedefler = og.map((x) => x.s ?? o.s);
  let dol = 0;
  hedefler.forEach((s, i) => { if (i > 0) dol += interpolate(f, [s * FPS - 6, s * FPS + 8], [0, 1], { ...clamp, easing: yumusak }); });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", fontFamily: ANTON, fontSize: 72, color: "#fff", textTransform: "uppercase", letterSpacing: 1 }}>{o.baslik}</div>
      <div style={{ position: "absolute", left: x0, top: y - 2, width: x1 - x0, height: 4, background: "rgba(255,255,255,0.16)", borderRadius: 2 }} />
      <div style={{ position: "absolute", left: x0, top: y - 2, width: adim * dol, height: 4, background: SARI, borderRadius: 2 }} />
      {og.map((x, i) => {
        const g = ogeGor(f, x.s);
        const ak = i <= aktif && g > 0.5;
        const son = i === og.length - 1 && o.sonIkon !== false;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + adim * i - 160, top: y - 46, width: 320, textAlign: "center", opacity: 0.35 + 0.65 * g }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, margin: "0 auto", background: ak ? SARI : "#15181f", border: `3px solid ${ak ? SARI : "rgba(255,255,255,0.25)"}`,
              display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.85 + 0.15 * g})` }}>
              {son ? (
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={ak ? "#111" : "#fff"} strokeWidth="2" strokeLinejoin="round">
                  <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5L12 12l9-4.5M12 12v9" /></svg>
              ) : (
                <span style={{ fontFamily: ANTON, fontSize: 42, color: ak ? "#111" : "#fff" }}>{i + 1}</span>
              )}
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: o.yazi ?? 34, color: ak ? "#fff" : SOLUK, marginTop: 22 }}>{x.metin}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const PanelTelefon: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const t0 = (o.s + 0.3) * FPS;
  const p = (i: number) => interpolate(f, [t0 + i * 5, t0 + i * 5 + 10], [0, 1], { ...clamp, easing: yumusak });
  const anahtarS = (o.ogeler?.[0]?.s ?? o.s + 1) * FPS + 12;
  const acik = interpolate(f, [anahtarS, anahtarS + 8], [0, 1], { ...clamp, easing: yumusak });
  const gri = "rgba(255,255,255,0.14)";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 470, top: 150, width: 390, height: 780, borderRadius: 54, background: "#0b0d12",
        border: "10px solid #23262e", boxShadow: "0 40px 90px rgba(0,0,0,0.5)", overflow: "hidden", transform: `translateY(${(1 - p(0)) * 30}px)`, opacity: p(0) }}>
        <div style={{ width: 120, height: 26, borderRadius: 13, background: "#000", margin: "14px auto 0" }} />
        <div style={{ padding: "26px 26px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, background: `linear-gradient(135deg, ${SARI}, #ff9d00)`, opacity: p(1), transform: `scale(${0.6 + 0.4 * p(1)})` }} />
            <div style={{ display: "flex", gap: 18, opacity: p(2) }}>
              {[0, 1, 2].map((k) => (<div key={k}><div style={{ width: 40, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.5)" }} /><div style={{ width: 52, height: 10, borderRadius: 5, background: gri, marginTop: 8 }} /></div>))}
            </div>
          </div>
          <div style={{ width: 170, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.6)", marginTop: 22, opacity: p(3) }} />
          <div style={{ width: 280, height: 11, borderRadius: 6, background: gri, marginTop: 12, opacity: p(4) }} />
          <div style={{ width: 230, height: 11, borderRadius: 6, background: gri, marginTop: 9, opacity: p(5) }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24, padding: "14px 16px", borderRadius: 14, background: "rgba(255,255,255,0.07)", opacity: p(6) }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 19, color: "#fff" }}>{o.ogeler?.[0]?.metin ?? "Profesyonel hesap"}</div>
            <div style={{ width: 56, height: 32, borderRadius: 16, background: acik > 0.5 ? SARI : "rgba(255,255,255,0.2)", position: "relative" }}>
              <div style={{ position: "absolute", top: 3, left: 3 + 24 * acik, width: 26, height: 26, borderRadius: 13, background: acik > 0.5 ? "#111" : "#fff" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 5, marginTop: 24 }}>
            {[0, 1, 2, 3, 4, 5].map((k) => (<div key={k} style={{ aspectRatio: "1", borderRadius: 4, background: k % 2 ? "rgba(255,255,255,0.10)" : "rgba(255,230,0,0.18)", opacity: p(7 + k * 0.6) }} />))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 980, top: 400, width: 760, opacity: p(1), transform: `translateX(${(1 - p(1)) * 24}px)` }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: SARI, textTransform: "uppercase", marginBottom: 12 }}>Sıfırdan</div>
        <div style={{ fontFamily: ANTON, fontSize: 78, lineHeight: 1.05, color: "#fff", textTransform: "uppercase" }}>{o.baslik}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- altyazı ----------------
const Altyazi: React.FC<{ v: DersVeri; f: number }> = ({ v, f }) => {
  const t = f / FPS;
  const a = v.altyazi.find((x) => t >= x.s - 0.03 && t < x.e + 0.12);
  if (!a) return null;
  const g = interpolate(f, [(a.s - 0.03) * FPS, (a.s - 0.03) * FPS + 4], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", bottom: 46, width: "100%", display: "flex", justifyContent: "center", opacity: g }}>
      <div style={{ maxWidth: 1200, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 33, lineHeight: 1.3, color: "#fff",
        background: "rgba(0,0,0,0.42)", borderRadius: 10, padding: "6px 18px", textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}>{a.m}</div>
    </div>
  );
};

// ---------------- B-roll kutusu ----------------
const BrollKutu: React.FC<{ o: Olay; f: number; g: number }> = ({ o, f, g }) => {
  const sp = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 20, mass: 0.7 } });
  const dikey = o.dikey !== false;
  const kh = dikey ? 900 : 640, kw = dikey ? Math.round(900 * 9 / 16) : Math.round(640 * 16 / 9);
  const sc = (0.9 + 0.1 * sp) * (1 + (f - o.s * FPS) * 0.0004);
  const klip = (stil: React.CSSProperties) => (
    <Sequence from={Math.round(o.s * FPS) - 15} durationInFrames={Math.round((o.son - o.s) * FPS) + 30} layout="none">
      <OffthreadVideo src={staticFile(o.video)} startFrom={Math.round((o.bas ?? 0) * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", ...stil }} />
    </Sequence>
  );
  if (o.tam) {
    // tam ekran ara görüntü (kartlar ve altyazı üstte kalır); dikey kaynakta bulanık dolgu + solda keskin kare
    const z = 1.04 + (f - o.s * FPS) * 0.0005;
    return (
      <AbsoluteFill style={{ opacity: g, background: "#000" }}>
        {dikey ? (
          <>
            <AbsoluteFill style={{ transform: "scale(1.15)" }}>{klip({ filter: "blur(36px) brightness(0.55)" })}</AbsoluteFill>
            <div style={{ position: "absolute", left: 260, top: 70, height: H - 140, width: Math.round((H - 140) * 9 / 16), borderRadius: 22, overflow: "hidden",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)", transform: `scale(${z})` }}>{klip({})}</div>
          </>
        ) : (
          <AbsoluteFill style={{ transform: `scale(${z})` }}>{klip({ objectPosition: o.konum ?? "50% 50%" })}</AbsoluteFill>
        )}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,0.35) 100%)" }} />
      </AbsoluteFill>
    );
  }
  return (
    <>
      <AbsoluteFill style={{ background: `rgba(8,10,14,${0.45 * g})` }} />
      <div style={{ position: "absolute", left: (W - kw) / 2, top: (H - kh) / 2 - 20, width: kw, height: kh, borderRadius: 26, overflow: "hidden",
        opacity: g, transform: `scale(${sc})`, boxShadow: "0 30px 80px rgba(0,0,0,0.6)", border: "3px solid rgba(255,255,255,0.14)" }}>
        <Sequence from={Math.round(o.s * FPS) - 15} durationInFrames={Math.round((o.son - o.s) * FPS) + 30} layout="none">
          <OffthreadVideo src={staticFile(o.video)} startFrom={Math.round((o.bas ?? 0) * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </div>
    </>
  );
};

// ---------------- ana bileşen ----------------
export const Ders: React.FC<{ v: DersVeri; harita?: HaritaVeri }> = ({ v, harita }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const bolumler = React.useMemo(() => kameraBolumleri(v), [v]);

  // kamera
  let i = 0;
  for (let k = 0; k < bolumler.length; k++) if (bolumler[k].s <= t + 1e-6) i = k;
  const simdi = donusum(bolumler[i].mod, v.yuz);
  const onceki = i > 0 ? donusum(bolumler[i - 1].mod, v.yuz) : simdi;
  const e = interpolate(t, [bolumler[i].s, bolumler[i].s + 0.75], [0, 1], { ...clamp, easing: yumusak });
  const drift = 1 + Math.min(0.018, (t - bolumler[i].s) * 0.0012);
  const z = (onceki.z + (simdi.z - onceki.z) * e) * drift;
  const tx = onceki.tx + (simdi.tx - onceki.tx) * e - (drift - 1) * v.yuz[0];
  const ty = onceki.ty + (simdi.ty - onceki.ty) * e - (drift - 1) * v.yuz[1];
  const txc = Math.min(0, Math.max(W - z * W, tx)), tyc = Math.min(0, Math.max(H - z * H, ty));

  // panel (tam ekran) etkinliği
  const panel = v.olaylar.find((o) => o.tip === "panel" && t >= o.s - 0.5 && t < o.son + 0.5);
  const pg = panel ? Math.min(interpolate(f, [panel.s * FPS, panel.s * FPS + 12], [0, 1], clamp), interpolate(f, [panel.son * FPS - 10, panel.son * FPS], [1, 0], clamp)) : 0;
  // B-roll: kutu içinde, bulanık konuşma görüntüsünün önünde
  const broll = v.olaylar.find((o) => o.tip === "broll" && t >= o.s - 0.5 && t < o.son + 0.5);
  const bg = broll ? Math.min(interpolate(f, [broll.s * FPS, broll.s * FPS + 12], [0, 1], { ...clamp, easing: yumusak }), interpolate(f, [broll.son * FPS - 10, broll.son * FPS], [1, 0], { ...clamp, easing: yumusak })) : 0;

  // giriş / çıkış (sakin)
  const son = v.toplamKare;
  const ac = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const kapa = interpolate(f, [son - 26, son - 1], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ek = ekranDurum(v.ekran, t);
  const genelBlur = (1 - ac) * 10 + pg * 18 + bg * 22 + ek.tam * ek.gor * 22;

  return (
    <AbsoluteFill lang="tr" style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: ac * kapa }}>
        <AbsoluteFill style={{ filter: genelBlur > 0.05 ? `blur(${genelBlur}px)` : undefined, transform: `scale(${1 + (1 - ac) * 0.04})` }}>
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${txc}px, ${tyc}px) scale(${z})` }}>
            {v.parcalar.map((p, n) => (
              <Sequence key={n} from={p.tl} durationInFrames={p.kare}>
                <OffthreadVideo src={staticFile(v.video)} startFrom={p.bas} muted style={{ width: W, height: H }} />
              </Sequence>
            ))}
          </AbsoluteFill>
        </AbsoluteFill>
        {/* vinyet */}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)" }} />
        {/* panel karartma */}
        {pg > 0 && <AbsoluteFill style={{ background: `rgba(8,10,14,${0.72 * pg})` }} />}
        {bg > 0 && broll && <BrollKutu o={broll} f={f} g={bg} />}

        {v.olaylar.map((o, n) => {
          if (t < o.s - 0.5 || t > o.son + 0.5) return null;
          const props = { o, f, kod: v.etiket ?? v.kod };
          if (o.tip === "liste") return <Liste key={n} {...props} />;
          if (o.tip === "merdiven") return <Merdiven key={n} {...props} />;
          if (o.tip === "rakam") return <Rakam key={n} {...props} />;
          if (o.tip === "akis") return <Akis key={n} {...props} />;
          if (o.tip === "siradaki") return <Siradaki key={n} o={o} f={f} />;
          if (o.tip === "altbant") return <AltBant key={n} o={o} f={f} v={v} />;
          if (o.tip === "panel") return (
            <AbsoluteFill key={n} style={{ opacity: pg }}>{o.cesit === "harita" && harita ? <HaritaPanel d={harita} o={o} f={f} /> : o.cesit === "telefon" ? <PanelTelefon o={o} f={f} /> : <PanelYol o={o} f={f} />}</AbsoluteFill>
          );
          return null;
        })}
        {v.ekran && <EkranKaydi e={v.ekran} f={f} />}
        <Altyazi v={v} f={f} />
        {(v.kanal?.aboneOl ?? []).map((a, n) => (
          <Sequence key={`ab${n}`} from={Math.round(a.s * FPS)} durationInFrames={Math.round(a.sure * FPS)}>
            <AboneOl foto={staticFile("berkay-isik-profil.png")} sure={Math.round(a.sure * FPS)} x={a.x} y={a.y} k={a.k ?? 0.55} o={a.o ?? 1.2} />
            <Sequence from={40} durationInFrames={20}><Audio src={staticFile("sfx/oge.wav")} volume={0.12} /></Sequence>
          </Sequence>
        ))}
        {(v.kanal?.instagram ?? []).map((a, n) => (
          <Sequence key={`ig${n}`} from={Math.round(a.s * FPS)} durationInFrames={Math.round(a.sure * FPS)}>
            <InstagramEtiketi kullanici={a.kullanici} x={a.x} y={a.y} sure={Math.round(a.sure * FPS)} />
          </Sequence>
        ))}
      </AbsoluteFill>

      {/* ses */}
      <Audio src={staticFile("ses_kurgu.wav")} />
      {v.muzik && <Audio src={staticFile(v.muzik)} volume={(fr) => (v.muzikSes ?? 0.04) * interpolate(fr, [0, 30, son - 45, son], [0, 1, 1, 0], clamp)} />}
      <Sequence from={3} durationInFrames={30}><Audio src={staticFile("sfx/giris.wav")} volume={0.2} /></Sequence>
      <Sequence from={Math.max(0, son - 46)} durationInFrames={46}><Audio src={staticFile("sfx/cikis.wav")} volume={0.12} /></Sequence>
      {v.ekran && ekranBloklari(v.ekran).map((b, n) => (
        <Sequence key={`ek${n}`} from={Math.max(0, Math.round((b.a + 0.05) * FPS))} durationInFrames={30}><Audio src={staticFile("sfx/panel.wav")} volume={0.1} /></Sequence>
      ))}
      {v.olaylar.map((o, n) => {
        if (o.tip === "broll" && o.tam) return null;  // tam ekran ara görüntüde efekt sesi yok
        const kare = Math.round((o.tip === "altbant" ? o.s + 0.6 : o.s + 0.25) * FPS);
        const ses = o.tip === "panel" || o.tip === "broll" ? "sfx/panel.wav" : "sfx/kart.wav";
        return (
          <React.Fragment key={n}>
            <Sequence from={Math.max(0, kare)} durationInFrames={30}><Audio src={staticFile(ses)} volume={o.tip === "panel" ? 0.16 : 0.13} /></Sequence>
            {(o.ogeler ?? []).map((x, k) => x.s !== undefined && x.s > o.s + 0.5 && (
              <Sequence key={k} from={Math.round(x.s * FPS)} durationInFrames={15}><Audio src={staticFile("sfx/oge.wav")} volume={0.08} /></Sequence>
            ))}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Sıfırdan Satışa YouTube sarmalayıcısı: kanal jeneriği (başta) + video + bitiş ekranı (sonda).
// Videonun kendisi kesilmez; jenerik öne, bitiş ekranı arkaya eklenir (kısa crossfade'lerle).
export const KANAL = { jenerik: 58, jenerikGecis: 8, bitis: 284, bitisGecis: 12 };
export const kanalToplamKare = (v: DersVeri) => KANAL.jenerik - KANAL.jenerikGecis + v.toplamKare - KANAL.bitisGecis + KANAL.bitis;
const KanalSolma: React.FC<{ giris?: number; cikis?: number; sure: number; children: React.ReactNode }> = ({ giris = 0, cikis = 0, sure, children }) => {
  const f = useCurrentFrame();
  const a = giris ? interpolate(f, [0, giris], [0, 1], clamp) : 1;
  const b = cikis ? interpolate(f, [sure - cikis, sure], [1, 0], clamp) : 1;
  return <AbsoluteFill style={{ opacity: Math.min(a, b) }}>{children}</AbsoluteFill>;
};
export const KanalVideo: React.FC<{ v: DersVeri; harita?: HaritaVeri }> = ({ v, harita }) => {
  const J = KANAL.jenerik, JG = KANAL.jenerikGecis;
  // jeneriğin girdiği kare (video zamanı); 0 ise en başta
  const T = v.jenerikT ? Math.round(v.jenerikT * FPS) : 0;
  const ikinci = T + J - JG; // videonun devam ettiği kare
  const bitisBas = ikinci + (v.toplamKare - T) - KANAL.bitisGecis;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {T > 0 && <Sequence from={0} durationInFrames={T}><Ders v={v} harita={harita} /></Sequence>}
      <Sequence from={ikinci} durationInFrames={v.toplamKare - T}>
        <Sequence from={-T}><Ders v={v} harita={harita} /></Sequence>
      </Sequence>
      <Sequence from={T} durationInFrames={J}>
        <KanalSolma giris={T > 0 ? 6 : 0} cikis={JG} sure={J}><OffthreadVideo src={staticFile("kanal-jenerigi-2sn.mp4")} /></KanalSolma>
      </Sequence>
      <Sequence from={bitisBas} durationInFrames={KANAL.bitis}>
        <KanalSolma giris={KANAL.bitisGecis} sure={KANAL.bitis}><OffthreadVideo src={staticFile("bitis-ekrani-9sn.mp4")} /></KanalSolma>
      </Sequence>
    </AbsoluteFill>
  );
};
