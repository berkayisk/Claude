import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, Easing } from "remotion";

// Oyun haritası tarzı yol haritası paneli (İB-0.2). Veri: yol-haritasi/harita.html ?katman=zemin -> window.disari
// Akış: tüm harita -> Başlangıç'a yakınlaş -> yol konuşmayla çizilir, duraklar sırayla belirir -> zirve -> tüm harita.
export type HaritaVeri = {
  yol: string; uz: number; gunBas: number; orn: number[][];
  duraklar: { L: number; svg: string; html: string }[];
};

const W = 1920, H = 1080, FPS = 30;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const yum = Easing.bezier(0.45, 0, 0.2, 1);

const noktaAt = (d: HaritaVeri, L: number) => {
  const o = d.orn; const adim = o[1][0] - o[0][0];
  const i = Math.max(0, Math.min(o.length - 2, Math.floor(L / adim)));
  const k = Math.max(0, Math.min(1, (L - o[i][0]) / adim));
  return [o[i][1] + (o[i + 1][1] - o[i][1]) * k, o[i][2] + (o[i + 1][2] - o[i][2]) * k];
};
// kamerayı yumuşat: başın biraz gerisinden önüne kadar ortalama
const odakAt = (d: HaritaVeri, L: number) => {
  let x = 0, y = 0, n = 0;
  for (let l = L - 420; l <= L + 160; l += 20) { const p = noktaAt(d, Math.max(0, Math.min(d.uz, l))); x += p[0]; y += p[1]; n++; }
  return [x / n, y / n];
};
const kam = (z: number, cx: number, cy: number) => {
  const tx = Math.min(0, Math.max(W - z * W, W / 2 - z * cx));
  const ty = Math.min(0, Math.max(H - z * H, H / 2 - z * cy));
  return { z, tx, ty };
};

export const HaritaPanel: React.FC<{ d: HaritaVeri; o: any; f: number }> = ({ d, o, f }) => {
  const s = o.s * FPS, e = o.son * FPS, sure = e - s;
  // zaman çizelgesi (kare): o.ciz_bas / o.ciz_son verilirse kullan, yoksa orana göre
  const zBas = s + (o.yakin_bas ?? 0.06) * sure;
  const cBas = o.ciz_bas !== undefined ? o.ciz_bas * FPS : s + 0.14 * sure;
  const cSon = o.ciz_son !== undefined ? o.ciz_son * FPS : s + 0.8 * sure;
  const uzak = cSon + 0.6 * FPS;
  const ZY = o.zum ?? 1.75;

  const ilerle = interpolate(f, [cBas, cSon], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const L = ilerle * d.uz;

  // kamera
  const genis = { z: 1, tx: 0, ty: 0 };
  const bp = noktaAt(d, 0);
  const bas = kam(ZY, bp[0] + 260, bp[1] - 120);
  const od = odakAt(d, L);
  const takip = kam(ZY, od[0], od[1]);
  const sonOd = odakAt(d, d.uz);
  const sonK = kam(ZY, sonOd[0], sonOd[1]);
  let c;
  if (f < zBas) c = genis;
  else if (f < cBas) { const k = interpolate(f, [zBas, cBas], [0, 1], { ...clamp, easing: yum }); c = karis(genis, bas, k); }
  else if (f < cSon) { const k = interpolate(f, [cBas, cBas + 25], [0, 1], { ...clamp, easing: yum }); c = karis(bas, takip, k); }
  else { const k = interpolate(f, [uzak, uzak + 1.4 * FPS], [0, 1], { ...clamp, easing: yum }); c = karis(sonK, genis, k); }
  const nefes = 1 + Math.sin(f / 40) * 0.004;

  const bas2 = noktaAt(d, L);
  const cizgiOp = interpolate(f, [cBas - 6, cBas + 4], [0, 1], clamp);
  const pdf = spring({ frame: f - (uzak + 1.6 * FPS), fps: FPS, config: { damping: 200 } });

  return (
    <AbsoluteFill className="hrt" style={{ background: "#080a0f", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${c.tx}px, ${c.ty}px) scale(${c.z * nefes})` }}>
        <Img src={staticFile("harita_zemin.png")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <filter id="golge" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity=".7" /></filter>
            <filter id="parla" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="9" /></filter>
            <mask id="yolMaske" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <path d={d.yol} fill="none" stroke="#fff" strokeWidth={40} strokeLinecap="butt" strokeDasharray={`${d.uz} ${d.uz + 10}`} strokeDashoffset={d.uz - L} />
            </mask>
          </defs>
          <g mask="url(#yolMaske)" opacity={cizgiOp}>
            <path d={d.yol} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={22} strokeLinecap="round" transform="translate(0,5)" />
            <path d={d.yol} fill="none" stroke="#3b3a1c" strokeWidth={17} strokeLinecap="round" />
            <path d={d.yol} fill="none" stroke="#FFE600" strokeWidth={10} strokeLinecap="round" />
            <path d={d.yol} fill="none" stroke="#ff9d00" strokeWidth={3.2} strokeLinecap="round"
              strokeDasharray={`0 ${d.gunBas} ` + Array(400).fill("9 9").join(" ")} />
          </g>
          {d.duraklar.map((x, i) => {
            const gec = (L - x.L) / 60;
            if (x.L > 0 && gec < 0) return null;
            const k = x.L === 0 ? interpolate(f, [zBas, zBas + 12], [0, 1], clamp) : Math.min(1, gec);
            return <g key={i} opacity={k} dangerouslySetInnerHTML={{ __html: x.svg }} />;
          })}
          {f >= cBas && f < uzak + 20 && (
            <g opacity={interpolate(f, [cSon, uzak + 20], [1, 0], clamp)}>
              <circle cx={bas2[0]} cy={bas2[1]} r={14} fill="#FFE600" opacity={0.7} filter="url(#parla)" />
              <circle cx={bas2[0]} cy={bas2[1]} r={6.5} fill="#fff" />
            </g>
          )}
        </svg>
        {d.duraklar.map((x, i) => {
          if (x.L > 0 && L < x.L) return null;
          // belirme anı: yolun bu durağa geldiği kare
          const an = x.L === 0 ? zBas : kareBul(cBas, cSon, x.L / d.uz);
          const sp = spring({ frame: f - an, fps: FPS, config: { damping: 18, mass: 0.6 } });
          return (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: Math.min(1, sp * 1.4), transform: `translateY(${(1 - sp) * 10}px)` }}
              dangerouslySetInnerHTML={{ __html: x.html }} />
          );
        })}
      </AbsoluteFill>
      {/* PDF notu */}
      <div style={{
        position: "absolute", left: 40, top: 262, opacity: pdf, transform: `translateY(${(1 - pdf) * 16}px)`,
        background: "rgba(11,13,18,0.94)", border: "1px solid #2c323d", borderRadius: 12, padding: "12px 18px",
        fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 22, color: "#fff", display: "flex", alignItems: "center", gap: 12,
      }}>
        <span style={{ background: "#FFE600", color: "#111", borderRadius: 6, padding: "3px 9px", fontWeight: 900, fontSize: 17, letterSpacing: 1 }}>PDF</span>
        Yol haritası ders ekinde
      </div>
    </AbsoluteFill>
  );
};

function karis(a: { z: number; tx: number; ty: number }, b: { z: number; tx: number; ty: number }, k: number) {
  return { z: a.z + (b.z - a.z) * k, tx: a.tx + (b.tx - a.tx) * k, ty: a.ty + (b.ty - a.ty) * k };
}
// ilerle = inOut(sin) olduğu için oranın tersini çöz
function kareBul(cBas: number, cSon: number, oran: number) {
  const u = Math.acos(1 - 2 * Math.max(0, Math.min(1, oran))) / Math.PI; // inOutSine^-1
  return cBas + u * (cSon - cBas);
}
