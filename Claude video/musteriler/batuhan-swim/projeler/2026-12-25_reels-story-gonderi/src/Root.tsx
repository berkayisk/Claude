import React from "react"; import { Composition } from "remotion"; import { ReelK } from "./Reel"; import { REELS } from "./veri";
export const Root: React.FC = () => <>{Object.entries(REELS).map(([id, r]) => <Composition key={id} id={id} component={ReelK as any} defaultProps={{ id }} width={1080} height={1920} fps={30} durationInFrames={Math.round(r.sure * 30)} />)}</>;
