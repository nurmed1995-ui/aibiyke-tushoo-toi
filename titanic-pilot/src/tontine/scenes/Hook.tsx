import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, Focus, Layer, Person, PAL, Scene, Sky } from "../../common";
import { Death, EYES, mixEyes } from "../../characters";
import { Card, coinArc, King, Paris, show, Svg } from "../art";

const CROWD = [80, 190, 300, 420, 560, 680, 800, 920, 1020];

// Paris, 1689: the crowd throws money up to the King's balcony; Death waits in the dark foreground.
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const eyes = mixEyes({ ...EYES.neutral, open: 0.05, glow: 0 }, EYES.wide, interpolate(f, [150, 160], [0, 1], CLAMP));
  return (
    <Scene>
      <Focus frames={[145, 180, 400, 401]} x={170} y={1043} scale={1.6}>
        <Layer depth={0.2} dur={210}>
          <Sky seed="th-sky" horizon={1150} />
        </Layer>
        <Layer depth={0.35} dur={210}>
          <Paris y={1180} seed="th-paris" />
        </Layer>
        <Layer depth={0.55} dur={210}>
          <Svg>
            <rect x={560} y={890} width={330} height={26} fill={PAL.ink} />
            {new Array(9).fill(0).map((_, i) => (
              <rect key={i} x={572 + i * 38} y={916} width={12} height={60} fill={PAL.ink} />
            ))}
            <rect x={560} y={976} width={330} height={20} fill={PAL.ink} />
          </Svg>
          <Svg>
            <defs>
              <radialGradient id="th-lantern">
                <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.7} />
                <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
              </radialGradient>
            </defs>
            <circle cx={760} cy={720} r={300} fill="url(#th-lantern)" />
          </Svg>
          <King x={760} y={850} s={1.6} arm={interpolate(f, [18, 40], [0, 1], { ...CLAMP, easing: EASE })} />
          {/* the royal decree unrolls over the balcony */}
          <Svg>
            <rect x={600} y={900} width={250} height={interpolate(f, [18, 42], [20, 250], { ...CLAMP, easing: EASE })} fill={PAL.paper} stroke="#8f6118" strokeWidth={5} />
            <text x={725} y={990} textAnchor="middle" fontFamily="Caladea" fontSize={40} fill="#5a1410" opacity={interpolate(f, [34, 44], [0, 1], CLAMP)}>TONTINE</text>
            <text x={725} y={1040} textAnchor="middle" fontFamily="Caladea" fontSize={40} fill="#5a1410" opacity={interpolate(f, [34, 44], [0, 1], CLAMP)}>ROYALE</text>
            <circle cx={725} cy={1100} r={22} fill="#9c1d1d" opacity={interpolate(f, [40, 46], [0, 1], CLAMP)} />
          </Svg>
        </Layer>
        <Layer depth={0.8} dur={210}>
          <Svg>
            {CROWD.flatMap((x, i) =>
              [0, 1].map((k) => coinArc(`c${i}-${k}`, f, 24 + ((i * 13) % 50) + k * 60, 34, [x, 1130], [700, 640], 13, 260)),
            )}
          </Svg>
          {CROWD.map((x, i) => (
            <Person
              key={i}
              x={x}
              y={1330 + (i % 2) * 40}
              h={250 + (i % 3) * 20}
              color="#05070d"
              baroque
              dress={i % 3 === 1}
              hat={i % 2 === 0}
              arms={i % 3 === 0 ? "wave" : "reach"}
              dir={x < 760 ? 1 : -1}
              phase={i * 1.3}
            />
          ))}
        </Layer>
        <Layer depth={1} dur={210} push={0.1}>
          <Death id="th-death" x={170} y={760} height={1150} eyes={eyes} showBook={false} sway={0.5} />
        </Layer>
      </Focus>
      <Card text="PARIS · 1689" top={230} opacity={show(f, [8, 24, 100, 118])} />
    </Scene>
  );
};
