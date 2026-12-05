import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, Focus, Layer, Person, PAL, Scene } from "../../common";
import { Death, EYES } from "../../characters";
import { Candle, Card, coin, Room, show, Svg } from "../art";

// 1726: a long table of empty chairs, and Charlotte at the head of it, 96 and very rich.
const Table: React.FC = () => {
  const chairs: React.ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const k = i / 4; // 0 near, 1 far
    const y = 1480 - k * 520;
    const half = 470 - k * 300;
    const s = 1 - k * 0.6;
    for (const side of [-1, 1]) {
      const x = 540 + side * (half + 40 * s);
      chairs.push(
        <g key={`${i}${side}`} fill="#1c120b" stroke="#3a2618" strokeWidth={3}>
          <rect x={x - 45 * s} y={y - 230 * s} width={90 * s} height={170 * s} rx={10 * s} />
          <rect x={x - 55 * s} y={y - 70 * s} width={110 * s} height={30 * s} />
        </g>,
      );
    }
  }
  return (
    <Svg>
      {chairs}
      <path d="M 50 1480 L 1030 1480 L 700 960 L 380 960 Z" fill="#3a2414" stroke="#5a3b22" strokeWidth={4} />
      <path d="M 50 1480 L 1030 1480 L 1030 1520 L 50 1520 Z" fill="#24160c" />
    </Svg>
  );
};

export const LastScene: React.FC = () => {
  const f = useCurrentFrame();
  const rain = f >= 190 && f < 285;
  return (
    <Scene>
      <Focus frames={[110, 140, 400, 401]} x={540} y={820} scale={1.6}>
        <Layer depth={0.3} dur={360}>
          <Room seed="tl-room" />
          <Svg>
            {/* the doorway at the back */}
            <rect x={660} y={560} width={130} height={300} fill="#020205" stroke="#3a2618" strokeWidth={6} />
          </Svg>
        </Layer>
        <Layer depth={0.45} dur={360}>
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [318, 345], [0, 1], CLAMP) }}>
            <Death id="tl-death" x={725} y={600} height={250} eyes={EYES.neutral} showBook={false} sway={0.2} />
          </div>
        </Layer>
        <Layer depth={0.6} dur={360}>
          <Person x={540} y={960} h={250} color="#05060b" baroque dress lean={10} arms={f > 292 && f < 340 ? "wave" : "down"} />
          <Svg>
            <line x1={590} y1={830} x2={610} y2={962} stroke="#05060b" strokeWidth={6} />
          </Svg>
          <Table />
          <Svg>
            {new Array(16).fill(0).map((_, i) => coin(i, 470 + (i % 8) * 18 + (i > 7 ? 8 : 0), 1000 - (i > 7 ? 10 : 0), 12, 1.3))}
            {rain &&
              new Array(24).fill(0).map((_, i) => {
                const t0 = 190 + random(`rt${i}`) * 70;
                const k = (f - t0) / 25;
                if (k < 0 || k > 1) return null;
                return coin(`r${i}`, 380 + random(`rx${i}`) * 320, 560 + k * 420, 12, f * 0.4 + i);
              })}
          </Svg>
          <Candle x={400} y={1060} s={0.6} seed="tl1" />
          <Candle x={680} y={1060} s={0.6} seed="tl2" />
        </Layer>
      </Focus>
      <Card text="1726" top={230} size={110} opacity={show(f, [5, 20, 95, 110])} />
      <Card text="96" sub="YEARS OLD" top={260} size={150} color={PAL.warm} opacity={show(f, [118, 128, 168, 178])} />
      <Card text="73,000+ LIVRES" sub="A YEAR" top={250} size={96} color={PAL.warm} opacity={show(f, [196, 206, 280, 292])} />
    </Scene>
  );
};
