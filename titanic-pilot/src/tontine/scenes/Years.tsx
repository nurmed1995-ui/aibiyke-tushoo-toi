import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, Focus, Layer, PAL, Scene } from "../../common";
import { Card, CoinStack, Ledger, show, Svg } from "../art";

// Death's ledger: name after name crossed out, faster and faster; Charlotte's pile grows.
export const YearsScene: React.FC = () => {
  const f = useCurrentFrame();
  const crossed = interpolate(f, [20, 60, 120, 200], [0, 2, 8, 17], CLAMP);
  const r = Math.min(16, Math.floor(crossed));
  const p = crossed >= 17 ? 1 : crossed - r;
  const tipX = (r < 9 ? 120 : 570) - 10 + 330 * p;
  const tipY = 420 + (r % 9) * 78 - 4;
  return (
    <Scene>
      <Focus frames={[192, 225, 400, 401]} x={720} y={1044} scale={1.5}>
        <Layer depth={0.3} dur={225}>
          <Svg>
            <rect width={1080} height={1920} fill="#160f0a" />
          </Svg>
        </Layer>
        <Layer depth={0.6} dur={225}>
          <Ledger crossed={crossed} />
          {/* Death's quill: a long goose feather, nib on the line it is crossing */}
          <Svg>
            <g transform={`translate(${tipX} ${tipY}) rotate(-38)`}>
              <path d="M 0 0 L 40 -6 L 40 6 Z" fill="#2b1d10" />
              <path d="M 40 0 Q 160 -46 330 -18 Q 200 -8 40 0 Z" fill="#efe8d8" stroke="#a89c84" strokeWidth={2} />
              <path d="M 40 0 Q 170 34 330 -18 Q 200 6 40 0 Z" fill="#dcd3c0" stroke="#a89c84" strokeWidth={2} />
              <line x1={30} y1={0} x2={330} y2={-18} stroke="#8c8270" strokeWidth={3} />
            </g>
          </Svg>
        </Layer>
        <Layer depth={0.8} dur={225}>
          <CoinStack x={540} y={1820} n={interpolate(f, [10, 150, 215], [2, 6, 30], CLAMP)} />
        </Layer>
      </Focus>
      <Card text={String(Math.round(interpolate(f, [20, 200], [1690, 1725], CLAMP)))} top={170} size={100} color={PAL.warm} opacity={show(f, [15, 25, 190, 205])} />
    </Scene>
  );
};
