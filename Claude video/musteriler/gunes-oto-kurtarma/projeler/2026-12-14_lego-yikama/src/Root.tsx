import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import A from "./ayar.json";

// Lego yıkama -> gerçek çekici: eşleşen açıda sert kesme (match cut). SESSİZ (ses sonradan eklenecek).
// Lego'nun son ~0.6 sn'sinde hızlanan yakınlaştırma; son karede Lego çekici gerçek videodaki çekicinin yerine/boyutuna oturur.
const FPS = 30;
const LEGO_K = Math.round(A.legoSon * FPS);
const GERCEK_K = Math.round((A.gercekSon - A.gercekBas) * FPS);

const Lego: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [A.zoomBas * FPS, LEGO_K - 1], [1, A.zoom], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "black" }}>
      <OffthreadVideo src={staticFile("lego.mp4")} muted style={{ width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: `${A.ox * 100}% ${A.oy * 100}%` }} />
    </AbsoluteFill>
  );
};

const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Sequence durationInFrames={LEGO_K}><Lego /></Sequence>
    <Sequence from={LEGO_K} durationInFrames={GERCEK_K}>
      <OffthreadVideo src={staticFile("gercek.mp4")} startFrom={Math.round(A.gercekBas * FPS)} muted style={{ width: 1080, height: 1920 }} />
    </Sequence>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition id="yikama" component={Video} durationInFrames={LEGO_K + GERCEK_K} fps={FPS} width={1080} height={1920} />
);
