import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  Sequence,
  useCurrentFrame,
} from "remotion";
import {
  CLAMP,
  ColdAir,
  Deck,
  Focus,
  Layer,
  NoteStream,
  PAL,
  Person,
  Scene,
  Sky,
  W,
} from "../common";
import { Death, EYES, mixEyes } from "../characters";

const Lifeboat: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <svg
    width={W}
    height={1920}
    style={{ position: "absolute", overflow: "visible" }}
  >
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -150 -160 Q -150 -230 -90 -230"
        stroke={PAL.ink}
        strokeWidth={14}
        fill="none"
      />
      <path
        d="M 150 -160 Q 150 -230 90 -230"
        stroke={PAL.ink}
        strokeWidth={14}
        fill="none"
      />
      <line
        x1={-90}
        y1={-230}
        x2={-110}
        y2={-30}
        stroke="#9aa3b8"
        strokeWidth={2}
      />
      <line
        x1={90}
        y1={-230}
        x2={110}
        y2={-30}
        stroke="#9aa3b8"
        strokeWidth={2}
      />
      <path
        d="M -170 -30 L 170 -30 Q 150 40 0 50 Q -150 40 -170 -30 Z"
        fill="#d8d2c4"
      />
      <path d="M -170 -30 L 170 -30 L 166 -18 L -166 -18 Z" fill="#7a5a3a" />
    </g>
  </svg>
);

const Rocket: React.FC<{ at: number; x: number }> = ({ at, x }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 70) return null;
  const rise = Math.min(1, t / 18);
  const burst = Math.max(0, (t - 18) / 52);
  return (
    <svg width={W} height={1920} style={{ position: "absolute" }}>
      {rise < 1 && (
        <line
          x1={x}
          y1={900}
          x2={x}
          y2={900 - rise * 620}
          stroke="#fff"
          strokeWidth={4}
          opacity={0.8}
        />
      )}
      {burst > 0 &&
        new Array(22).fill(0).map((_, i) => {
          const a = (i / 22) * Math.PI * 2;
          const d = 40 + burst * 190;
          return (
            <circle
              key={i}
              cx={x + Math.cos(a) * d}
              cy={280 + Math.sin(a) * d + burst * burst * 120}
              r={5}
              fill="#fff"
              opacity={1 - burst}
            />
          );
        })}
    </svg>
  );
};

// 16–25 s: chaos and distress rockets, then silence on Death's face, then music.
export const PanicScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene>
      <Sequence name="Chaos" durationInFrames={192}>
        <AbsoluteFill
          style={{ opacity: interpolate(f, [175, 192], [1, 0], CLAMP) }}
        >
          <Focus frames={[55, 85, 150, 175]} x={250} y={830} scale={1.7}>
            <Layer depth={0.2} dur={192}>
              <Sky seed="s3" horizon={1000} />
            </Layer>
            <Rocket at={30} x={300} />
            <Rocket at={120} x={760} />
            <Layer depth={0.5} dur={192}>
              <Lifeboat x={250} y={860} />
              <Lifeboat x={830} y={860} />
            </Layer>
            <Layer depth={0.8} dur={192}>
              <Deck top={1000} tone={["#33405f", "#4a3d34"]} />
            </Layer>
            <Layer depth={1} dur={192}>
              {new Array(12)
                .fill(0)
                .map((_, i) => {
                  const dir = random(`pd${i}`) < 0.5 ? 1 : -1;
                  const sp = 3 + random(`ps${i}`) * 5;
                  const y = 1090 + random(`py${i}`) * 420;
                  return {
                    i,
                    dir,
                    sp,
                    y,
                    x:
                      ((((random(`px${i}`) * 1300 + dir * f * sp) % 1300) +
                        1300) %
                        1300) -
                      110,
                  };
                })
                .sort((a, b) => a.y - b.y)
                .map(({ i, dir, sp, y, x }) => (
                  <Person
                    key={i}
                    x={x}
                    y={y}
                    h={175 + (y - 1090) * 0.35}
                    color="#010206"
                    dir={dir as 1 | -1}
                    run={i % 5 === 0 ? 0.3 : 1}
                    phase={i * 1.7}
                    lean={dir * 5}
                    arms={i % 5 === 0 ? "wave" : i % 7 === 3 ? "reach" : "run"}
                    dress={i % 3 === 1}
                    hat={i % 2 === 0}
                  />
                ))}
            </Layer>
            <ColdAir seed="a3" />
          </Focus>
        </AbsoluteFill>
      </Sequence>
      <Sequence name="Silence" from={180} durationInFrames={120}>
        <CloseUp />
      </Sequence>
    </Scene>
  );
};

const CloseUp: React.FC = () => {
  const f = useCurrentFrame();
  const eyes = mixEyes(
    EYES.wide,
    { ...EYES.neutral, lookX: -14 },
    interpolate(f, [50, 70], [0, 1], CLAMP),
  );
  return (
    <AbsoluteFill
      style={{
        background: "#02040a",
        opacity: interpolate(f, [0, 14], [0, 1], CLAMP),
      }}
    >
      <Layer depth={1} dur={120} push={0.1}>
        <Death
          id="d3"
          x={540}
          y={120}
          height={2400}
          eyes={eyes}
          showBook={false}
          sway={0.4}
        />
      </Layer>
      <NoteStream x={160} y={1300} start={48} count={6} spread={180} />
    </AbsoluteFill>
  );
};
