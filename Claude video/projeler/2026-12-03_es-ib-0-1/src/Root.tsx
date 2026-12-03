import { Composition } from "remotion";
import veri from "./ders.json";
import { Ders, DersVeri } from "../../../bilesenler/Ders";

const v = veri as unknown as DersVeri;
const Komp: React.FC = () => <Ders v={v} />;
export const RemotionRoot: React.FC = () => (
  <Composition id="Ders" component={Komp} durationInFrames={v.toplamKare} fps={30} width={1920} height={1080} />
);
