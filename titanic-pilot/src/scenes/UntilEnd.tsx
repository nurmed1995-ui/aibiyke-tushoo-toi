import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  Deck,
  Focus,
  Lamp,
  Layer,
  NoteStream,
  Ocean,
  PAL,
  Scene,
  Sky,
  W,
} from "../common";
import { Musician } from "../characters";

const Boat: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg
    width={W}
    height={1920}
    style={{ position: "absolute", overflow: "visible" }}
  >
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M -170 -30 L 170 -30 Q 150 40 0 50 Q -150 40 -170 -30 Z"
        fill="#cfc8b8"
      />
      {[-110, -55, 0, 55, 110].map((px) => (
        <circle key={px} cx={px} cy={-55} r={18} fill={PAL.ink} />
      ))}
    </g>
  </svg>
);

// 35–45 s: the ship lists, the last boat leaves, the band keeps playing.
export const UntilEndScene: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 300], [4, 11], CLAMP);
  const water = interpolate(f, [0, 300], [1920, 1480], CLAMP);
  const boatY = interpolate(f, [0, 150], [760, 1120], CLAMP);
  const away = interpolate(f, [150, 300], [0, 1], CLAMP);
  return (
    <Scene>
      <Focus frames={[80, 100, 150, 175]} x={370} y={1150} scale={1.6}>
        <AbsoluteFill style={{ rotate: `${tilt}deg`, scale: 1.3 }}>
          <Layer depth={0.2} dur={300}>
            <Sky seed="s6" horizon={1000} />
          </Layer>
          <Layer depth={0.4} dur={300}>
            <Ocean top={1000} seed="o6" />
          </Layer>
          <Layer depth={0.5} dur={300}>
            <Boat
              x={860 + away * 120}
              y={boatY + away * 20}
              s={0.8 - away * 0.45}
            />
          </Layer>
          <Layer depth={0.7} dur={300}>
            <Deck top={1150} />
          </Layer>
          <Layer depth={0.75} dur={300}>
            <Lamp
              id="l6"
              x={420}
              y={600}
              scale={1.2}
              swing={Math.sin(f / 18) * 6}
            />
          </Layer>
          <Layer depth={0.9} dur={300} push={0.1}>
            <Musician
              x={250}
              y={1300}
              h={380}
              inst="cello"
              phase={1}
              tempo={0.8}
            />
            <Musician
              x={420}
              y={1330}
              h={430}
              inst="violin"
              phase={0}
              tempo={0.8}
            />
            <Musician
              x={590}
              y={1300}
              h={380}
              inst="violin"
              phase={2}
              tempo={0.8}
            />
            <Musician
              x={740}
              y={1290}
              h={360}
              inst="bass"
              phase={3}
              tempo={0.8}
            />
          </Layer>
          <NoteStream x={430} y={950} start={0} count={20} spread={500} />
        </AbsoluteFill>
        <svg width={W} height={1920} style={{ position: "absolute" }}>
          <rect
            y={water}
            width={W}
            height={1920}
            fill="#061226"
            opacity={0.92}
          />
          <rect y={water} width={W} height={4} fill="#3b6aa6" opacity={0.6} />
        </svg>
      </Focus>
    </Scene>
  );
};
