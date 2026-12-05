import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, Layer, Person, Scene } from "../../common";
import { Death, EYES, mixEyes } from "../../characters";
import { Candle, Room, Svg } from "../art";

// Death comes for Charlotte, and bows to the one who kept him waiting 37 years.
export const VisitScene: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 60], [1300, 850], { ...CLAMP, easing: EASE });
  const bow = interpolate(f, [100, 125, 170, 190], [0, -9, -9, -3], CLAMP);
  const eyes = mixEyes(EYES.soft, { ...EYES.happy, glow: 0.9 }, interpolate(f, [140, 156], [0, 1], CLAMP));
  const out = interpolate(f, [190, 198], [0, 1], CLAMP);
  return (
    <Scene>
      <Layer depth={0.3} dur={215}>
        <Room seed="tv-room" />
      </Layer>
      <Layer depth={0.7} dur={215}>
        <AbsoluteFill style={{ opacity: 1 - 0.6 * out }}>
          <Candle x={300} y={1140} s={1.5} seed="tv1" out={out} />
          <Svg>
            <rect x={220} y={1140} width={160} height={180} fill="#1c120b" />
            {/* her armchair */}
            <path d="M 330 820 Q 330 760 380 760 L 470 760 Q 520 760 520 820 L 520 1290 L 330 1290 Z" fill="#6a2c20" stroke="#a8743c" strokeWidth={6} />
          </Svg>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - interpolate(f, [196, 214], [0, 1], CLAMP) }}>
            <Person x={430} y={1290} h={430} color="#05060b" baroque dress lean={12} dir={1} />
          </div>
        </AbsoluteFill>
      </Layer>
      <Layer depth={0.9} dur={215}>
        <AbsoluteFill style={{ rotate: `${bow}deg`, transformOrigin: `${x}px 1450px` }}>
          <Death id="tv-death" x={x} y={450} height={1000} eyes={eyes} showBook={false} sway={0.4} />
        </AbsoluteFill>
      </Layer>
    </Scene>
  );
};
