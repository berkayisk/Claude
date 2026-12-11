import { Composition, Still } from "remotion";
import { Video } from "./Video";
import { Kapak } from "./Kapak";
import { TOPLAM, FPS } from "./zaman";
export const RemotionRoot: React.FC = () => (
  
  <>
  <Composition id="Video" component={Video} durationInFrames={Math.ceil(TOPLAM * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="Kapak" component={Kapak} width={1080} height={1920} defaultProps={{ bolum: "BÖLÜM 2", konu: "KEPEK · EGZAMA · SEDEF" }} />
  </>
);
