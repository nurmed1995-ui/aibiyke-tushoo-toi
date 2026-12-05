import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, Layer, Person, PAL, Scene, Sky } from "../../common";
import { Coffin, coin, Paris, Svg } from "../art";

// The joke: a coffin goes by, and a gentleman's yearly payment goes up.
export const FuneralScene: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 1250 - f * 14;
  const pop = interpolate(f, [62, 72], [0, 1], { ...CLAMP, easing: EASE });
  return (
    <Scene>
      <Layer depth={0.2} dur={115}>
        <Sky seed="tf-sky" horizon={1000} />
      </Layer>
      <Layer depth={0.35} dur={115}>
        <Paris y={1020} seed="tf-paris" />
      </Layer>
      <Layer depth={0.7} dur={115} driftX={-60}>
        <Svg>
          <rect y={1000} width={1080} height={920} fill="#14100c" />
          {new Array(12).fill(0).map((_, i) => (
            <line key={i} x1={0} y1={1040 + i * 70} x2={1080} y2={1040 + i * 70} stroke="#221a13" strokeWidth={3} />
          ))}
        </Svg>
        <Coffin x={cx} y={915} />
        {[-140, -50, 60, 150].map((dx, i) => (
          <Person key={i} x={cx + dx} y={1160} h={300} color="#05070d" baroque hat={i % 2 === 0} dir={-1} run={0.35} phase={i * 1.5} />
        ))}
      </Layer>
      <Layer depth={1} dur={115}>
        <Person x={820} y={1320} h={400} color="#030409" baroque hat dir={-1} arms={f > 72 && f < 100 ? "wave" : "down"} />
        <Svg>
          {f >= 62 && coin("c", 830, 820 - pop * 120, 26, f * 0.5, 1 - interpolate(f, [100, 112], [0, 1], CLAMP))}
          <text x={830} y={730 - pop * 120} textAnchor="middle" fontFamily="Caladea" fontSize={64} fill={PAL.warm} opacity={pop * (1 - interpolate(f, [100, 112], [0, 1], CLAMP))}>
            + LIVRES
          </text>
        </Svg>
      </Layer>
    </Scene>
  );
};
