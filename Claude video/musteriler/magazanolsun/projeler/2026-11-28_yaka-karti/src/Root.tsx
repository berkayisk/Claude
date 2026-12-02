import React from "react";
import { Still } from "remotion";
import { YakaKarti, YakaKartiA2, YakaKartiA3, YakaKartiA4, YakaKartiB, YakaKartiC, YakaKartiD1, YakaKartiD2, YakaKartiD3, YakaKartiD3v2 } from "./YakaKarti";
// 100 x 140 mm @300 dpi = 1181 x 1654 px (+3 mm taşma payı = 1252 x 1724)
export const RemotionRoot: React.FC = () => (
  <>
    <Still id="YakaKarti" component={YakaKarti} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiB" component={YakaKartiB} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiC" component={YakaKartiC} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiA2" component={YakaKartiA2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiA3" component={YakaKartiA3} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiA4" component={YakaKartiA4} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiD1" component={YakaKartiD1} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiD2" component={YakaKartiD2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiD3" component={YakaKartiD3} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png" }} />
    <Still id="YakaKartiD3Halka" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "halka" as const }} />
    <Still id="YakaKartiD3Dalga" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "dalga" as const }} />
    <Still id="YakaKartiD3Capraz" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "capraz" as const }} />
    <Still id="YakaKartiD3Topo" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "topo" as const }} />
    <Still id="YakaKartiD3Zikzak" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "zikzak" as const }} />
    <Still id="YakaKartiD3Isin" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "isin" as const }} />
    <Still id="YakaKartiD3MSag" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "m" as const, mKonum: "sag" as const }} />
    <Still id="YakaKartiD3MSol" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "m" as const, mKonum: "sol" as const }} />
    <Still id="YakaKartiD3MAlt" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "m" as const, mKonum: "alt" as const }} />
    <Still id="YakaKartiLacivert" component={YakaKartiD3v2} width={1252} height={1724} defaultProps={{ ad: "ONUR ALTUNAY", unvan: "E-ticaret Danışmanı", foto: "kisi_dekupe.png", ek: "Mağazanolsun Partner", desen: "m" as const, mKonum: "sol" as const, tema: "lacivert" as const }} />
  </>
);
