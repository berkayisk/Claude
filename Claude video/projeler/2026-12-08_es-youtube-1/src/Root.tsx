import { Composition } from "remotion";
import veri from "./ders.json";
import { Ders, DersVeri, KanalVideo, kanalToplamKare } from "../../../bilesenler/Ders";
const v = veri as unknown as DersVeri;
const Komp: React.FC = () => <Ders v={v} />;
const Kanal: React.FC = () => <KanalVideo v={v} />;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Ders" component={Komp} durationInFrames={v.toplamKare} fps={30} width={1920} height={1080} />
    <Composition id="YouTube" component={Kanal} durationInFrames={kanalToplamKare(v)} fps={30} width={1920} height={1080} />
  </>
);
