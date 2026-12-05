import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  ColdAir,
  Deck,
  EASE,
  Focus,
  Lamp,
  Layer,
  Ocean,
  Railing,
  Scene,
  Sky,
} from "../common";
import { Death, EYES, mixEyes } from "../characters";

// 0–3 s: Death opens the book of names, then looks up at the viewer.
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const eyes = mixEyes(
    EYES.down,
    EYES.wide,
    interpolate(f, [50, 62], [0, 1], CLAMP),
  );
  return (
    <Scene>
      <Focus frames={[48, 80, 200, 201]} x={540} y={577} scale={1.6}>
        <Layer depth={0.2} dur={90}>
          <Sky seed="s1" horizon={1000} />
        </Layer>
        <Layer depth={0.35} dur={90}>
          <Ocean top={1000} seed="o1" />
        </Layer>
        <Layer depth={0.6} dur={90}>
          <Railing y={900} />
        </Layer>
        <Layer depth={0.8} dur={90}>
          <Deck top={1110} />
        </Layer>
        <Layer depth={1} dur={90} push={0.12}>
          <Death
            id="d1"
            x={540}
            y={330}
            height={1000}
            eyes={eyes}
            book={interpolate(f, [8, 30], [0, 1], { ...CLAMP, easing: EASE })}
          />
        </Layer>
        <Layer depth={1.5} dur={90} driftX={60}>
          <Lamp id="l1" x={80} y={700} scale={1.6} />
        </Layer>
        <ColdAir seed="a1" />
      </Focus>
    </Scene>
  );
};
