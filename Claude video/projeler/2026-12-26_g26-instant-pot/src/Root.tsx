import React from "react";
import { Composition, Still } from "remotion";
import { Film } from "./Film";
import { Kapak, KapakBF, KapakREI, KapakSpanx, KapakG01, KapakG02, KapakG03, KapakG04, KapakG05, KapakG06, KapakG07, KapakG09, KapakG10, KapakG11, KapakG12, KapakG13, KapakG14, KapakG15, KapakG16, KapakG17, KapakG18, KapakG22, KapakG23, KapakG24, KapakG25, KapakG26, Profil } from "./Hesap";
import plan from "./plan.json";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Film" component={Film} durationInFrames={Math.round(plan.bitis * 30)} fps={30} width={1080} height={1920} />
    <Still id="Profil" component={Profil} width={1080} height={1080} />
    <Still id="Kapak" component={Kapak} width={1080} height={1920} defaultProps={{ s1: "FİYATLAR NEDEN HEP", s2: "99,99" }} />
    <Still id="KapakBF" component={KapakBF} width={1080} height={1920} />
    <Still id="KapakREI" component={KapakREI} width={1080} height={1920} />
    <Still id="KapakSpanx" component={KapakSpanx} width={1080} height={1920} />
    <Still id="KapakG01" component={KapakG01} width={1080} height={1920} />
    <Still id="KapakG02" component={KapakG02} width={1080} height={1920} />
    <Still id="KapakG03" component={KapakG03} width={1080} height={1920} />
    <Still id="KapakG04" component={KapakG04} width={1080} height={1920} />
    <Still id="KapakG05" component={KapakG05} width={1080} height={1920} />
    <Still id="KapakG06" component={KapakG06} width={1080} height={1920} />
    <Still id="KapakG07" component={KapakG07} width={1080} height={1920} />
    <Still id="KapakG09" component={KapakG09} width={1080} height={1920} />
    <Still id="KapakG10" component={KapakG10} width={1080} height={1920} />
    <Still id="KapakG11" component={KapakG11} width={1080} height={1920} />
    <Still id="KapakG12" component={KapakG12} width={1080} height={1920} />
    <Still id="KapakG13" component={KapakG13} width={1080} height={1920} />
    <Still id="KapakG14" component={KapakG14} width={1080} height={1920} />
    <Still id="KapakG15" component={KapakG15} width={1080} height={1920} />
    <Still id="KapakG16" component={KapakG16} width={1080} height={1920} />
    <Still id="KapakG17" component={KapakG17} width={1080} height={1920} />
    <Still id="KapakG18" component={KapakG18} width={1080} height={1920} />
    <Still id="KapakG22" component={KapakG22} width={1080} height={1920} />
    <Still id="KapakG23" component={KapakG23} width={1080} height={1920} />
    <Still id="KapakG24" component={KapakG24} width={1080} height={1920} />
    <Still id="KapakG25" component={KapakG25} width={1080} height={1920} />
    <Still id="KapakG26" component={KapakG26} width={1080} height={1920} />
  </>
);
