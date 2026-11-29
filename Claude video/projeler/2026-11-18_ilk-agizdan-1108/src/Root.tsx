import { Composition, Still } from "remotion";
import { ThumbA, ThumbB, ThumbC } from "./Thumbnails";
import { Video, TOPLAM_KARE } from "./Video";
import { SHORTLAR, ShortKomp } from "./Shorts";
import { ReelsKapak } from "../../../bilesenler/ReelsKapak";
import { staticFile } from "remotion";
import { KartTest, OverlayTest, AzSonraTest, InstaTest } from "./Test";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={TOPLAM_KARE} fps={30} width={1920} height={1080} />
    {SHORTLAR.map((sh, i) => (
      <Composition key={sh.id} id={sh.id} component={ShortKomp} defaultProps={{ i }} durationInFrames={sh.toplamKare} fps={30} width={1080} height={1920} />
    ))}
    <Still id="Thumb-A-Duygusal" component={ThumbA} width={1920} height={1080} />
    <Still id="Thumb-B-Tuvalet" component={ThumbB} width={1920} height={1080} />
    <Still id="Thumb-C-TurkAmerikan" component={ThumbC} width={1920} height={1080} />
    <Still id="Kapak-Short3-TurkAmerikan" component={() => <ReelsKapak arka={staticFile("kapak3_arka.png")} kisi={staticFile("thumb_konuk.png")} rozet="İLK AĞIZDAN" satir1="TÜRKLER vs" satir2="AMERİKALILAR" vurgu="satış aynı mı?" etiketler={["Amerikalı: araştırır", "Türk: sıcakkanlı"]} kisiTop={760} kisiGenislik={1000} kisiSol={40} />} width={1080} height={1920} />
    <Composition id="KartTest" component={KartTest} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="OverlayTest" component={OverlayTest} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="AzSonraTest" component={AzSonraTest} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="InstaTest" component={InstaTest} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
