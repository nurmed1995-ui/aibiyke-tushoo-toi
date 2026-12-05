import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import {
  CLAMP,
  Deck,
  EASE,
  Focus,
  Lamp,
  Layer,
  NoteStream,
  PAL,
  Person,
  Scene,
  Sky,
  W,
} from "../common";
import { Musician } from "../characters";

const Wall: React.FC = () => (
  <svg width={W} height={1920} style={{ position: "absolute" }}>
    <rect x={0} y={560} width={W} height={520} fill="#0c111d" />
    {new Array(7).fill(0).map((_, i) => (
      <rect
        key={i}
        x={40 + i * 150}
        y={600}
        width={70}
        height={60}
        rx={30}
        fill={PAL.warm}
        opacity={0.18 + random(`w${i}`) * 0.25}
      />
    ))}
  </svg>
);

// 20–30 s: the band plays under the lamp; the crowd slowly calms.
export const BandScene: React.FC = () => {
  const f = useCurrentFrame();
  const calm = interpolate(f, [0, 220], [1, 0.15], CLAMP);
  return (
    <Scene>
      <Focus frames={[78, 108, 180, 210]} x={540} y={1000} scale={1.6} ty={860}>
        <Layer depth={0.2} dur={300}>
          <Sky seed="s4" horizon={600} />
        </Layer>
        <Layer depth={0.4} dur={300}>
          <Wall />
        </Layer>
        <Layer depth={0.6} dur={300}>
          <Deck top={1060} />
        </Layer>
        <Layer depth={0.7} dur={300}>
          <Lamp id="l4" x={540} y={470} scale={1.3} />
        </Layer>
        <Layer depth={0.85} dur={300} push={0.14}>
          <Musician x={170} y={1110} h={360} inst="bass" phase={1} />
          <Musician x={330} y={1100} h={350} inst="cello" phase={2} />
          <Musician x={750} y={1100} h={350} inst="cello" phase={3} />
          <Musician x={910} y={1110} h={360} inst="cello" phase={4} />
          <Musician x={360} y={1240} h={420} inst="violin" phase={5} />
          <Musician x={720} y={1240} h={420} inst="violin" phase={6} />
          <Musician
            x={880}
            y={1300}
            h={300}
            inst="violin"
            phase={7}
            lit={0.6}
          />
          <Musician
            x={540}
            y={1290}
            h={480}
            inst="violin"
            phase={0}
            lit={1.7}
          />
        </Layer>
        <Layer depth={1.6} dur={300}>
          {new Array(7).fill(0).map((_, i) => (
            <Person
              key={i}
              x={60 + i * 165}
              y={1960 + Math.sin(f / 3 + i) * 14 * calm}
              h={520}
              lean={Math.sin(f / 5 + i) * 6 * calm}
              color="#04060c"
            />
          ))}
        </Layer>
        <NoteStream x={540} y={820} start={10} count={18} spread={600} />
      </Focus>
      <AbsoluteFill
        style={{
          alignItems: "center",
          paddingTop: 300,
          opacity: interpolate(f, [80, 96, 170, 186], [0, 1, 1, 0], CLAMP),
          translate: interpolate(f, [80, 100], ["0px 20px", "0px 0px"], {
            ...CLAMP,
            easing: EASE,
          }),
        }}
      >
        <div
          style={{
            fontFamily: "Caladea",
            fontSize: 58,
            letterSpacing: 4,
            color: "#f4ead2",
            background: "rgba(5,8,16,0.7)",
            padding: "10px 28px",
            border: `2px solid ${PAL.warm}`,
          }}
        >
          WALLACE HARTLEY · 33
        </div>
        <div style={{ width: 3, height: 60, background: PAL.warm }} />
      </AbsoluteFill>
    </Scene>
  );
};
