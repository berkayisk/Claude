// Karusel: "Kepek mi, sedef mi?" — 9 sayfa, 1080x1350 (4:5). Her sayfa altta bir merak bandıyla sonrakine köprü kurar.
import React from "react";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import { AbsoluteFill } from "remotion";
import { RENK, ArkaPlan, Dirsek, Tirnak } from "./cizim";

const FONT = "'Baloo 2', sans-serif";
const C = RENK.cizgi;
const W = 1080, H = 1350;
const TOPLAM = 9;
const KEPEK = "#E9B949"; // kepek/seboreik: sarımsı
const SEDEF = "#8E9BB5"; // sedef: gümüşi

// ---------- ortak parçalar ----------
const Zemin: React.FC<{ renk?: string; vurgu?: string; koyu?: boolean }> = ({ renk = RENK.krem, vurgu = "#FFE2C4", koyu }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: -285 }}><ArkaPlan renk={renk} vurgu={vurgu} t={0.7} koyu={koyu} /></div>
  </div>
);
const SayfaNo: React.FC<{ n: number; koyu?: boolean }> = ({ n, koyu }) => (
  <div style={{ position: "absolute", top: 42, right: 46, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: koyu ? "#FFF3C4" : RENK.mor, background: koyu ? "rgba(255,255,255,0.12)" : "#fff", border: `4px solid ${koyu ? "#FFF3C4" : RENK.morAcik}`, borderRadius: 999, padding: "4px 22px 0" }}>{n}/{TOPLAM}</div>
);
const Marka: React.FC<{ koyu?: boolean }> = ({ koyu }) => (
  <div style={{ position: "absolute", top: 48, left: 50, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: koyu ? "#FFF3C4" : RENK.mor, opacity: 0.85 }}>@dogalyasamrotasi</div>
);
/** Alt merak bandı: sonraki sayfaya sebep */
const Kopru: React.FC<{ metin: string }> = ({ metin }) => (
  <div style={{ position: "absolute", left: 50, right: 50, bottom: 50, background: RENK.mor, color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 44, borderRadius: 999, padding: "18px 40px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 10px 0 rgba(43,33,64,0.25)", border: "5px solid #fff" }}>
    <span>{metin}</span>
    <span style={{ fontSize: 64, lineHeight: 0.8 }}>→</span>
  </div>
);
const Baslik: React.FC<{ ust?: string; ana: string; top?: number; renk?: string }> = ({ ust, ana, top = 130, renk = RENK.mor }) => (
  <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", fontFamily: FONT, fontWeight: 800, lineHeight: 1.05 }}>
    {ust && <div style={{ display: "inline-block", background: "#F2994A", color: "#fff", fontSize: 40, padding: "6px 26px 0", borderRadius: 999, marginBottom: 16 }}>{ust}</div>}
    <div style={{ fontSize: 76, color: renk }}>{ana}</div>
  </div>
);
const Etiket: React.FC<{ x: number; y: number; metin: string; renk: string }> = ({ x, y, metin, renk }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-46} width={340} height={84} rx={42} fill={renk} stroke={C} strokeWidth={5} />
    <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#fff">{metin}</text>
  </g>
);

// ---------- çizimler ----------
/** Saçlı deri yakın planı (yuvarlak pencere, merkez 0,0): tip kepek|sedef */
const SacliDeri: React.FC<{ tip: "kepek" | "sedef"; r?: number; id: string }> = ({ tip, r = 210, id }) => (
  <g>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r} fill="#F6D2B5" />
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -200 + i * 50;
        return <path key={i} d={`M${x} ${r} C ${x + 14} ${80} ${x - 24} ${-60} ${x + 18} ${-r}`} fill="none" stroke="#5A3420" strokeWidth={7} strokeLinecap="round" opacity={0.55} />;
      })}
      {tip === "sedef" && [[-60, -30, 95, 60], [70, 50, 80, 50], [-20, 90, 60, 36]].map(([x, y, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={rx + 14} ry={ry + 12} fill="#F09A96" />
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#E3E8F2" stroke="#B9C2D6" strokeWidth={4} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${x - rx * 0.6} ${y - ry * 0.4 + k * ry * 0.4} q ${rx * 0.6} -14 ${rx * 1.2} 0`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />)}
        </g>
      ))}
      {tip === "kepek" && Array.from({ length: 40 }).map((_, i) => {
        const x = ((i * 137) % 380) - 190, y = ((i * 89) % 380) - 190;
        return <ellipse key={i} cx={x} cy={y} rx={11 + (i % 3) * 3} ry={7 + (i % 2) * 2} fill={i % 3 ? "#FFF6DA" : "#F3DE9A"} stroke="#C9A94E" strokeWidth={2.5} transform={`rotate(${i * 23} ${x} ${y})`} />;
      })}
    </g>
    <circle r={r} fill="none" stroke={C} strokeWidth={9} />
  </g>
);

/** Yandan baş: saç çizgisi, kulak, ense; tasma: sedef saç çizgisini aşıyor mu */
const YandanBas: React.FC<{ tasma: boolean }> = ({ tasma }) => (
  <g>
    <path d="M-150 220 Q -60 250 10 230 L 30 140 Q 120 150 150 80 Q 170 20 150 -40 L 175 -70 L 150 -95 Q 165 -230 40 -270 Q -120 -300 -190 -170 Q -230 -60 -180 60 Q -170 150 -150 220 Z" fill={RENK.ten} stroke={C} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-190 -170 Q -120 -300 40 -270 Q 150 -240 145 -110 Q 70 -170 -30 -150 Q -100 -60 -150 30 Q -200 -40 -190 -170 Z" fill="#6B3E26" stroke={C} strokeWidth={7} />
    <ellipse cx={-70} cy={-20} rx={34} ry={50} fill={RENK.tenGolge} stroke={C} strokeWidth={6} />
    <circle cx={95} cy={-90} r={10} fill={C} />
    {tasma ? (
      <>
        <ellipse cx={30} cy={-158} rx={70} ry={26} fill="#E3E8F2" stroke="#F09A96" strokeWidth={10} />
        <ellipse cx={-118} cy={-10} rx={26} ry={52} fill="#E3E8F2" stroke="#F09A96" strokeWidth={10} />
        <ellipse cx={-160} cy={120} rx={30} ry={46} fill="#E3E8F2" stroke="#F09A96" strokeWidth={10} />
      </>
    ) : (
      Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-60 + ((i * 47) % 160)} cy={-200 + ((i * 31) % 90)} r={6} fill="#FFF6DA" stroke="#D8C07A" strokeWidth={2} />)
    )}
  </g>
);

/** Diz (basit) */
const Diz: React.FC = () => (
  <g>
    <path d="M-90 -260 L 90 -260 L 110 0 Q 115 60 80 120 L 70 260 L -70 260 L -80 120 Q -115 60 -110 0 Z" fill={RENK.ten} stroke={C} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={0} cy={20} rx={70} ry={55} fill="#F0A3A0" stroke="#D97E7C" strokeWidth={5} />
    {[[-25, 5], [20, 0], [0, 40]].map(([x, y], i) => <path key={i} d={`M${x - 16} ${y} q 16 -12 32 0`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

// ---------- sayfalar ----------
const S1: React.FC = () => (
  <AbsoluteFill>
    <Zemin />
    <Marka /><SayfaNo n={1} />
    <div style={{ position: "absolute", top: 150, left: 60, right: 60, textAlign: "center", fontFamily: FONT, fontWeight: 800 }}>
      <div style={{ fontSize: 50, color: C }}>Şampuan değiştirdin, geçmedi mi?</div>
      <div style={{ fontSize: 108, color: RENK.mor, lineHeight: 1.0, marginTop: 14 }}>Belki de bu</div>
      <div style={{ display: "inline-block", fontSize: 128, color: "#fff", background: "#D9443F", borderRadius: 30, padding: "8px 40px 0", marginTop: 8, transform: "rotate(-3deg)", border: "7px solid #fff", boxShadow: "0 12px 0 rgba(0,0,0,0.2)" }}>KEPEK DEĞİL</div>
    </div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(290 900)"><SacliDeri tip="kepek" r={175} id="k1a" /></g>
      <g transform="translate(790 900)"><SacliDeri tip="sedef" r={175} id="k1b" /></g>
      <circle cx={540} cy={900} r={62} fill={RENK.mor} stroke="#fff" strokeWidth={8} />
      <text x={540} y={935} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={100} fill="#fff">?</text>
    </svg>
    <Kopru metin="4 ipucu + 1 sürpriz" />
  </AbsoluteFill>
);

const S2: React.FC = () => (
  <AbsoluteFill>
    <Zemin renk={RENK.lila} vurgu="#FFFFFF" />
    <Marka /><SayfaNo n={2} />
    <Baslik ust="ÖNCE ŞUNU BİL" ana="İkisi de çok yaygın" />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {[{ x: 290, renk: KEPEK, ust: "Yetişkinlerin", alt: "kepek" }, { x: 790, renk: SEDEF, ust: "Sedeflilerin", alt: "saçlı deri sedefi" }].map((k, i) => (
        <g key={i} transform={`translate(${k.x} 700)`}>
          <circle r={190} fill="#E6E0F0" />
          <path d="M0 0 L 0 -190 A 190 190 0 0 1 0 190 Z" fill={k.renk} />
          <circle r={190} fill="none" stroke={C} strokeWidth={7} />
          <circle r={112} fill="#fff" stroke={C} strokeWidth={5} />
          <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={C}>YARISI</text>
          <text y={262} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C}>{k.ust}</text>
          <text y={310} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#6E6585">yaklaşık yarısında {k.alt}</text>
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", bottom: 170, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#8C84A3" }}>Borda & Wikramanayake, 2015 · Clin Exp Dermatol, 2016</div>
    <Kopru metin="Bu yüzden karışıyor. Nasıl ayırt edilir?" />
  </AbsoluteFill>
);

const Karsilastir: React.FC<{ n: number; ipucu: string; baslik: string; sol: React.ReactNode; sag: React.ReactNode; solMetin: string; sagMetin: string; kopru: string; zemin?: string }> = ({ n, ipucu, baslik, sol, sag, solMetin, sagMetin, kopru, zemin = RENK.krem }) => (
  <AbsoluteFill>
    <Zemin renk={zemin} />
    <Marka /><SayfaNo n={n} />
    <Baslik ust={ipucu} ana={baslik} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={60} y={400} width={460} height={620} rx={40} fill="#fff" stroke={C} strokeWidth={6} />
      <rect x={560} y={400} width={460} height={620} rx={40} fill="#fff" stroke={C} strokeWidth={6} />
      <g transform="translate(290 640)">{sol}</g>
      <g transform="translate(790 640)">{sag}</g>
      <Etiket x={290} y={420} metin="KEPEK" renk={KEPEK} />
      <Etiket x={790} y={420} metin="SEDEF" renk={SEDEF} />
      <text x={290} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C}>{solMetin.split("|")[0]}</text>
      <text x={290} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#6E6585">{solMetin.split("|")[1]}</text>
      <text x={790} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C}>{sagMetin.split("|")[0]}</text>
      <text x={790} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#6E6585">{sagMetin.split("|")[1]}</text>
    </svg>
    <Kopru metin={kopru} />
  </AbsoluteFill>
);

const S3 = () => <Karsilastir n={3} ipucu="İPUCU 1" baslik="Pulların kalınlığı" sol={<SacliDeri tip="kepek" r={170} id="k3a" />} sag={<SacliDeri tip="sedef" r={170} id="k3b" />} solMetin="İnce, un gibi|kolayca dökülür" sagMetin="Kalın, katman katman|plak halinde" kopru="Asıl ipucu renkte" />;

const S4 = () => (
  <Karsilastir n={4} ipucu="İPUCU 2" baslik="Renk ve doku" zemin={RENK.mint}
    sol={<g>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-90 + i * 45} cy={(i % 2) * 40 - 20} rx={38} ry={24} fill="#F3DE9A" stroke="#C9A94E" strokeWidth={4} />)}<ellipse cx={-20} cy={-40} rx={30} ry={10} fill="#fff" opacity={0.8} /><text y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#C9A94E">yağlı parlaklık</text></g>}
    sag={<g><ellipse rx={130} ry={80} fill="#F09A96" /><ellipse rx={112} ry={64} fill="#E3E8F2" stroke="#B9C2D6" strokeWidth={5} />{[0, 1, 2].map((k) => <path key={k} d={`M-70 ${-26 + k * 26} q 70 -16 140 0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}<text y={130} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#8E9BB5">kuru, gümüşi</text></g>}
    solMetin="Beyaz-sarımsı|yağlı görünümlü" sagMetin="Gümüşi beyaz|kuru, kızarık zemin" kopru="Bir de sınıra bak" />
);

const S5 = () => <Karsilastir n={5} ipucu="İPUCU 3" baslik="Saç çizgisini aşıyor mu?" zemin={RENK.mavi} sol={<g transform="scale(0.75)"><YandanBas tasma={false} /></g>} sag={<g transform="scale(0.75)"><YandanBas tasma /></g>} solMetin="Genelde saç|diplerinde kalır" sagMetin="Alına, kulak arkasına|enseye taşabilir" kopru="En çok gözden kaçan ipucu vücudunda" />;

const S6: React.FC = () => (
  <AbsoluteFill>
    <Zemin renk={RENK.lila} vurgu="#FFFFFF" />
    <Marka /><SayfaNo n={6} />
    <Baslik ust="İPUCU 4" ana="Vücudunda başka iz var mı?" />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {[{ x: 210, el: <g transform="scale(0.5) translate(-40 60)"><Dirsek /></g>, m: "Dirsek" }, { x: 540, el: <g transform="scale(0.62)"><Diz /></g>, m: "Diz" }, { x: 870, el: <g transform="translate(-80 -80)"><Tirnak w={160} h={165} tip="cukur" sw={8} /></g>, m: "Tırnak" }].map((k, i) => (
        <g key={i} transform={`translate(${k.x} 680)`}>
          <circle r={150} fill="#fff" stroke={C} strokeWidth={6} />
          <defs><clipPath id={`v6${i}`}><circle r={146} /></clipPath></defs>
          <g clipPath={`url(#v6${i})`}>{k.el}</g>
          <text y={220} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={C}>{k.m}</text>
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", top: 1000, left: 80, right: 80, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C, lineHeight: 1.25 }}>
      Sedef çoğu zaman <b style={{ color: RENK.mor }}>birden fazla bölgede</b> görülür. Kepek ise saçlı deriyle sınırlıdır.
    </div>
    <Kopru metin="Ve bir sürpriz" />
  </AbsoluteFill>
);

const S7: React.FC = () => (
  <AbsoluteFill>
    <Zemin renk="#2A2150" vurgu="#4B3A8C" koyu />
    <Marka koyu /><SayfaNo n={7} koyu />
    <Baslik ust="SÜRPRİZ" ana="Bazen ikisi birden olabilir" renk="#FFF3C4" />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(540 720)">
        <defs><clipPath id="k7"><circle r={230} /></clipPath></defs>
        <g clipPath="url(#k7)"><g transform="translate(-115 0)"><SacliDeri tip="kepek" r={260} id="k7a" /></g></g>
        <g clipPath="url(#k7)"><g transform="translate(115 0)"><rect x={0} y={-240} width={260} height={480} fill="none" /></g></g>
        <path d="M0 -230 A 230 230 0 0 1 0 230 Z" fill="none" />
      </g>
      <g transform="translate(540 720)">
        <defs><clipPath id="k7sag"><path d="M0 -230 A 230 230 0 0 1 0 230 Z" /></clipPath></defs>
        <g clipPath="url(#k7sag)"><SacliDeri tip="sedef" r={230} id="k7b" /></g>
        <line x1={0} y1={-230} x2={0} y2={230} stroke="#fff" strokeWidth={8} strokeDasharray="20 14" />
        <circle r={230} fill="none" stroke="#FFF3C4" strokeWidth={9} />
      </g>
    </svg>
    <div style={{ position: "absolute", top: 1000, left: 80, right: 80, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 40, color: "#FFF3C4", lineHeight: 1.25 }}>
      Bazı kişilerde iki durum bir arada görülebilir. Bu yüzden kesin ayrımı bir uzman yapar.
    </div>
    <Kopru metin="Hepsini tek sayfada gör" />
  </AbsoluteFill>
);

const S8: React.FC = () => {
  const satir = [["Pul", "İnce, un gibi", "Kalın, katmanlı"], ["Renk", "Beyaz-sarımsı, yağlı", "Gümüşi, kuru"], ["Sınır", "Saç diplerinde", "Saç çizgisini aşabilir"], ["Başka yer", "Genelde yok", "Dirsek, diz, tırnak"]];
  return (
    <AbsoluteFill>
      <Zemin />
      <Marka /><SayfaNo n={8} />
      <Baslik ust="ÖZET" ana="Kepek mi, sedef mi?" />
      <div style={{ position: "absolute", top: 380, left: 60, right: 60, fontFamily: FONT, background: "#fff", border: `6px solid ${C}`, borderRadius: 36, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1.4fr", fontWeight: 800, fontSize: 42, color: "#fff" }}>
          <div style={{ background: C, padding: "18px 20px 8px" }}></div>
          <div style={{ background: KEPEK, padding: "18px 20px 8px", textAlign: "center" }}>KEPEK</div>
          <div style={{ background: SEDEF, padding: "18px 20px 8px", textAlign: "center" }}>SEDEF</div>
        </div>
        {satir.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1.4fr", fontSize: 36, borderTop: `4px solid #E6E0F0`, background: i % 2 ? "#FAF8FD" : "#fff" }}>
            <div style={{ padding: "26px 20px 16px", fontWeight: 800, color: RENK.mor }}>{r[0]}</div>
            <div style={{ padding: "26px 20px 16px", fontWeight: 700, color: C, textAlign: "center" }}>{r[1]}</div>
            <div style={{ padding: "26px 20px 16px", fontWeight: 700, color: C, textAlign: "center" }}>{r[2]}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1065, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#D9443F" }}>📌 Kaydet, sonra lazım olacak</div>
      <Kopru metin="Son sayfada: ne yapmalısın?" />
    </AbsoluteFill>
  );
};

const S9: React.FC = () => (
  <AbsoluteFill>
    <Zemin renk={RENK.mint} vurgu="#FFFFFF" />
    <Marka /><SayfaNo n={9} />
    <Baslik ust="NE YAPMALI?" ana="Emin değilsen dermatoloğa göster" />
    <div style={{ position: "absolute", top: 420, left: 80, right: 80, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C, lineHeight: 1.3, textAlign: "center" }}>
      Dermatolog <b style={{ color: RENK.mor }}>saçlı deriye, cildine ve tırnaklarına</b> bakarak ikisini çoğu zaman ayırt edebilir.
    </div>
    <div style={{ position: "absolute", top: 650, left: 80, right: 80, background: "#fff", border: `6px solid ${RENK.morAcik}`, borderRadius: 40, padding: "36px 40px 26px", textAlign: "center", fontFamily: FONT }}>
      <div style={{ fontWeight: 800, fontSize: 52, color: RENK.mor }}>Sende hangisi var?</div>
      <div style={{ fontWeight: 700, fontSize: 40, color: C, marginTop: 8 }}>İnce mi, kalın mı? Yorumlara yaz 👇</div>
      <div style={{ fontWeight: 700, fontSize: 36, color: "#6E6585", marginTop: 16 }}>Kepekten şikâyet eden birine gönder</div>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 70, right: 70, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: "#6E6585", lineHeight: 1.35, textAlign: "center" }}>
      Kaynaklar: Mayo Clinic, "Scalp psoriasis vs. seborrheic dermatitis" · Borda LJ, Wikramanayake TC. J Clin Investig Dermatol, 2015 ·
      Clin Exp Dermatol, 2016 (sedef alt tiplerinin yaygınlığı)<br />Bilgilendirme amaçlıdır, tanı ve tedavi yerine geçmez.
    </div>
  </AbsoluteFill>
);

export const SAYFALAR = [S1, S2, S3, S4, S5, S6, S7, S8, S9];
