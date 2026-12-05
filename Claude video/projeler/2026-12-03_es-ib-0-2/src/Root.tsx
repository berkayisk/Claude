import { Composition } from "remotion";
import veri from "./ders.json";
import harita from "./harita/veri.json";
import "./harita/harita.css";
import { Ders, DersVeri } from "../../../bilesenler/Ders";
import { HaritaVeri } from "../../../bilesenler/HaritaPanel";
const v = veri as unknown as DersVeri;
const h = harita as unknown as HaritaVeri;
const Komp: React.FC = () => <Ders v={v} harita={h} />;
export const RemotionRoot: React.FC = () => (
  <Composition id="Ders" component={Komp} durationInFrames={v.toplamKare} fps={30} width={1920} height={1080} />
);
