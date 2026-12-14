import { Composition } from "remotion";
import veri from "./ders.json";
import { Ders, DersVeri, KanalVideo, kanalToplamKare } from "../../../bilesenler/Ders";
import reelsVeri from "./reels.json";
import { DersReels, ReelsDosya } from "../../../bilesenler/DersReels";
const v = veri as unknown as DersVeri;
const R = reelsVeri as unknown as ReelsDosya;
const Komp: React.FC = () => <Ders v={v} />;
const Kanal: React.FC = () => <KanalVideo v={v} />;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Ders" component={Komp} durationInFrames={v.toplamKare} fps={30} width={1920} height={1080} />
    <Composition id="YouTube" component={Kanal} durationInFrames={kanalToplamKare(v)} fps={30} width={1920} height={1080} />
    {R.reels.map((r) => (
      <Composition key={r.id} id={r.id} component={() => <DersReels d={R} v={r} />} durationInFrames={r.toplamKare} fps={30} width={1080} height={1920} />
    ))}
  </>
);
