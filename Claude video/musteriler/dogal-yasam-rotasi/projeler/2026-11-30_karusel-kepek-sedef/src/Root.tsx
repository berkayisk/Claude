import { Still } from "remotion";
import { SAYFALAR } from "./Karusel";
export const RemotionRoot: React.FC = () => (
  <>{SAYFALAR.map((S, i) => <Still key={i} id={`Sayfa${i + 1}`} component={S} width={1080} height={1350} />)}</>
);
