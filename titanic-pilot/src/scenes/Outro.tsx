import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  ColdAir,
  Deck,
  Lamp,
  Layer,
  NoteStream,
  Ocean,
  Railing,
  Scene,
  Sky,
} from "../common";
import { Death, EYES, mixEyes } from "../characters";

// 55–60 s: Death walks into the dark; the music keeps going. Ends near the opening shot for a loop.
export const OutroScene: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 140], [0, 1], CLAMP);
  const back = interpolate(f, [50, 62, 82, 94], [0, 1, 1, 0], CLAMP);
  const eyes = mixEyes(EYES.soft, { ...EYES.soft, lookX: -12 }, back);
  return (
    <Scene>
      <Layer depth={0.2} dur={150}>
        <Sky seed="s8" horizon={1000} />
      </Layer>
      <Layer depth={0.35} dur={150}>
        <Ocean top={1000} seed="o8" />
      </Layer>
      <Layer depth={0.6} dur={150}>
        <Railing y={900} />
      </Layer>
      <Layer depth={0.8} dur={150}>
        <Deck top={1110} />
      </Layer>
      <Layer depth={0.9} dur={150}>
        <Lamp id="l8" x={130} y={700} scale={1.2} />
      </Layer>
      <NoteStream x={160} y={1000} start={0} count={10} spread={200} />
      <AbsoluteFill
        style={{ opacity: interpolate(f, [90, 140], [1, 0], CLAMP) }}
      >
        <Death
          id="d8"
          x={540 + t * 160}
          y={330 + t * 260}
          height={1000 - t * 420}
          eyes={eyes}
          showBook={false}
        />
      </AbsoluteFill>
      <ColdAir seed="a8" />
    </Scene>
  );
};
