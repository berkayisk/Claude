import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, Easing } from "remotion";

// Ders içinde telefon ekran kaydı (dikey, 1170x2532 koordinatları).
// Parçalar ders zamanına (a..b) bağlanır, kaynak kayıttan x..y aralığını oynatır (hız = (y-x)/(b-a); statik ekranlarda fark edilmez).
// mod "yan": kişi solda, telefon sağda (konuşurken). mod "tam": kişi bulanık, telefon ortada büyük (sessiz anlar).
// Oklar: ders zamanı s..son, hedef nokta kayıt koordinatında (x, y), "yon" okun gövdesinin hangi tarafta durduğu.
export type EkranParca = { a: number; b: number; video: string; x: number; y: number; mod: "yan" | "tam" };
export type EkranOk = { s: number; son: number; x: number; y: number; yon?: "sag" | "sol" | "ust" | "alt" };
export type EkranVeri = { parcalar: EkranParca[]; oklar?: EkranOk[]; kayitW?: number; kayitH?: number };

const FPS = 30;
const SARI = "#FFE600";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const yumusak = Easing.bezier(0.45, 0, 0.2, 1);
const GIR = 0.45, CIK = 0.4; // blok giriş/çıkış (sn)

// ardışık parçalar tek blok: telefon çerçevesi blok boyunca kalır
export const ekranBloklari = (e: EkranVeri) => {
  const p = [...e.parcalar].sort((m, n) => m.a - n.a);
  const out: { a: number; b: number; parcalar: EkranParca[] }[] = [];
  p.forEach((x) => {
    const son = out[out.length - 1];
    if (son && x.a - son.b < 0.05) { son.b = x.b; son.parcalar.push(x); }
    else out.push({ a: x.a, b: x.b, parcalar: [x] });
  });
  return out;
};

// tam ekran ağırlığı (0 yan, 1 tam) ve blok görünürlüğü
export const ekranDurum = (e: EkranVeri | undefined, t: number) => {
  if (!e) return { gor: 0, tam: 0 };
  let gor = 0;
  for (const b of ekranBloklari(e)) {
    const g = Math.min(interpolate(t, [b.a - 0.05, b.a - 0.05 + GIR], [0, 1], { ...clamp, easing: yumusak }), interpolate(t, [b.b, b.b + CIK], [1, 0], { ...clamp, easing: yumusak }));
    gor = Math.max(gor, g);
  }
  let tam = 0;
  e.parcalar.filter((x) => x.mod === "tam").forEach((x) => {
    tam = Math.max(tam, Math.min(interpolate(t, [x.a - 0.3, x.a + 0.3], [0, 1], { ...clamp, easing: yumusak }), interpolate(t, [x.b - 0.3, x.b + 0.3], [1, 0], { ...clamp, easing: yumusak })));
  });
  return { gor, tam };
};

const Ok: React.FC<{ o: EkranOk; f: number; k: number }> = ({ o, f, k }) => {
  const t = f / FPS;
  const g = Math.min(interpolate(t, [o.s, o.s + 0.25], [0, 1], clamp), interpolate(t, [o.son - 0.2, o.son], [1, 0], clamp));
  if (g <= 0) return null;
  const yon = o.yon ?? (o.x > 640 ? "sol" : "sag");
  const aci = { sag: 0, sol: 180, alt: 90, ust: -90 }[yon]; // gövdenin bulunduğu taraf (sag: gövde sağda, ok sola bakar)
  const nabiz = Math.sin((t - o.s) * Math.PI * 2 * 1.4) * 10;
  const giris = interpolate(t, [o.s, o.s + 0.3], [60, 0], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const L = 120, cx = o.x * k, cy = o.y * k;
  const halka = 1 + ((t - o.s) % 1.1) / 1.1 * 0.9;
  return (
    <div style={{ position: "absolute", left: cx, top: cy, opacity: g }}>
      {/* hedef halkası */}
      <div style={{ position: "absolute", left: -26 * halka, top: -26 * halka, width: 52 * halka, height: 52 * halka, borderRadius: "50%", border: `4px solid ${SARI}`, opacity: 1.6 - halka }} />
      <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${aci}deg)`, transformOrigin: "0 0" }}>
        {/* ok: uç (0,0)'da, gövde +x yönünde (döndürülünce gövde verilen tarafta kalır) */}
        <svg width={L + 40} height={80} viewBox={`0 0 ${L + 40} 80`} style={{ position: "absolute", left: 10 + nabiz + giris, top: -40, overflow: "visible", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.55))" }}>
          <path d={`M 0 40 L 44 8 L 44 28 L ${L} 28 L ${L} 52 L 44 52 L 44 72 Z`} fill={SARI} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

export const EkranKaydi: React.FC<{ e: EkranVeri; f: number }> = ({ e, f }) => {
  const t = f / FPS;
  const { gor, tam } = ekranDurum(e, t);
  if (gor <= 0.001) return null;
  const KW = e.kayitW ?? 1170, KH = e.kayitH ?? 2532;
  // ekran alanı (çerçeve hariç): yan -> sağda 900 yükseklik, tam -> ortada 940
  const h = 900 + (940 - 900) * tam;
  const w = h * KW / KH;
  const cx = 1400 + (960 - 1400) * tam;
  const top = 72 + (36 - 72) * tam;
  const k = h / KH;
  const bez = 14;
  const kay = (1 - gor) * 80;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {tam > 0.01 && <AbsoluteFill style={{ background: `rgba(8,10,14,${0.55 * tam})` }} />}
      <div style={{ position: "absolute", left: cx - w / 2 - bez, top: top - bez + kay, width: w + bez * 2, height: h + bez * 2, borderRadius: 58, background: "#0b0b10",
        boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.10)", opacity: gor, transform: `scale(${0.96 + 0.04 * gor})` }}>
        <div style={{ position: "absolute", left: bez, top: bez, width: w, height: h, borderRadius: 46, overflow: "hidden", background: "#fff" }}>
          {ekranBloklari(e).map((b) =>
            b.parcalar.map((p, n) => {
              const son = n === b.parcalar.length - 1;
              const from = Math.round(p.a * FPS);
              const dur = Math.round((p.b - p.a) * FPS) + (son ? Math.round(CIK * FPS) + 2 : 0);
              const hiz = (p.y - p.x) / (p.b - p.a);
              return (
                <Sequence key={`${p.a}-${n}`} from={from} durationInFrames={dur} layout="none">
                  <OffthreadVideo src={staticFile(p.video)} startFrom={Math.round(p.x * FPS)} playbackRate={hiz} muted
                    style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
                </Sequence>
              );
            })
          )}
        </div>
        <div style={{ position: "absolute", left: bez, top: bez, width: w, height: h }}>
          {(e.oklar ?? []).map((o, n) => (t >= o.s - 0.1 && t <= o.son + 0.1 ? <Ok key={n} o={o} f={f} k={k} /> : null))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
