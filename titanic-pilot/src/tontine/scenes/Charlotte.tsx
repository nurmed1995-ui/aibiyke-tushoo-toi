import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, Layer, PAL, Scene } from "../../common";
import { Candle, Card, Chest, coinArc, Portrait, Room, show, Svg } from "../art";

// Charlotte Barbier, a Paris widow, puts her 300 livres in.
export const CharlotteScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene>
      <Layer depth={0.3} dur={205}>
        <Room seed="tc-room" />
        <Candle x={140} y={1150} s={1.1} seed="tc1" />
        <Candle x={940} y={1150} s={1.1} seed="tc2" />
      </Layer>
      <Layer depth={0.8} dur={205} push={0.12}>
        <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [0, 18], [0, 1], CLAMP) }}>
          <Portrait x={540} y={720} w={500} h={660} who="charlotte" />
        </div>
      </Layer>
      <Layer depth={1} dur={205}>
        <Chest x={540} y={1690} s={0.85} glow={interpolate(f, [150, 175], [0.3, 1], CLAMP)} />
        <Svg>{[0, 1, 2].map((k) => coinArc(`p${k}`, f, 138 + k * 8, 26, [540, 1080], [540, 1540], 18, 60))}</Svg>
      </Layer>
      <Card text="CHARLOTTE BARBIER" sub="PARIS" top={190} size={72} opacity={show(f, [18, 34, 190, 205])} />
      <Card text="300 LIVRES" top={1760} size={60} color={PAL.warm} opacity={show(f, [165, 172, 198, 205])} />
    </Scene>
  );
};
