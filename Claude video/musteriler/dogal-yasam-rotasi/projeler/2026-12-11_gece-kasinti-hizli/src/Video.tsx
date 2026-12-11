// HIZLI KESİM sürümü: kelime kelime altyazı, alt çekimler (her ~1,5–2,5 sn), anahtar kelimede ani yakınlaşma, ilerleme çubuğu
import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SATIRLAR, FPS, TOPLAM } from "./zaman";
import { RENK, ArkaPlan } from "./cizim";
import { Elif, Kisi, Halka, KaynakKarti } from "./cizim2";
import { Ay, Yildizlar, YataktaElif, Saat24, GunEgrisi, YorumBalonu } from "./cizim3";

const FONT = "'Baloo 2', sans-serif";
const C = RENK.cizgi;
const GECE = "#22204A";
const fr = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
type Satir = { k: string; metin: string; bas: number; sure: number; kelimeler: [string, number, number][] };
const L = SATIRLAR as unknown as Satir[];
const satir = (k: string) => L.find((s) => s.k === k)!;
/** satırdaki i. kelimenin mutlak başlangıç saniyesi */
const kz = (k: string, i: number) => { const s = satir(k); return s.bas + s.kelimeler[Math.min(i, s.kelimeler.length - 1)][1]; };

const useYay = (gecikme = 0, damp = 12, stiff = 160) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - gecikme, fps, config: { damping: damp, stiffness: stiff, mass: 0.6 } });
};

// ---------- çekim kabı: zemin + hızlı giriş (pop) + sürekli kayma ----------
const Cekim: React.FC<{ zemin: string; koyu?: boolean; children: React.ReactNode; zoom?: number; dur: number; yon?: number }> = ({ zemin, koyu, children, zoom = 0.08, dur, yon = 1 }) => {
  const f = useCurrentFrame();
  const giris = interpolate(f, [0, 5], [1.12, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const s = giris * interpolate(f, [0, dur], [1, 1 + zoom], clamp);
  const x = interpolate(f, [0, dur], [0, 30 * yon], clamp);
  return (
    <AbsoluteFill>
      <ArkaPlan renk={zemin} vurgu={koyu ? "#3B3878" : "#FFFFFF"} t={f / 20} koyu={koyu} />
      <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${s})` }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{children}</svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const BuyukYazi: React.FC<{ m: string; y: number; boyut: number; renk?: string; gecikme?: number }> = ({ m, y, boyut, renk = RENK.mor, gecikme = 0 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <text x={540} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={boyut} fill={renk} stroke="#fff" strokeWidth={boyut / 12} paintOrder="stroke">
      {m.split("").map((h, i) => {
        const s = spring({ frame: f - gecikme - i * 1.2, fps, config: { damping: 9, stiffness: 220 } });
        return <tspan key={i} dy={0} opacity={s} style={{ fontSize: boyut * (0.6 + 0.4 * s) }}>{h}</tspan>;
      })}
    </text>
  );
};

// ---------- çekimler ----------
type CP = { dur: number };
const YatakGenis: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame(); return (
  <Cekim zemin={GECE} koyu dur={dur} zoom={0.12}>
    <Yildizlar t={f / 30} /><g transform="translate(820 380)"><Ay t={f / 30} /></g>
    <g transform="translate(560 1050) scale(1.05)"><YataktaElif kasi={Math.sin(f / 1.8)} goz={1} /></g>
  </Cekim>); };
const KolYakin: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame(); return (
  <Cekim zemin={GECE} koyu dur={dur} zoom={0.1} yon={-1}>
    <g transform="translate(260 1500) scale(2.6)"><YataktaElif kasi={Math.sin(f / 1.4)} goz={1} /></g>
  </Cekim>); };
const HayalDegil: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const d = interpolate(f, [2, 8], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) }); const tit = f > 8 && f < 13 ? Math.sin(f * 4) * 10 : 0;
  return (<Cekim zemin={RENK.lila} dur={dur}>
    <g transform={`translate(${540 + tit} 1250) scale(1.3)`}><Elif yuz="saskin" /></g>
    <g transform={`translate(540 520) rotate(-6) scale(${d})`}><rect x={-300} y={-85} width={600} height={160} rx={22} fill="rgba(255,255,255,0.95)" stroke="#2FA36B" strokeWidth={12} /><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill="#2FA36B">HAYAL DEĞİL</text></g>
  </Cekim>); };
const Sayi241: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 18], [0, 241], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (<Cekim zemin={RENK.krem} dur={dur} zoom={0.1}>
    {Array.from({ length: 18 }).map((_, i) => <g key={i} transform={`translate(${150 + (i % 6) * 156} ${900 + Math.floor(i / 6) * 120}) scale(${Math.min(1, Math.max(0, (f - i * 0.5) / 6)) * 0.42})`}><Kisi aktif /></g>)}
    <text x={540} y={640} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={300} fill={RENK.mor} stroke="#fff" strokeWidth={18} paintOrder="stroke">{n}</text>
    <text x={540} y={720} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={C}>KİŞİ</text>
  </Cekim>); };
const Arastirma: React.FC<CP> = ({ dur }) => { const g = useYay(0, 10);
  return (<Cekim zemin={RENK.mavi} dur={dur}>
    <g transform={`translate(540 800) scale(${1.08 * g}) rotate(${(1 - g) * -10})`}><KaynakKarti ust="Acta Derm. Venereol., 2024" alt="241 egzamalı yetişkin" /></g>
  </Cekim>); };
const SaatDilim: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const p = interpolate(f, [2, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (<Cekim zemin={GECE} koyu dur={dur} zoom={0.12}>
    <Yildizlar t={f / 30} />
    <g transform="translate(540 820) scale(1.25)"><Saat24 r={280} vurgu={[20, 24]} p={p} akrep={8 + 14 * p} /></g>
  </Cekim>); };
const Bir: React.FC<CP & { n: string; ad: string; renk: string; zemin: string }> = ({ dur, n, ad, renk, zemin }) => (
  <Cekim zemin={zemin} dur={dur} zoom={0.15}>
    <BuyukYazi m={n} y={900} boyut={520} renk={renk} />
    <BuyukYazi m={ad} y={1130} boyut={130} gecikme={4} />
  </Cekim>);
const Kortizol: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const p = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const k = (s: number) => (s <= 8 ? 0.12 + (0.83 * (1 - Math.cos((Math.PI * s) / 8))) / 2 : 0.12 + (0.83 * (1 + Math.cos((Math.PI * (s - 8)) / 16))) / 2);
  return (<Cekim zemin={RENK.mint} dur={dur}><g transform="translate(130 640) scale(1.05)"><GunEgrisi w={780} h={420} p={p} deger={k} etiket="KORTİZOL" /></g></Cekim>); };
const Fren: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const v = interpolate(f, [2, 24], [1, 0.12], { ...clamp, easing: Easing.in(Easing.quad) });
  return (<Cekim zemin={GECE} koyu dur={dur}>
    <Yildizlar t={f / 30} />
    <g transform="translate(540 820) scale(1.3)">
      <rect x={-330} y={-60} width={660} height={120} rx={60} fill="#fff" stroke={C} strokeWidth={7} />
      <rect x={-320} y={-50} width={640 * v} height={100} rx={50} fill={v > 0.5 ? RENK.teal : "#FF6B6B"} />
      <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={C}>İLTİHAP FRENİ</text>
    </g>
    <BuyukYazi m="GECE ↓" y={1150} boyut={140} renk="#FFF3C4" gecikme={8} />
  </Cekim>); };
const Termometre: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const isi = interpolate(f, [0, 22], [0.1, 1], clamp);
  return (<Cekim zemin={RENK.krem} dur={dur} zoom={0.12}>
    <g transform="translate(540 820) scale(1.6)">
      <rect x={-34} y={-260} width={68} height={360} rx={34} fill="#fff" stroke={C} strokeWidth={8} />
      <rect x={-16} y={60 - 300 * isi} width={32} height={60 + 300 * isi} rx={16} fill="#FF5A5A" />
      <circle cy={130} r={62} fill="#FF5A5A" stroke={C} strokeWidth={8} />
    </g>
  </Cekim>); };
const SicakCilt: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  return (<Cekim zemin="#FFE9DA" dur={dur} zoom={0.1} yon={-1}>
    <g transform="translate(540 900)">
      <rect x={-420} y={0} width={840} height={90} fill="#FF9B7A" stroke={C} strokeWidth={7} />
      <rect x={-420} y={90} width={840} height={200} fill="#F2B9A0" stroke={C} strokeWidth={7} />
      {[-260, -90, 90, 260].map((x, i) => <path key={i} d={`M${x} -20 q 24 -36 0 -72 q -24 -36 0 -72 q 24 -36 0 -72`} fill="none" stroke="#FF6A3A" strokeWidth={12} strokeLinecap="round" transform={`translate(0 ${-((f * 3 + i * 20) % 50)})`} />)}
      {[0, 1, 2, 3].map((i) => <path key={"k" + i} d={`M${-240 + i * 150} -330 l 26 -36 l 26 36 l 26 -36`} fill="none" stroke="#FF2E2E" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={(Math.sin(f / 2 + i) + 1) / 2} />)}
    </g>
  </Cekim>); };
const Yuzde43: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 22], [0, 43], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (<Cekim zemin={GECE} koyu dur={dur} zoom={0.1}>
    <Yildizlar t={f / 30} />
    <g transform="translate(540 820) scale(1.3)"><Halka oran={n / 100} r={240} metin={`%${n}`} renk="#FF6B6B" /></g>
  </Cekim>); };
const UykuKart: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame(); const g = useYay(0, 10);
  return (<Cekim zemin={GECE} koyu dur={dur}>
    <Yildizlar t={f / 30} /><g transform="translate(540 600) scale(1.3)"><Ay t={f / 30} /></g>
    <BuyukYazi m="UYKU SORUNU" y={980} boyut={110} renk="#FFF3C4" />
    <g transform={`translate(540 1150) scale(${g})`}><KaynakKarti ust="Arch. Dermatol. Res., 2025" alt="meta-analiz" /></g>
  </Cekim>); };
const Yorum: React.FC<CP> = ({ dur }) => { const f = useCurrentFrame(); const g = useYay(0, 11);
  const donus = interpolate(f, [dur - 10, dur], [0, 1], clamp);
  return (<Cekim zemin={RENK.lila} dur={dur} zoom={0.04}>
    <g opacity={1 - donus}><g transform={`translate(540 ${840 + (1 - g) * 600}) scale(1.05)`}><YorumBalonu secim={Math.floor(f / 12) % 2} /></g></g>
    <g opacity={donus}><rect width={1080} height={1920} fill={GECE} /><g transform="translate(560 1050) scale(1.05)"><YataktaElif kasi={Math.sin(f / 1.8)} goz={1} /></g></g>
  </Cekim>); };

// satır → [kelime indeksi, çekim, sfx]
const PLAN: Record<string, [number, React.FC<CP>, string][]> = {
  s01: [[0, YatakGenis, "whoosh_giris"], [2, KolYakin, "pop"]],
  s02: [[0, HayalDegil, "damga"]],
  s03: [[0, Sayi241, "whoosh_giris"], [6, Arastirma, "secim"], [8, SaatDilim, "whoosh_giris"]],
  s04: [[0, (p) => <Bir {...p} n="1" ad="KORTİZOL" renk={RENK.mor} zemin={RENK.lila} />, "baslik"], [4, Kortizol, "whoosh_giris"], [6, Fren, "uyari"]],
  s05: [[0, (p) => <Bir {...p} n="2" ad="ISI" renk="#FF6A3A" zemin={RENK.krem} />, "baslik"], [3, Termometre, "whoosh_giris"], [6, SicakCilt, "pop"]],
  s06: [[0, Yuzde43, "secim"], [7, UykuKart, "whoosh_giris"]],
  s07: [[0, Yorum, "bildirim"]],
};

// ---------- kelime kelime altyazı ----------
// gösterim jetonları: [gösterilen yazı, ilk kelime, son kelime]; rakamlar tek jeton
const JETON: Record<string, [string, number, number][]> = {
  s03: [["241", 0, 3], ["kişilik", 4, 4], ["bir", 5, 5], ["araştırmada", 6, 6], ["kaşıntı,", 7, 7], ["akşam", 8, 8], ["20.00 ile", 9, 9], ["gece", 10, 10], ["yarısı", 11, 11], ["arasında", 12, 12], ["zirve", 13, 13], ["yaptı.", 14, 14]],
  s06: [["Ve", 0, 0], ["egzaması", 1, 1], ["olanların", 2, 2], ["yaklaşık", 3, 3], ["%43'ünde", 4, 6], ["uyku", 7, 7], ["sorunu", 8, 8], ["görülüyor.", 9, 9]],
};
const ANAHTAR = new Set(["kaşıntın", "Geceleri", "hayal", "241", "20.00 ile", "gece", "kortizol.", "freni", "ısı.", "ısınıyor,", "%43'ünde", "uyku", "gündüz", "gece"]);
type Jet = { m: string; b: number; e: number; anahtar: boolean };
const jetonlar = (s: Satir): Jet[] => {
  const j = JETON[s.k] ?? s.kelimeler.map((_, i) => [s.kelimeler[i][0], i, i] as [string, number, number]);
  return j.map(([m, a, z]) => ({ m, b: s.bas + s.kelimeler[a][1], e: s.bas + s.kelimeler[z][2], anahtar: ANAHTAR.has(m) }));
};
// 3'lü gruplar (noktalama ya da 3 jeton)
const gruplar = (j: Jet[]) => { const g: Jet[][] = []; let c: Jet[] = []; for (const x of j) { c.push(x); if (c.length >= 3 || /[,.?:!]$/.test(x.m)) { g.push(c); c = []; } } if (c.length) g.push(c); return g; };
const TUM_GRUP = L.flatMap((s) => gruplar(jetonlar(s)));

const Altyazi: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const { fps } = useVideoConfig();
  let gi = 0; TUM_GRUP.forEach((g, i) => { if (t >= g[0].b - 0.06) gi = i; });
  const g = TUM_GRUP[gi]; if (!g) return null;
  const pop = spring({ frame: f - fr(g[0].b - 0.06), fps, config: { damping: 12, stiffness: 260 } });
  return (
    <div style={{ position: "absolute", top: 1300, left: 40, right: 40, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, transform: `scale(${0.85 + 0.15 * pop})` }}>
      {g.map((w, i) => {
        const aktif = t >= w.b - 0.03 && t < w.e + 0.08; const gecti = t >= w.e + 0.08;
        const ws = spring({ frame: f - fr(w.b - 0.03), fps, config: { damping: 10, stiffness: 300 } });
        return (
          <span key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: w.anahtar ? 92 : 74, lineHeight: 1.1, padding: "6px 18px 0", borderRadius: 18,
            color: "#fff", background: aktif ? (w.anahtar ? "#F2994A" : RENK.mor) : "transparent",
            WebkitTextStroke: aktif ? "0px" : `5px ${C}`, paintOrder: "stroke", textShadow: aktif ? "none" : `0 4px 0 ${C}`,
            transform: `scale(${aktif ? 1 + 0.12 * ws : 1}) rotate(${aktif && w.anahtar ? -2 : 0}deg)`, display: "inline-block" }}>{w.m}</span>
        );
      })}
    </div>
  );
};

// anahtar kelimede ani yakınlaşma (tüm kadraj)
const ANAHTAR_ZAMAN = TUM_GRUP.flat().filter((w) => w.anahtar).map((w) => w.b);
const useYumruk = () => {
  const t = useCurrentFrame() / FPS; let v = 0;
  for (const a of ANAHTAR_ZAMAN) { const d = t - a; if (d >= 0 && d < 0.35) v = Math.max(v, 1 - d / 0.35); }
  return 1 + 0.06 * Math.pow(v, 2);
};

export const Video: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const f = useCurrentFrame();
  const yumruk = useYumruk();
  // tüm çekimleri sıraya diz
  const cekimler: { bas: number; C: React.FC<CP>; sfx: string; k: string }[] = [];
  L.forEach((s) => PLAN[s.k].forEach(([wi, Cc, sfx]) => cekimler.push({ bas: wi === 0 ? (s.k === "s01" ? 0 : s.bas - 0.08) : kz(s.k, wi) - 0.06, C: Cc, sfx, k: s.k })));
  return (
    <AbsoluteFill style={{ background: GECE }}>
      <AbsoluteFill style={{ transform: `scale(${yumruk})` }}>
        {cekimler.map((c, i) => {
          const bas = fr(c.bas); const son = i + 1 < cekimler.length ? fr(cekimler[i + 1].bas) : durationInFrames;
          const Cc = c.C;
          return <Sequence key={i} from={bas} durationInFrames={son - bas}><Cc dur={son - bas} /></Sequence>;
        })}
      </AbsoluteFill>
      {cekimler.map((c, i) => <Sequence key={"x" + i} from={Math.max(0, fr(c.bas) - 2)}><Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={0.28} /></Sequence>)}
      {L.map((s) => <Sequence key={"a" + s.k} from={fr(s.bas)}><Audio src={staticFile(`ses/${s.k}.wav`)} /></Sequence>)}
      <Audio src={staticFile("muzik.wav")} volume={0.14} />
      <Altyazi />
      {/* ilerleme çubuğu */}
      <div style={{ position: "absolute", top: 0, left: 0, height: 14, width: `${(f / durationInFrames) * 100}%`, background: "#F2994A" }} />
      <Sequence from={durationInFrames - fr(2.5)}>
        <div style={{ position: "absolute", top: 1560, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#CFC8E8" }}>Bilgilendirme amaçlıdır, tanı ve tedavi yerine geçmez.</div>
      </Sequence>
    </AbsoluteFill>
  );
};
