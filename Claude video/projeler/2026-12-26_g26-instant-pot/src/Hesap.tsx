import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { BerkayBas } from "./berkay";

// @eticaretteperdearkasi: profil fotoğrafı (1080x1080, Instagram daire kırpar) + Reels kapağı (1080x1920)
const POP = "'PoppinsF', 'Poppins', sans-serif";
const Font: React.FC = () => (
  <style>{`
    @font-face { font-family: 'PoppinsF'; font-weight: 800; src: url(${staticFile("fonts/Poppins-ExtraBold.ttf")}); }
    @font-face { font-family: 'PoppinsF'; font-weight: 900; src: url(${staticFile("fonts/Poppins-Black.ttf")}); }
  `}</style>
);

export const Profil: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #ffa24a 0%, #ff6a1f 60%, #e2480f 100%)" }}>
    {/* perde: iki yanda koyu kumaş kıvrımları (hesap adı: perde arkası) */}
    <svg width={1080} height={1080} style={{ position: "absolute" }}>
      {[0, 1].map((s) => (
        <g key={s} transform={s ? "translate(1080,0) scale(-1,1)" : undefined}>
          <path d="M0,0 L230,0 C200,300 250,700 150,1080 L0,1080 Z" fill="#7a1530" />
          <path d="M40,0 C60,400 20,800 50,1080" stroke="#5c0f24" strokeWidth={26} fill="none" />
          <path d="M120,0 C140,380 110,760 110,1080" stroke="#5c0f24" strokeWidth={20} fill="none" />
        </g>
      ))}
    </svg>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute" }}>
      <g transform="translate(540,150) scale(2.05) translate(-200,0)"><BerkayBas ifade={{ agiz: "gulumse", gozGul: 0.3, kas: 0.2 }} /></g>
    </svg>
  </AbsoluteFill>
);

export const Kapak: React.FC<{ s1: string; s2: string }> = ({ s1, s2 }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#2b1d3f 0%,#141a2e 100%)" }}>
    <Font />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(255,138,31,0.35) 0%, rgba(0,0,0,0) 60%)" }} />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,760) scale(2.1) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.9, goz: 1.1, bakY: -0.8 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 350, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 96, color: "white", textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>{s1}</div>
      <div style={{ display: "inline-block", marginTop: 30, background: "#FFF6E8", borderRadius: 34, padding: "26px 60px", fontSize: 220, color: "#1b1f2e", letterSpacing: -6, boxShadow: "0 30px 80px rgba(0,0,0,0.5)", transform: "rotate(-3deg)" }}>{s2}<span style={{ fontSize: 90 }}> TL</span></div>
    </div>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
  </AbsoluteFill>
);

// Black Friday Reels kapağı (3:4 ızgara kırpması y 240–1680 içinde: başlık + yüz)
export const KapakBF: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #2a0d0d 0%, #000 70%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,800) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.9, goz: 1.1, bakY: -0.8 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 132, color: "white", textShadow: "0 0 30px #ff3b3b, 0 0 70px #ff3b3b", whiteSpace: "nowrap" }}>BLACK FRIDAY</div>
      <div style={{ display: "inline-block", marginTop: 34, background: "#FFF6E8", borderRadius: 28, padding: "18px 44px", fontSize: 92, color: "#1b1f2e", transform: "rotate(-3deg)", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>NEDEN <span style={{ color: "#e0262f" }}>"KARA"?</span></div>
    </div>
  </AbsoluteFill>
);

// REI #OptOutside Reels kapağı
export const KapakREI: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1d2a44 0%, #070a12 70%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,830) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.9, goz: 1.1, bakY: -0.8 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 76, color: "white", textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>BLACK FRIDAY'DE</div>
      <div style={{ display: "inline-block", marginTop: 26, background: "#f4efe6", border: "12px solid #7a4a1f", borderRadius: 24, padding: "14px 46px", fontSize: 120, color: "#e0262f", transform: "rotate(-3deg)", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>KAPATTI</div>
      <div style={{ fontSize: 50, color: "#2ED47A", marginTop: 26 }}>sonra ne oldu?</div>
    </div>
  </AbsoluteFill>
);

// Spanx Reels kapağı (doğrudan satıcıya)
export const KapakSpanx: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #0b3d2e 0%, #04170f 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,830) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "gulumse", kas: 0.5, gozGul: 0.3 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#06301b", borderRadius: 26, padding: "14px 40px", fontSize: 112, transform: "rotate(-3deg)" }}>$5.000</div>
      <div style={{ fontSize: 66, color: "white", marginTop: 26 }}>TEK ÜRÜN →</div>
      <div style={{ fontSize: 96, color: "#FFD93D", marginTop: 8 }}>1,2 MİLYAR $</div>
    </div>
  </AbsoluteFill>
);

// G01 Reels kapağı: %30 indirim = 4 kat satış
export const KapakG01: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #3d0d0d 0%, #120303 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,830) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.9, goz: 1.1, bakY: -0.8 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ display: "inline-block", background: "#FF5A5A", color: "white", borderRadius: 26, padding: "10px 40px", fontSize: 130, transform: "rotate(-3deg)" }}>%30 İNDİRİM</div>
      <div style={{ fontSize: 76, color: "white", marginTop: 26 }}>KAÇ KAT SATMALISIN?</div>
    </div>
  </AbsoluteFill>
);

// G02 Reels kapağı: Chewy — Amazon'a karşı ilgiyle
export const KapakG02: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #ff9a3c 0%, #e8650a 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,830) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "gulumse", kas: 0.5, gozGul: 0.4 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "white", background: "#141a2e", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 66, color: "#141a2e" }}>AMAZON'A KARŞI</div>
      <div style={{ display: "inline-block", background: "#141a2e", color: "white", borderRadius: 26, padding: "10px 40px", fontSize: 120, transform: "rotate(-3deg)", marginTop: 18 }}>İLGİYLE</div>
      <div style={{ fontSize: 76, color: "white", marginTop: 22, textShadow: "0 6px 20px rgba(0,0,0,0.25)" }}>KAZANAN MAĞAZA</div>
    </div>
  </AbsoluteFill>
);

// G03 Reels kapağı: sepete ekleyenlerin çoğu neden almıyor?
export const KapakG03: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #3d0d0d 0%, #120303 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,830) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.9, goz: 1.1, bakY: -0.8 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 70, color: "white" }}>SEPETE EKLEYENLERİN</div>
      <div style={{ display: "inline-block", background: "#FF5A5A", color: "white", borderRadius: 26, padding: "10px 40px", fontSize: 130, transform: "rotate(-3deg)", marginTop: 18 }}>10'DA 7'Sİ</div>
      <div style={{ fontSize: 76, color: "white", marginTop: 22 }}>NEDEN ALMIYOR?</div>
    </div>
  </AbsoluteFill>
);

export const KapakG04: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #123c55 0%, #071a28 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,880) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "gulumse", kas: 0.5, gozGul: 0.4, bakY: -0.6 }} /></g>
      <g fill="rgba(90,180,255,0.18)" stroke="#111" strokeWidth={16}>
        <rect x={355} y={1280} width={175} height={125} rx={40} /><rect x={555} y={1280} width={175} height={125} rx={40} />
        <path d="M530,1320 C538,1302 547,1302 555,1320" fill="none" /><path d="M355,1320 L300,1300 M730,1320 L785,1300" fill="none" />
      </g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 66, color: "white" }}>İNTERNETTEN GÖZLÜK</div>
      <div style={{ fontSize: 66, color: "white", marginTop: 8 }}>SATMANIN SIRRI:</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 130, transform: "rotate(-3deg)", marginTop: 22 }}>EVDE DENE</div>
    </div>
  </AbsoluteFill>
);

export const KapakG05: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #0f5c3a 0%, #04170f 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,900) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "gulumse", kas: 0.5, gozGul: 0.4, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 70, color: "white" }}>ÜCRETSİZ KARGO</div>
      <div style={{ fontSize: 70, color: "white", marginTop: 8 }}>VERİP DAHA ÇOK</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 120, transform: "rotate(-3deg)", marginTop: 22 }}>KAZAN</div>
      <div style={{ fontSize: 46, color: "#FFD93D", marginTop: 30 }}>sır: kargo eşiği</div>
    </div>
  </AbsoluteFill>
);

export const KapakG06: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1d3a6e 0%, #0b0f1e 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,900) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.7, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 96, color: "white" }}>4.500 $'LIK VİDEO</div>
      <div style={{ fontSize: 80, color: "#FFD93D", marginTop: 14 }}>⬇</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 116, transform: "rotate(-3deg)", marginTop: 10 }}>1 MİLYAR $</div>
    </div>
  </AbsoluteFill>
);

export const KapakG07: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #5a1428 0%, #120408 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,900) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.7, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 84, color: "white" }}>🎄 YILBAŞINDA</div>
      <div style={{ fontSize: 76, color: "white", marginTop: 10 }}>SATICININ YAPTIĞI</div>
      <div style={{ display: "inline-block", background: "#FF5A5A", color: "white", borderRadius: 26, padding: "10px 44px", fontSize: 130, transform: "rotate(-3deg)", marginTop: 22 }}>3 HATA</div>
    </div>
  </AbsoluteFill>
);

export const KapakG09: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1d2a5a 0%, #0a0f24 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,900) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 80, color: "white" }}>MÜŞTERİ ÜRÜN</div>
      <div style={{ fontSize: 80, color: "white", marginTop: 10 }}>SAYFANDA İLK</div>
      <div style={{ display: "inline-block", background: "#FFD93D", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 104, transform: "rotate(-3deg)", marginTop: 22 }}>NEYE BAKIYOR?</div>
      <div style={{ fontSize: 100, marginTop: 24 }}>👀</div>
    </div>
  </AbsoluteFill>
);

export const KapakG10: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #4a3424 0%, #120c08 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,900) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 345, width: 1080, textAlign: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 84, color: "white" }}>🧵 GARAJDAN</div>
      <div style={{ fontSize: 80, color: "#FFD93D", marginTop: 14 }}>⬇</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 120, transform: "rotate(-3deg)", marginTop: 10 }}>£1 MİLYAR</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 30 }}>garajdan dev markaya: GYMSHARK</div>
    </div>
  </AbsoluteFill>
);

export const KapakG11: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #2a3a66 0%, #0a0f1f 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ position: "relative", background: "#FFF6E8", borderRadius: 34, padding: "26px 60px 22px", textAlign: "center", boxShadow: "0 30px 70px rgba(0,0,0,0.45)" }}>
        <div style={{ position: "relative", display: "inline-block", fontWeight: 800, fontSize: 64, color: "#8a8f9e" }}>1.000 TL
          <div style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 9, background: "#FF5A5A", borderRadius: 5, transform: "rotate(-6deg)" }} />
        </div>
        <div style={{ fontSize: 130, color: "#1b1f2e", letterSpacing: -3 }}>500 <span style={{ fontSize: 60 }}>TL</span></div>
      </div>
      <div style={{ display: "inline-block", background: "#FF5A5A", color: "white", borderRadius: 26, padding: "10px 40px", fontSize: 92, transform: "rotate(-3deg)", marginTop: 30 }}>⚠ CEZA RİSKİ</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 26 }}>Üstü çizili fiyatın 3 kuralı</div>
    </div>
  </AbsoluteFill>
);

export const KapakG12: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #7a2c52 0%, #1f0a16 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ background: "white", color: "#1b1f2e", borderRadius: 34, padding: "20px 44px", fontSize: 76, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>💬 TEK SORU</div>
      <div style={{ fontSize: 80, color: "#FFD93D", marginTop: 14 }}>⬇</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 112, transform: "rotate(-3deg)", marginTop: 10 }}>$1,2 MİLYAR</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 30 }}>Glossier ürününü müşteriye sordu</div>
    </div>
  </AbsoluteFill>
);

export const KapakG13: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1f5a7a 0%, #071a28 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ background: "white", color: "#1b1f2e", borderRadius: 34, padding: "20px 44px", fontSize: 76, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>💬 5 YORUM</div>
      <div style={{ fontSize: 80, color: "#FFD93D", marginTop: 14 }}>⬇</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 44px", fontSize: 150, transform: "rotate(-3deg)", marginTop: 10 }}>+%270</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 30 }}>satın alma ihtimali</div>
    </div>
  </AbsoluteFill>
);

export const KapakG14: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #2a3a66 0%, #0a0f1f 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ background: "white", color: "#1b1f2e", borderRadius: 34, padding: "20px 44px", fontSize: 76, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>⌚ $15.000</div>
      <div style={{ fontSize: 80, color: "#FFD93D", marginTop: 14 }}>⬇</div>
      <div style={{ display: "inline-block", background: "#2ED47A", color: "#1b1f2e", borderRadius: 26, padding: "10px 40px", fontSize: 96, transform: "rotate(-3deg)", marginTop: 10 }}>$111M KÂR</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 30 }}>Reklam yok, fenomen var</div>
    </div>
  </AbsoluteFill>
);

export const KapakG15: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #6a2a2a 0%, #140909 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ background: "#ffe3e3", color: "#d12b2b", borderRadius: 30, padding: "20px 40px", fontSize: 76, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>⚠ Son 1 oda kaldı!</div>
      <div style={{ fontSize: 96, color: "#FF5A5A", border: "10px solid #FF5A5A", borderRadius: 24, padding: "4px 30px", background: "rgba(255,246,232,0.92)", transform: "rotate(-8deg)", marginTop: 40 }}>YARISI YANLIŞ</div>
      <div style={{ fontSize: 46, color: "white", marginTop: 34 }}>Sahte kıtlık ve ceza riski</div>
    </div>
  </AbsoluteFill>
);

export const KapakG16: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #6a3410 0%, #1f0c02 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>🥣 Mısır gevreği</div>
      <div style={{ fontSize: 200, color: "#1b1f2e", background: "#FFD93D", borderRadius: 40, padding: "0 44px", lineHeight: 1.15, transform: "rotate(-6deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>$40</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>Airbnb'yi kurtaran kutu</div>
    </div>
  </AbsoluteFill>
);

export const KapakG17: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1f3a66 0%, #050b16 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 60, color: "white" }}>Shark Tank reddetti 🦈</div>
      <div style={{ fontSize: 150, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 40px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>$1 MİLYAR+</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>Amazon satın aldı</div>
    </div>
  </AbsoluteFill>
);

export const KapakG18: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1f4f6e 0%, #071a28 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>🧦 Çorap markası</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>100 MİLYON+</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>ürün bağışladı, yine büyüdü</div>
    </div>
  </AbsoluteFill>
);

export const KapakG22: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #2b3140 0%, #050608 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>💧 Kutuda sadece su</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>$1,4 MİLYAR</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>☠ adı: Sıvı Ölüm</div>
    </div>
  </AbsoluteFill>
);

export const KapakG23: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #5a1a38 0%, #12040b 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>💰 250 bin $ ile başladı</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>$600 MİLYON</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>💄 şirketinin yarısını sattı</div>
    </div>
  </AbsoluteFill>
);

export const KapakG24: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1f4f6e 0%, #071a28 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>📖 Bavul yokken kitap sattı</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>1 MİLYON+</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>🧳 bavul sattı</div>
    </div>
  </AbsoluteFill>
);

export const KapakG25: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #5a3a1a 0%, #120a04 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>🧥 500 $ ve tek ceketle</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>$70 MİLYON</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>📖 hikâye anlatarak sattı</div>
    </div>
  </AbsoluteFill>
);

export const KapakG26: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #2a3a5e 0%, #0a0f1c 75%)" }}>
    <Font />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      <g transform="translate(540,960) scale(2.0) translate(-200,0)"><BerkayBas ifade={{ agiz: "sasir", kas: 0.6, bakY: -0.6 }} /></g>
    </svg>
    <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center" }}>
      <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 40, color: "#1b1f2e", background: "#FF8A1F", borderRadius: 999, padding: "10px 32px" }}>@eticaretteperdearkasi</span>
    </div>
    <div style={{ position: "absolute", top: 350, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: POP, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 64, color: "white" }}>🚫 Reklam vermedi</div>
      <div style={{ fontSize: 130, color: "#1b1f2e", background: "#FFD93D", borderRadius: 36, padding: "0 36px", lineHeight: 1.15, transform: "rotate(-5deg)", marginTop: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>215.000</div>
      <div style={{ fontSize: 52, color: "white", marginTop: 40 }}>⚡ tek günde sattı</div>
    </div>
  </AbsoluteFill>
);
