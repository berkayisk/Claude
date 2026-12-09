import { Composition, Still } from "remotion";
import { ThumbA, ThumbB, ThumbC, ThumbD, ThumbE, ThumbF, ThumbG, ThumbH, Thumb1, Thumb2, Thumb3, Kapak1, Kapak2, Kapak3, Kapak4, Kapak5 } from "./Thumbnails";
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
    <Still id="Thumb-A" component={ThumbA} width={1920} height={1080} />
    <Still id="Thumb-B" component={ThumbB} width={1920} height={1080} />
    <Still id="Thumb-C" component={ThumbC} width={1920} height={1080} />
    <Still id="Thumb-D" component={ThumbD} width={1920} height={1080} />
    <Still id="Thumb-E" component={ThumbE} width={1920} height={1080} />
    <Still id="Thumb-F" component={ThumbF} width={1920} height={1080} />
    <Still id="Thumb-G" component={ThumbG} width={1920} height={1080} />
    <Still id="Thumb-H" component={ThumbH} width={1920} height={1080} />
    {[Kapak1, Kapak2, Kapak3, Kapak4, Kapak5].map((K, i) => <Still key={i} id={`Kapak-${i + 1}`} component={K} width={1080} height={1920} />)}
    <Still id="Secilen-1" component={Thumb1} width={1920} height={1080} />
    <Still id="Secilen-2" component={Thumb2} width={1920} height={1080} />
    <Still id="Secilen-3" component={Thumb3} width={1920} height={1080} />
  </>
);
