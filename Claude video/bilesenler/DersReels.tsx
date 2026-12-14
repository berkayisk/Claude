import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, Easing, staticFile } from "remotion";
import "@fontsource/anton/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";

// Yatay ders / YouTube videosundan dikey Reels (1080x1920). Ders.tsx'in görsel dili: Anton + sarı, koyu kartlar.
// Kamera: zoom yalnız boş anlarda (olay yokken, olaydan 2.5 sn önce değil), seyrek; örten sahnelerin arkasında gizli sert kadraj değişimi.
// Olaylar: kanca (üst başlık), kart (üstte, kamera kişiyi aşağı alır), panel (bulanık ekran önünde yazı),
// broll (bulanık ekran önünde kutu içinde kodla çizilmiş telefon ekranı; stok görüntü yok), rakam, son (kapanış kartı).
// Veri: araclar/reels_plan.py -> src/reels.json. Ses ham (ses_kurgu.wav), sadece parçalar arasında kesilir.

const FPS = 30;
const W = 1080, H = 1920;
const KW = 2560, KH = 1440; // kaynak (derin_1440.mp4)
const ANTON = "'Anton', sans-serif";
const INTER = "'Inter', sans-serif";
const SARI = "#FFE600";
const KART = "rgba(12,14,20,0.86)";
// altyazı her düzende SABİT: Instagram güvenli alanı içinde alt kısım (alttaki açıklama/butonların üstü)
const ALTYAZI_Y = 1330;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const yumusak = Easing.bezier(0.45, 0, 0.2, 1);

type Oge = { metin: string; s?: number };
type Mesaj = { kim: "m" | "b"; metin: string; s: number };
type Olay = { tip: string; s: number; son: number; ust?: string; baslik?: string; buyuk?: string; alt?: string; ekran?: string; satirlar?: string[]; ogeler?: Oge[]; mesajlar?: Mesaj[]; video?: string };
export type ReelVeri = {
  id: string; toplamKare: number;
  parcalar: { bas: number; son: number; kare: number; tl: number }[];
  kelimeler: { m: string; s: number; e: number }[];
  olaylar: Olay[];
  kamera: { s: number; sert: boolean; z: number; dx: number }[];
};
export type ReelsDosya = { yuz: [number, number]; video: string; ses: string; profil: string; reels: ReelVeri[] };

// ---------------- kamera ----------------
const S0 = H / KH; // kaynak yüksekliği ekranı doldurur
type Kam = { z: number; tx: number; ty: number };
const kamHesap = (z: number, dx: number, yuz: [number, number], asagi: boolean): Kam => {
  const s = S0 * z;
  const fx = yuz[0] * (KW / 1920), fy = yuz[1] * (KH / 1080);
  let tx = W / 2 + dx - fx * s;
  let ty = (asagi ? 1010 : 760) - fy * s;
  tx = Math.min(0, Math.max(W - KW * s, tx));
  ty = Math.min(0, Math.max(H - KH * s, ty));
  return { z: s, tx, ty };
};

const giris = (f: number, s: number, son: number, kare = 12) => {
  const a = spring({ frame: f - s * FPS, fps: FPS, config: { damping: 200, mass: 0.7 }, durationInFrames: kare });
  const b = interpolate(f, [son * FPS - 8, son * FPS], [1, 0], clamp);
  return Math.min(a, b);
};
const ogeGor = (f: number, s?: number) => (s === undefined ? 1 : spring({ frame: f - s * FPS, fps: FPS, config: { damping: 18, mass: 0.6 }, durationInFrames: 14 }));

const Tik: React.FC<{ boy?: number }> = ({ boy = 44 }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={SARI} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#111" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// ---------------- kanca ----------------
const Kanca: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const cik = interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", top: 210, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: cik }}>
      {(o.satirlar ?? []).map((s, i) => {
        const g = spring({ frame: f - 2 - i * 6, fps: FPS, config: { damping: 12, mass: 0.6 } });
        const vurgu = i === (o.satirlar!.length - 1);
        return (
          <div key={i} style={{
            fontFamily: ANTON, fontSize: 112, lineHeight: 1.12, color: vurgu ? "#111" : "#fff", textTransform: "uppercase",
            background: vurgu ? SARI : "transparent", padding: vurgu ? "6px 28px 0" : 0, borderRadius: 10,
            transform: `scale(${0.6 + 0.4 * g}) rotate(${vurgu ? -2 : 0}deg)`, opacity: Math.min(1, g * 1.4),
            WebkitTextStroke: vurgu ? "0" : "5px #000", paintOrder: "stroke fill", textShadow: vurgu ? "none" : "0 6px 24px rgba(0,0,0,0.5)",
            boxShadow: vurgu ? "0 14px 40px rgba(0,0,0,0.45)" : "none", whiteSpace: "nowrap",
          }}>{s}</div>
        );
      })}
    </div>
  );
};

// ---------------- kart (üstte) ----------------
const Kart: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const g = giris(f, o.s + 0.15, o.son);
  const og = o.ogeler ?? [];
  return (
    <div style={{ position: "absolute", top: 190, left: 70, width: 940, opacity: g, transform: `translateY(${(1 - g) * -30}px)`,
      background: KART, borderRadius: 30, padding: "38px 46px 40px 58px", boxShadow: "0 30px 70px rgba(0,0,0,0.4)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: SARI }} />
      {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: SARI, textTransform: "uppercase", marginBottom: 10 }}>{o.ust}</div>}
      {o.baslik && <div style={{ fontFamily: ANTON, fontSize: 76, lineHeight: 1.16, color: "#fff", textTransform: "uppercase", marginBottom: og.length ? 22 : 0 }}>{o.baslik}</div>}
      {og.map((x, i) => {
        const gg = ogeGor(f, x.s);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: i ? 18 : 0, opacity: gg, transform: `translateX(${(1 - gg) * -24}px)` }}>
            <Tik boy={50} />
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 46, color: "#fff" }}>{x.metin}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------- rakam ----------------
const Rakam: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const g = giris(f, o.s + 0.15, o.son);
  const p = spring({ frame: f - (o.s + 0.3) * FPS, fps: FPS, config: { damping: 11, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", top: 190, left: 70, width: 940, opacity: g, background: KART, borderRadius: 30, padding: "34px 46px 40px", textAlign: "center", boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}>
      {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: SARI, textTransform: "uppercase" }}>{o.ust}</div>}
      <div style={{ fontFamily: ANTON, fontSize: 170, lineHeight: 1.15, color: SARI, transform: `scale(${0.7 + 0.3 * p})` }}>{o.buyuk}</div>
      {o.alt && <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 48, letterSpacing: 2, color: "#fff", textTransform: "uppercase" }}>{o.alt}</div>}
    </div>
  );
};

// ---------------- panel (bulanık ekran önünde yazı) ----------------
const Panel: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const og = o.ogeler ?? [];
  const p = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 14, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 220 }}>
      {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 5, color: SARI, textTransform: "uppercase", marginBottom: 26, opacity: p }}>{o.ust}</div>}
      {o.buyuk && <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1.12, color: "#fff", textTransform: "uppercase", textAlign: "center", padding: "0 60px", transform: `scale(${0.75 + 0.25 * p})`, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>{o.buyuk}</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 22, width: 860 }}>
        {og.map((x, i) => {
          const g = ogeGor(f, x.s);
          const n = og.length;
          const sonAktif = og.reduce((a, y, k) => (y.s === undefined || f >= y.s * FPS ? k : a), -1);
          const ak = i === sonAktif;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, opacity: g, transform: `translateY(${(1 - g) * 26}px) scale(${ak ? 1.03 : 1})`, transformOrigin: "left center",
              background: ak ? SARI : "rgba(255,255,255,0.10)", borderRadius: 22, padding: n > 4 ? "18px 30px" : "24px 34px" }}>
              <div style={{ width: 64, height: 64, borderRadius: 32, background: ak ? "#111" : SARI, color: ak ? SARI : "#111", fontFamily: ANTON, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
              <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: n > 4 ? 50 : 56, lineHeight: 1.15, color: ak ? "#111" : "#fff" }}>{x.metin}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- B-roll: kodla çizilmiş telefon ekranları ----------------
const Telefon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: 600, height: 1180, borderRadius: 70, background: "#0b0b10", padding: 18, boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 0 0 3px rgba(255,255,255,0.08)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 54, background: "#f4f2ec", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", width: 150, height: 36, borderRadius: 18, background: "#0b0b10" }} />
      {children}
    </div>
  </div>
);
const Cizgi: React.FC<{ w: number; h?: number; r?: string; o?: number }> = ({ w, h = 16, r = "#d9d4c7", o = 1 }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: r, opacity: o }} />
);

const EkranProfil: React.FC<{ t: number; profil: string }> = ({ t, profil }) => {
  const p = (k: number) => interpolate(t, [k * 0.35, k * 0.35 + 0.35], [0, 1], clamp);
  return (
    <div style={{ padding: "84px 34px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: p(0) }}>
        <Img src={profil} style={{ width: 150, height: 150, borderRadius: 75, border: `5px solid ${SARI}`, objectFit: "cover" }} />
        <div style={{ display: "flex", gap: 26 }}>
          {[["128", "gönderi"], ["4,2B", "takipçi"], ["310", "takip"]].map(([a, b], k) => (
            <div key={k} style={{ textAlign: "center" }}><div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 32, color: "#111" }}>{a}</div><div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 20, color: "#777" }}>{b}</div></div>
          ))}
        </div>
      </div>
      <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 30, color: "#111", marginTop: 22, opacity: p(1) }}>Ayşe'nin Atölyesi | El Yapımı Takı</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14, opacity: p(2) }}>
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 24, color: "#333" }}>Kişiye özel gümüş takılar</div>
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 24, color: "#333" }}>3 günde kargoda 📦</div>
        <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, color: "#2a5bd7" }}>Sipariş için linke dokun 👇</div>
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 26, opacity: p(3) }}>
        {["Ürünler", "Yorumlar", "Sipariş", "Kargo"].map((x, k) => (
          <div key={k} style={{ textAlign: "center" }}>
            <div style={{ width: 98, height: 98, borderRadius: 49, border: "4px solid #d9d4c7", background: k % 2 ? "#efe9da" : "#fff6b8" }} />
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 18, color: "#333", marginTop: 6 }}>{x}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 28 }}>
        {Array.from({ length: 9 }, (_, k) => (
          <div key={k} style={{ aspectRatio: "1", borderRadius: 6, background: k % 3 === 0 ? "#ffe98a" : k % 3 === 1 ? "#e6e0d1" : "#d8d1bf", opacity: p(4 + k * 0.3), position: "relative" }}>
            {k < 2 && <div style={{ position: "absolute", top: 8, right: 8, fontSize: 22 }}>📌</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

const EkranSohbet: React.FC<{ f: number; mesajlar: Mesaj[] }> = ({ f, mesajlar }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
    <div style={{ padding: "74px 30px 20px", display: "flex", alignItems: "center", gap: 18, borderBottom: "2px solid #e3ded2", background: "#fff" }}>
      <div style={{ width: 70, height: 70, borderRadius: 35, background: "#e6e0d1" }} />
      <div><div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 28, color: "#111" }}>Yeni müşteri</div><div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 20, color: "#4caf50" }}>çevrimiçi</div></div>
    </div>
    <div style={{ flex: 1, padding: "26px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
      {mesajlar.map((m, k) => {
        const g = spring({ frame: f - m.s * FPS, fps: FPS, config: { damping: 14, mass: 0.5 } });
        if (f < m.s * FPS) return null;
        const ben = m.kim === "b";
        return (
          <div key={k} style={{ alignSelf: ben ? "flex-end" : "flex-start", maxWidth: 420, background: ben ? SARI : "#fff", color: "#111", borderRadius: 26,
            borderBottomRightRadius: ben ? 6 : 26, borderBottomLeftRadius: ben ? 26 : 6, padding: "18px 22px", fontFamily: INTER, fontWeight: 700, fontSize: 28, lineHeight: 1.3,
            boxShadow: "0 6px 16px rgba(0,0,0,0.10)", transform: `scale(${0.7 + 0.3 * g})`, transformOrigin: ben ? "right bottom" : "left bottom", opacity: g }}>{m.metin}</div>
        );
      })}
    </div>
  </div>
);

const EkranHavuz: React.FC<{ t: number }> = ({ t }) => {
  const kisiler = [["Elif K.", "Aldı · 2. sipariş", true], ["Mert A.", "Sordu, almadı", false], ["Zeynep T.", "Aldı", true], ["Burak Y.", "Fiyat sordu", false], ["Selin D.", "Aldı · yorum yaptı", true], ["Can Ö.", "Sepette bıraktı", false]] as const;
  const gonder = interpolate(t, [3.2, 3.7], [0, 1], clamp);
  return (
    <div style={{ padding: "84px 30px 0" }}>
      <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 36, color: "#111" }}>Müşteri havuzu</div>
      <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, color: "#777", marginTop: 4 }}>128 kişi</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
        {kisiler.map(([ad, durum, aldi], k) => {
          const g = interpolate(t, [0.2 + k * 0.28, 0.5 + k * 0.28], [0, 1], clamp);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, background: "#fff", borderRadius: 20, padding: "16px 18px", opacity: g, transform: `translateX(${(1 - g) * 30}px)` }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: aldi ? "#fff1a3" : "#e6e0d1", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 900, fontSize: 26 }}>{ad[0]}</div>
              <div style={{ flex: 1 }}><div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: "#111" }}>{ad}</div><div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 20, color: "#777" }}>{durum}</div></div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 18, padding: "8px 14px", borderRadius: 14, background: aldi ? "#e3f6e5" : "#fdeee2", color: aldi ? "#2e7d32" : "#c25e12" }}>{aldi ? "müşteri" : "aday"}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 26, background: SARI, borderRadius: 22, padding: "20px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 26, color: "#111", opacity: gonder, transform: `translateY(${(1 - gonder) * 30}px)` }}>
        ✉️ "Yeni modeller geldi, ilk sana haber vermek istedim!"
      </div>
    </div>
  );
};

const EkranTakvim: React.FC<{ t: number }> = ({ t }) => {
  const dolu = Math.floor(interpolate(t, [0.3, 5.5], [0, 30], clamp));
  return (
    <div style={{ padding: "90px 34px 0" }}>
      <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 36, color: "#111" }}>İçerik takvimi</div>
      <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, color: "#777", marginTop: 4 }}>{dolu} / 30 gün paylaşıldı</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginTop: 30 }}>
        {Array.from({ length: 30 }, (_, k) => {
          const ok = k < dolu;
          return (
            <div key={k} style={{ aspectRatio: "1", borderRadius: 18, background: ok ? SARI : "#fff", border: "3px solid " + (ok ? SARI : "#e3ded2"), display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: INTER, fontWeight: 900, fontSize: ok ? 34 : 24, color: ok ? "#111" : "#aaa" }}>{ok ? "✓" : k + 1}</div>
          );
        })}
      </div>
    </div>
  );
};

const Broll: React.FC<{ o: Olay; f: number; profil: string }> = ({ o, f, profil }) => {
  const sp = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 16, mass: 0.7 } });
  const cik = interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp);
  const t = f / FPS - o.s;
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: cik }}>
      {o.baslik && <div style={{ position: "absolute", top: 120, fontFamily: ANTON, fontSize: 84, lineHeight: 1.15, color: "#fff", textTransform: "uppercase", textShadow: "0 8px 30px rgba(0,0,0,0.5)", opacity: sp }}>{o.baslik}</div>}
      <div style={{ position: "absolute", top: 250, transform: `translateY(${(1 - sp) * 260}px) scale(${0.86 + 0.06 * sp + t * 0.002}) rotate(${(1 - sp) * 6 - 2}deg)`, transformOrigin: "top center" }}>
        <Telefon>
          {o.ekran === "profil" && <EkranProfil t={t} profil={profil} />}
          {o.ekran === "sohbet" && <EkranSohbet f={f} mesajlar={o.mesajlar ?? []} />}
          {o.ekran === "havuz" && <EkranHavuz t={t} />}
          {o.ekran === "takvim" && <EkranTakvim t={t} />}
        </Telefon>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- kapanış ----------------
const Son: React.FC<{ o: Olay; f: number; profil: string }> = ({ o, f, profil }) => {
  const g = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 13, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", top: 190, left: 70, width: 940, opacity: Math.min(1, g * 1.5), transform: `translateY(${(1 - g) * -40}px)`,
      background: KART, borderRadius: 30, padding: "30px 40px", display: "flex", alignItems: "center", gap: 30, boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}>
      <Img src={profil} style={{ width: 150, height: 150, borderRadius: 75, border: `5px solid ${SARI}`, objectFit: "cover", flexShrink: 0 }} />
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: `32px solid ${SARI}` }} />
          <div style={{ fontFamily: ANTON, fontSize: 66, lineHeight: 1.15, color: "#fff", textTransform: "uppercase" }}>{o.baslik}</div>
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: SARI, marginTop: 4 }}>{o.alt}</div>
      </div>
    </div>
  );
};

// ---------------- altyazı (kelime kelime, Reels stili) ----------------
const Altyazi: React.FC<{ v: ReelVeri; f: number; y: number }> = ({ v, f, y }) => {
  const t = f / FPS;
  const k = v.kelimeler;
  // 3'erli gruplar, cümle sonunda grup kapanır
  const gruplar: { s: number; e: number; w: typeof k }[] = [];
  let cur: typeof k = [];
  k.forEach((w, i) => {
    cur.push(w);
    const son = /[.?!,:]$/.test(w.m) || cur.length >= 3 || i === k.length - 1 || (k[i + 1] && k[i + 1].s - w.e > 0.5);
    if (son) { gruplar.push({ s: cur[0].s, e: cur[cur.length - 1].e, w: cur }); cur = []; }
  });
  const gIdx = gruplar.findIndex((g, i) => t >= g.s - 0.05 && t < (gruplar[i + 1]?.s ?? g.e + 0.4) - 0.05 && t < g.e + 0.6);
  if (gIdx < 0) return null;
  const g = gruplar[gIdx];
  const pop = spring({ frame: f - (g.s - 0.05) * FPS, fps: FPS, config: { damping: 14, mass: 0.4 }, durationInFrames: 8 });
  return (
    <div style={{ position: "absolute", top: y, width: W, display: "flex", justifyContent: "center", padding: "0 130px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 18px", transform: `scale(${0.85 + 0.15 * pop})` }}>
        {g.w.map((w, i) => {
          const ak = t >= w.s - 0.03;
          const metin = w.m.replace(/[.,!?:;"“”]/g, "").toLocaleUpperCase("tr-TR");
          return (
            <span key={i} style={{ fontFamily: INTER, fontWeight: 900, fontSize: 70, lineHeight: 1.12, color: ak ? SARI : "#fff",
              WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 6px 18px rgba(0,0,0,0.5)" }}>{metin}</span>
          );
        })}
      </div>
    </div>
  );
};

// küçük ekran: arka plan (konuşmacı) bulanık, önde kutuda konuşmacı, altında yazı (ust/baslik/ogeler)
const Kucuk: React.FC<{ o: Olay; f: number; kaynak: (tx: number, ty: number, z: number) => React.ReactNode; yuz: [number, number] }> = ({ o, f, kaynak, yuz }) => {
  const g = Math.min(interpolate(f, [o.s * FPS, o.s * FPS + 10], [0, 1], clamp), interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp));
  const sp = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 16, mass: 0.7 } });
  const yuv = (o as any).sekil === "yuvarlak";
  const BW = yuv ? 600 : 620, BH = yuv ? 600 : 700, z = 0.75 * (1 + (f - o.s * FPS) * 0.0003);
  const fx = yuz[0] * (KW / 1920) * z, fy = yuz[1] * (KH / 1080) * z;
  const og = o.ogeler ?? [];
  return (
    <AbsoluteFill style={{ opacity: g }}>
      <div style={{ position: "absolute", left: (W - BW) / 2, top: yuv ? 210 : 170, width: BW, height: BH, borderRadius: yuv ? "50%" : 34, overflow: "hidden", border: `6px solid ${yuv ? SARI : "rgba(255,255,255,0.9)"}`,
        boxShadow: "0 30px 80px rgba(0,0,0,0.55)", transform: `scale(${0.86 + 0.14 * sp})` }}>
        {kaynak(BW / 2 - fx, BH * (yuv ? 0.5 : 0.4) - fy, z)}
      </div>
      <div style={{ position: "absolute", top: yuv ? 850 : 900, left: 70, right: 70, textAlign: "center", transform: `translateY(${(1 - sp) * 30}px)` }}>
        {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: SARI, textTransform: "uppercase", marginBottom: 8 }}>{o.ust}</div>}
        {o.baslik && <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.12, color: "#fff", textTransform: "uppercase", textShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>{o.baslik}</div>}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 22, gap: 16 }}>
          {og.map((x, i) => {
            const gg = ogeGor(f, x.s);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: gg, transform: `translateY(${(1 - gg) * 18}px)`, background: KART, borderRadius: 18, padding: "12px 30px" }}>
                <Tik boy={44} />
                <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 44, color: "#fff" }}>{x.metin}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// yarım ekran: üst yarı yazı (koyu zemin), alt yarı konuşmacı; giriş/çıkışta iki yarı kayar
const Yarim: React.FC<{ o: Olay; f: number; kaynak: (tx: number, ty: number, z: number) => React.ReactNode; yuz: [number, number] }> = ({ o, f, kaynak, yuz }) => {
  const sp = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 18, mass: 0.8 } });
  const cik = interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp);
  const HY = H / 2, z = 1.0;
  const fx = yuz[0] * (KW / 1920) * z, fy = yuz[1] * (KH / 1080) * z;
  const og = o.ogeler ?? [];
  return (
    <AbsoluteFill style={{ opacity: cik }}>
      <div style={{ position: "absolute", left: 0, top: HY, width: W, height: HY, overflow: "hidden", transform: `translateY(${(1 - sp) * HY}px)` }}>
        {kaynak(W / 2 - fx, HY * 0.22 - fy, z)}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: HY, background: "linear-gradient(160deg, #15171d 0%, #0b0c10 100%)", transform: `translateY(${(1 - sp) * -HY}px)`,
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "120px 70px 40px", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: SARI }} />
        {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: SARI, textTransform: "uppercase", marginBottom: 10 }}>{o.ust}</div>}
        {o.baslik && <div style={{ fontFamily: ANTON, fontSize: 100, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", textAlign: "center" }}>{o.baslik}</div>}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginTop: 26, gap: 16 }}>
          {og.map((x, i) => {
            const gg = ogeGor(f, x.s);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, opacity: gg, transform: `translateX(${(1 - gg) * -30}px)` }}>
                <Tik boy={48} />
                <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 48, color: "#fff" }}>{x.metin}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// animasyon B-roll "kâr": konuşmacı yok; iki sütun (satış fiyatı = maliyet + kâr), kâr kısmı büyür, sonunda sonuç satırı
const AnimKar: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const g = Math.min(interpolate(f, [o.s * FPS, o.s * FPS + 10], [0, 1], clamp), interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp));
  const kol: { etiket: string; fiyat: number; maliyet: number; s: number; renk?: string }[] = (o as any).kolonlar ?? [];
  const enb = Math.max(...kol.map((k) => k.fiyat));
  const PX = 470 / enb;
  const sonS = (o as any).sonuc_s as number | undefined;
  const sg = sonS !== undefined ? ogeGor(f, sonS) : 0;
  return (
    <AbsoluteFill style={{ opacity: g, background: "radial-gradient(circle at 50% 35%, #1b1e26 0%, #08090c 75%)" }}>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center" }}>
        {o.ust && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: SARI, textTransform: "uppercase" }}>{o.ust}</div>}
        {o.baslik && <div style={{ fontFamily: ANTON, fontSize: 96, color: "#fff", textTransform: "uppercase" }}>{o.baslik}</div>}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 820, display: "flex", justifyContent: "center", gap: 120, alignItems: "flex-end" }}>
        {kol.map((k, i) => {
          const m = spring({ frame: f - k.s * FPS, fps: FPS, config: { damping: 18, mass: 0.8 } });
          const p = spring({ frame: f - (k.s + 0.6) * FPS, fps: FPS, config: { damping: 14, mass: 0.7 } });
          const kar = k.fiyat - k.maliyet;
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 300 }}>
              <div style={{ fontFamily: ANTON, fontSize: 64, color: k.renk ?? SARI, opacity: p, marginBottom: 10 }}>+{Math.round(kar * p)} ₺</div>
              <div style={{ width: 240, height: kar * PX * p, background: k.renk ?? SARI, borderRadius: "16px 16px 0 0" }} />
              <div style={{ width: 240, height: k.maliyet * PX * m, background: "#3a3f4b", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: "#c9ccd3", opacity: m }}>Maliyet {k.maliyet} ₺</div>
              </div>
              <div style={{ marginTop: 18, fontFamily: INTER, fontWeight: 900, fontSize: 40, color: "#fff", opacity: m, textTransform: "uppercase" }}>{k.etiket}</div>
              <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, color: "#9aa0ab", opacity: m }}>Satış {k.fiyat} ₺</div>
            </div>
          );
        })}
      </div>
      {(o as any).sonuc && <div style={{ position: "absolute", left: 70, right: 70, top: 1205, textAlign: "center", opacity: sg, transform: `scale(${0.85 + 0.15 * sg})`,
        fontFamily: INTER, fontWeight: 900, fontSize: 50, color: "#111", background: SARI, borderRadius: 20, padding: "18px 26px" }}>{(o as any).sonuc}</div>}
    </AbsoluteFill>
  );
};

// tam ekran stok ara görüntü (kartların ALTINDA; kartları kesmez, efekt sesi yok).
// dikey kaynak: tam ekran; yatay kaynak: bulanık dolgu + ortada kare kırpım (konum ile odak)
const Stok: React.FC<{ o: Olay; f: number }> = ({ o, f }) => {
  const g = Math.min(interpolate(f, [o.s * FPS, o.s * FPS + 9], [0, 1], clamp), interpolate(f, [o.son * FPS - 9, o.son * FPS], [1, 0], clamp));
  const z = 1.03 + (f - o.s * FPS) * 0.0005;
  const klip = (stil: React.CSSProperties) => (
    <Sequence from={Math.round(o.s * FPS) - 15} durationInFrames={Math.round((o.son - o.s) * FPS) + 30} layout="none">
      <OffthreadVideo src={staticFile(o.video)} startFrom={Math.round(((o as any).bas ?? 0) * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", ...stil }} />
    </Sequence>
  );
  const dikey = (o as any).dikey !== false;
  if ((o as any).kutu) {
    const sp = spring({ frame: f - o.s * FPS, fps: FPS, config: { damping: 16, mass: 0.7 } });
    return (
      <AbsoluteFill style={{ opacity: g }}>
        <div style={{ position: "absolute", left: 90, top: 660, width: W - 180, height: W - 180, borderRadius: 30, overflow: "hidden", border: "5px solid rgba(255,255,255,0.9)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.55)", transform: `scale(${(0.86 + 0.14 * sp) * z})` }}>
          {klip({ objectPosition: (o as any).konum ?? "50% 50%" })}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ opacity: g, background: "#000" }}>
      {dikey ? <AbsoluteFill style={{ transform: `scale(${z})` }}>{klip({})}</AbsoluteFill> : (
        <>
          <AbsoluteFill style={{ transform: "scale(1.2)" }}>{klip({ filter: "blur(34px) brightness(0.55)" })}</AbsoluteFill>
          <div style={{ position: "absolute", left: 40, top: 620, width: W - 80, height: W - 80, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", transform: `scale(${z})` }}>
            {klip({ objectPosition: (o as any).konum ?? "50% 50%" })}
          </div>
        </>
      )}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------------- ana bileşen ----------------
export const DersReels: React.FC<{ d: ReelsDosya; v: ReelVeri }> = ({ d, v }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const son = v.toplamKare;
  const aktif = (tip: string) => v.olaylar.find((o) => o.tip === tip && t >= o.s - 0.4 && t < o.son + 0.4);
  const kart = v.olaylar.find((o) => ["kart", "rakam", "son", "kanca"].includes(o.tip) && t >= o.s - 0.35 && t < o.son);
  const panel = aktif("panel"), broll = aktif("broll"), kucuk = aktif("kucuk");
  const stokKutu = v.olaylar.find((o) => o.tip === "stok" && (o as any).kutu && t >= o.s - 0.4 && t < o.son + 0.4);
  const bulanik = [panel, broll, kucuk, stokKutu].filter(Boolean).reduce((m, o) => Math.max(m, Math.min(interpolate(f, [o!.s * FPS, o!.s * FPS + 10], [0, 1], clamp), interpolate(f, [o!.son * FPS - 8, o!.son * FPS], [1, 0], clamp))), 0);

  // kamera: o anki ve önceki plan
  const kam = v.kamera;
  let i = 0;
  for (let k = 0; k < kam.length; k++) if (kam[k].s <= t + 1e-6) i = k;
  const asagi = !!kart && kart.tip !== "kanca";
  const hedef = (k: number, a: boolean) => (kart?.tip === "kanca" ? kamHesap(1.0, 0, d.yuz, false) : a ? kamHesap(Math.max(1.12, kam[k].z * 0.92), 0, d.yuz, true) : kamHesap(kam[k].z, kam[k].dx, d.yuz, false));
  const simdi = hedef(i, asagi);
  const onceki = i > 0 ? hedef(i - 1, asagi) : simdi;
  const e = kam[i].sert ? 1 : interpolate(t, [kam[i].s, kam[i].s + 0.7], [0, 1], { ...clamp, easing: yumusak });
  // kart giriş/çıkışında yumuşak geçiş
  const kartGecis = kart && kart.tip !== "kanca" ? interpolate(t, [kart.s - 0.35, kart.s + 0.25], [0, 1], { ...clamp, easing: yumusak }) * interpolate(t, [kart.son - 0.3, kart.son], [1, 0], { ...clamp, easing: yumusak }) : 0;
  const serbest = kamHesap(kam[i].z, kam[i].dx, d.yuz, false), serbestOnce = i > 0 ? kamHesap(kam[i - 1].z, kam[i - 1].dx, d.yuz, false) : serbest;
  const karisik = (a: Kam, b: Kam, x: number): Kam => ({ z: a.z + (b.z - a.z) * x, tx: a.tx + (b.tx - a.tx) * x, ty: a.ty + (b.ty - a.ty) * x });
  const serbestSimdi = karisik(serbestOnce, serbest, e);
  const kartKam = kamHesap(Math.max(1.12, kam[i].z * 0.92), 0, d.yuz, true);
  let c = kart?.tip === "kanca" ? karisik(kamHesap(1.0, 0, d.yuz, false), serbestSimdi, interpolate(t, [kart.son - 0.3, kart.son], [0, 1], clamp)) : karisik(serbestSimdi, kartKam, kartGecis);
  void simdi; void onceki;
  const drift = 1; // sürekli kayan zoom yok (zoom ayrı bir seçenek, başka olayla binmez)
  const z = c.z * drift;
  const tx = Math.min(0, Math.max(W - KW * z, c.tx - (drift - 1) * W / 2));
  const ty = Math.min(0, Math.max(H - KH * z, c.ty - (drift - 1) * H / 2));

  const kaynak = (x: number, y: number, s: number) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: KW, height: KH, transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scale(${s})` }}>
      {v.parcalar.map((p, n) => (
        <Sequence key={n} from={Math.round(p.tl * FPS)} durationInFrames={p.kare} layout="none">
          <OffthreadVideo src={staticFile(d.video)} startFrom={Math.round(p.bas * FPS)} muted style={{ width: KW, height: KH }} />
        </Sequence>
      ))}
    </div>
  );
  const yarim = aktif("yarim"), anim = aktif("anim_kar");
  const altyaziY = ALTYAZI_Y; void yarim; void anim; void kucuk; void broll;

  return (
    <AbsoluteFill lang="tr" style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: bulanik > 0.02 ? `blur(${bulanik * 26}px) brightness(${1 - bulanik * 0.35})` : undefined, transform: bulanik > 0.02 ? `scale(${1 + bulanik * 0.06})` : undefined }}>
        {kaynak(tx, ty, z)}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
      {bulanik > 0.02 && <AbsoluteFill style={{ background: `rgba(8,10,14,${0.45 * bulanik})` }} />}

      {v.olaylar.map((o, n) => o.tip === "stok" && t >= o.s - 0.5 && t <= o.son + 0.5 ? <Stok key={`st${n}`} o={o} f={f} /> : null)}
      {v.olaylar.map((o, n) => {
        if (t < o.s - 0.4 || t > o.son + 0.4) return null;
        if (o.tip === "kanca") return <Kanca key={n} o={o} f={f} />;
        if (o.tip === "kart") return <Kart key={n} o={o} f={f} />;
        if (o.tip === "rakam") return <Rakam key={n} o={o} f={f} />;
        if (o.tip === "son") return <Son key={n} o={o} f={f} profil={staticFile(d.profil)} />;
        if (o.tip === "panel") {
          const g = Math.min(interpolate(f, [o.s * FPS, o.s * FPS + 8], [0, 1], clamp), interpolate(f, [o.son * FPS - 8, o.son * FPS], [1, 0], clamp));
          return <AbsoluteFill key={n} style={{ opacity: g }}><Panel o={o} f={f} /></AbsoluteFill>;
        }
        if (o.tip === "broll") return <Broll key={n} o={o} f={f} profil={staticFile(d.profil)} />;
        if (o.tip === "kucuk") return <Kucuk key={n} o={o} f={f} kaynak={kaynak} yuz={d.yuz} />;
        if (o.tip === "yarim") return <Yarim key={n} o={o} f={f} kaynak={kaynak} yuz={d.yuz} />;
        if (o.tip === "anim_kar") return <AnimKar key={n} o={o} f={f} />;
        return null;
      })}
      <Altyazi v={v} f={f} y={altyaziY} />

      {/* ses: ham, parça parça (birleşimlerde 2 karelik yumuşatma) */}
      {v.parcalar.map((p, n) => (
        <Sequence key={`a${n}`} from={Math.round(p.tl * FPS)} durationInFrames={p.kare}>
          <Audio src={staticFile(d.ses)} startFrom={Math.round(p.bas * FPS)} volume={(fr) => interpolate(fr, [0, 2, p.kare - 2, p.kare], [0, 1, 1, 0], clamp)} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={30}><Audio src={staticFile("sfx/giris.wav")} volume={0.25} /></Sequence>
      {v.olaylar.map((o, n) => {
        if (o.tip === "kanca" || o.tip === "stok") return null;
        const ses = o.tip === "panel" || o.tip === "broll" ? "sfx/panel.wav" : "sfx/kart.wav";
        return (
          <React.Fragment key={`s${n}`}>
            <Sequence from={Math.max(0, Math.round((o.s + 0.1) * FPS))} durationInFrames={30}><Audio src={staticFile(ses)} volume={o.tip === "panel" || o.tip === "broll" ? 0.2 : 0.16} /></Sequence>
            {(o.ogeler ?? []).map((x, k) => x.s !== undefined && x.s > o.s + 0.4 && (
              <Sequence key={k} from={Math.round(x.s * FPS)} durationInFrames={15}><Audio src={staticFile("sfx/oge.wav")} volume={0.12} /></Sequence>
            ))}
          </React.Fragment>
        );
      })}
      {void son}
    </AbsoluteFill>
  );
};
