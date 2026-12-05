import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, Layer, Scene, Sky } from "../../common";
import { Death, EYES, mixEyes } from "../../characters";
import { Svg } from "../art";

// Today: Death under a life insurance billboard, pleased with the name.
const City: React.FC = () => {
  const blocks: React.ReactNode[] = [];
  let x = -20;
  let i = 0;
  while (x < 1100) {
    const w = 120 + random(`ow${i}`) * 140;
    const h = 380 + random(`oh${i}`) * 520;
    blocks.push(
      <g key={i}>
        <rect x={x} y={1250 - h} width={w} height={h} fill="#0a0e1c" />
        {new Array(Math.floor(h / 60)).fill(0).flatMap((_, r) =>
          new Array(Math.floor(w / 40)).fill(0).map((_, c) =>
            random(`ol${i}-${r}-${c}`) < 0.3 ? (
              <rect key={`${r}-${c}`} x={x + 12 + c * 40} y={1250 - h + 20 + r * 60} width={18} height={28} fill={random(`oc${i}${r}${c}`) < 0.5 ? "#ffd99a" : "#9fc4ff"} opacity={0.6} />
            ) : null,
          ),
        )}
      </g>,
    );
    x += w + 6;
    i++;
  }
  return <Svg>{blocks}</Svg>;
};

export const OutroScene: React.FC = () => {
  const f = useCurrentFrame();
  // the sign stutters on as Death says the words
  const on = f >= 108 || (f >= 100 && f < 103) || (f >= 105 && f < 107) ? 1 : 0.08;
  const look = interpolate(f, [88, 100, 118, 128], [0, 1, 1, 0], CLAMP);
  const eyes = mixEyes(mixEyes(EYES.neutral, { ...EYES.neutral, lookY: -10, lookX: 6 }, look), EYES.happy, interpolate(f, [128, 140], [0, 1], CLAMP));
  return (
    <Scene>
      <Layer depth={0.2} dur={185}>
        <Sky seed="to-sky" horizon={1000} />
      </Layer>
      <Layer depth={0.4} dur={185}>
        <City />
      </Layer>
      <Layer depth={0.6} dur={185}>
        <Svg>
          <rect x={150} y={330} width={780} height={330} rx={8} fill="#11151f" stroke="#2c3344" strokeWidth={8} />
          <rect x={530} y={660} width={20} height={600} fill="#1a1f2b" />
          <rect x={170} y={350} width={740} height={290} fill="#0e4a5c" opacity={on} />
        </Svg>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 400, opacity: on }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 92, color: "#fff", letterSpacing: 2 }}>LIFE INSURANCE</div>
          <div style={{ fontFamily: "Inter", fontWeight: 400, fontSize: 44, color: "#cfeaf2", marginTop: 14 }}>Protect the ones you love.</div>
        </AbsoluteFill>
        <Svg>
          <rect y={1250} width={1080} height={670} fill="#0b0d14" />
          <rect y={1250} width={1080} height={12} fill="#232838" />
        </Svg>
      </Layer>
      <Layer depth={1} dur={185}>
        <Death id="to-death" x={540} y={720} height={1000} eyes={eyes} book={interpolate(f, [150, 175], [1, 0], CLAMP)} sway={0.4} />
      </Layer>
    </Scene>
  );
};
