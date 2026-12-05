import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TAP } from "../script";
import { CLAMP, Deck, Lamp, Layer, NoteStream, Scene, Sky } from "../common";
import { Death, EYES, mixEyes } from "../characters";

// 35–40 s: the joke beat. Death taps along, then glances at us, a bit embarrassed.
export const FootTapScene: React.FC = () => {
  const f = useCurrentFrame();
  const tap = Math.abs(Math.sin((f / TAP) * Math.PI));
  const toCam = interpolate(f, [72, 84], [0, 1], CLAMP);
  const eyes = mixEyes(
    EYES.happy,
    { ...EYES.soft, lookX: -16, lookY: 2 },
    toCam,
  );
  return (
    <Scene>
      <Layer depth={0.2} dur={150}>
        <Sky seed="s5" horizon={1100} />
      </Layer>
      <Layer depth={0.6} dur={150}>
        <Deck top={1150} />
      </Layer>
      <Layer depth={0.7} dur={150}>
        <Lamp id="l5" x={-60} y={620} scale={1.5} />
      </Layer>
      <NoteStream x={180} y={1000} start={0} count={10} spread={260} />
      <Layer depth={1} dur={150} push={0.1}>
        <AbsoluteFill style={{ translate: `0px ${-tap * 10 * (1 - toCam)}px` }}>
          <Death
            id="d5"
            x={660}
            y={380}
            height={1300}
            eyes={eyes}
            showBook={false}
            hemBounce={tap * (1 - toCam)}
          />
        </AbsoluteFill>
      </Layer>
    </Scene>
  );
};
