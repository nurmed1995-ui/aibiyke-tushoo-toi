import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  EASE,
  Focus,
  Iceberg,
  Layer,
  Ocean,
  PAL,
  Scene,
  Ship,
  Sky,
} from "../common";

// 6–16 s: date card, the iceberg slides along the hull, the hit shakes the frame.
export const IcebergScene: React.FC = () => {
  const f = useCurrentFrame();
  const hit = Math.max(0, f - 150);
  const shake = hit > 0 ? Math.sin(hit * 2.7) * 16 * Math.exp(-hit / 18) : 0;
  return (
    <Scene>
      <Focus frames={[130, 152, 200, 235]} x={640} y={1090} scale={1.8}>
        <AbsoluteFill style={{ translate: `${shake}px ${shake * 0.6}px` }}>
          <Layer depth={0.2} dur={295}>
            <Sky seed="s2" horizon={1100} />
          </Layer>
          <Layer depth={0.5} dur={295} driftX={-120}>
            <Ship
              x={interpolate(f, [0, 295], [40, -300])}
              y={960}
              scale={0.78}
              tilt={interpolate(f, [175, 295], [0, 1.5], CLAMP)}
            />
          </Layer>
          <Layer depth={0.6} dur={295}>
            <Ocean top={1080} seed="o2" />
          </Layer>
          <Layer depth={1.2} dur={295}>
            <Iceberg
              x={interpolate(f, [0, 152, 295], [1150, 560, 340], {
                ...CLAMP,
                easing: Easing.out(Easing.quad),
              })}
              y={860}
              scale={1.25}
            />
          </Layer>
        </AbsoluteFill>
      </Focus>
      <AbsoluteFill
        style={{
          alignItems: "center",
          paddingTop: 230,
          opacity: interpolate(f, [8, 24, 120, 134], [0, 1, 1, 0], CLAMP),
          translate: interpolate(f, [8, 30], ["0px 30px", "0px 0px"], {
            ...CLAMP,
            easing: EASE,
          }),
        }}
      >
        <div
          style={{
            fontFamily: "Caladea",
            fontSize: 92,
            color: "#e8eefc",
            letterSpacing: 6,
          }}
        >
          APRIL 14, 1912
        </div>
        <div
          style={{
            fontFamily: "Caladea",
            fontSize: 140,
            color: PAL.warm,
            textShadow: `0 0 30px ${PAL.warmDeep}`,
          }}
        >
          11:40 PM
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
