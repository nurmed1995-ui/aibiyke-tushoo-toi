import React from "react";
import {
  AbsoluteFill,
  Easing,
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

// A distress socket signal, as fired from Titanic: a spark trail climbs, one white flash lights the
// whole deck, then a handful of white stars drift down slowly and burn out. Not a festive firework.
const RISE = 18;
const Rocket: React.FC<{ at: number; x: number; top: number }> = ({ at, x, top }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 120) return null;
  const base = 900;
  const headY = (k: number) =>
    base - (base - top) * Easing.out(Easing.quad)(Math.min(1, Math.max(0, k) / RISE));
  const b = t - RISE; // frames since the burst
  const flash = b >= 0 ? Math.exp(-b / 7) : 0;
  const id = `rk${at}`;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          mixBlendMode: "screen",
          background: `radial-gradient(circle at ${x}px ${top}px, rgba(235,242,255,${0.6 * flash}) 0%, rgba(190,210,255,${0.22 * flash}) 30%, rgba(0,0,0,0) 80%)`,
        }}
      />
      <svg width={W} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <defs>
          <filter id={id} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        {/* smoke left by the climb, drifting with the wind */}
        <path
          d={`M ${x} ${base} Q ${x + 4 + t * 0.3} ${(base + top) / 2} ${x + 10 + t * 0.6} ${headY(t)}`}
          stroke="#aab3c8"
          strokeWidth={5 + t * 0.08}
          fill="none"
          opacity={interpolate(t, [0, RISE, 110], [0.35, 0.3, 0], CLAMP)}
          filter={`url(#${id})`}
        />
        {/* the climbing head and the sparks it sheds */}
        {t < RISE + 8 &&
          new Array(16).fill(0).map((_, i) => {
            const born = i * 1.2;
            const age = t - born;
            if (age < 0 || born > RISE) return null;
            const life = 1 - age / 8;
            if (life <= 0) return null;
            return (
              <circle
                key={i}
                cx={x + (random(`${id}sx${i}`) - 0.5) * 10 + (random(`${id}vx${i}`) - 0.5) * age * 3}
                cy={headY(born) + age * age * 0.5}
                r={2 + life * 2}
                fill="#fff4dc"
                opacity={life * (0.6 + 0.4 * random(`${id}fl${i}-${f}`))}
              />
            );
          })}
        {t < RISE && <circle cx={x} cy={headY(t)} r={6} fill="#fff" />}
        {/* burst core */}
        {b >= 0 && b < 12 && (
          <circle cx={x} cy={top} r={24 + b * 1.5} fill="#ffffff" opacity={flash * flash} filter={`url(#${id})`} />
        )}
        {/* the stars: thrown out a little, then falling slowly with a short glowing trail */}
        {b >= 0 &&
          new Array(9).fill(0).map((_, i) => {
            const a = random(`${id}a${i}`) * Math.PI * 2;
            const sp = 5 + random(`${id}s${i}`) * 9;
            const pos = (k: number) => {
              const d = (1 - Math.pow(0.86, k)) / (1 - 0.86);
              return [x + Math.cos(a) * sp * d, top + Math.sin(a) * sp * d * 0.8 + k * 1.1];
            };
            const life =
              interpolate(b, [0, 55 + random(`${id}l${i}`) * 35], [1, 0], CLAMP) *
              interpolate(b, [2, 8], [0, 1], CLAMP); // hidden inside the flash at first
            if (life <= 0) return null;
            const [cx, cy] = pos(b);
            const [px, py] = pos(Math.max(0, b - 5));
            const flick = 0.7 + 0.3 * random(`${id}f${i}-${f}`);
            return (
              <g key={i} opacity={life * flick}>
                <line x1={px} y1={py} x2={cx} y2={cy} stroke="#e8eeff" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
                <circle cx={cx} cy={cy} r={12} fill="#dfe8ff" opacity={0.5} filter={`url(#${id})`} />
                <circle cx={cx} cy={cy} r={4} fill="#ffffff" />
              </g>
            );
          })}
      </svg>
    </AbsoluteFill>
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
            <Rocket at={30} x={300} top={280} />
            {/* bursts lower and closer, so it stays in frame during the push-in on the lifeboat */}
            <Rocket at={120} x={420} top={520} />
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
