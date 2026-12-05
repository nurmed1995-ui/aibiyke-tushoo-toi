import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
export const EASE = Easing.bezier(0.33, 1, 0.68, 1);

export const PAL = {
  skyTop: "#03060f",
  skyBottom: "#0f2140",
  sea: "#050d1c",
  wave: "#1d3a63",
  ink: "#070b16",
  rim: "#2a3d73",
  warm: "#ffc46b",
  warmDeep: "#c9742a",
  eye: "#aef3ff",
  ice: "#d6ecff",
  paper: "#eadfc4",
};

// Opaque scene background; crossfades between scenes live in TitanicShort.
export const Scene: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <AbsoluteFill style={{ background: "#000" }}>{children}</AbsoluteFill>;

// Camera push-in on a point of interest: frames = [in start, in end, out start, out end].
export const Focus: React.FC<{
  frames: [number, number, number, number];
  x: number;
  y: number;
  scale: number;
  tx?: number;
  ty?: number;
  children: React.ReactNode;
}> = ({ frames, x, y, scale, tx = W / 2, ty = 760, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, frames, [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const s = 1 + (scale - 1) * k;
  // The focal point glides from where it is to (tx, ty) as the camera pushes in.
  const px = x + (tx - x) * k;
  const py = y + (ty - y) * k;
  return (
    <AbsoluteFill
      style={{
        scale: s,
        translate: `${px - (W / 2 + (x - W / 2) * s)}px ${py - (H / 2 + (y - H / 2) * s)}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// 2.5D parallax: deeper layers (higher depth) drift and push in more over the scene.
export const Layer: React.FC<{
  depth: number;
  dur: number;
  driftX?: number;
  driftY?: number;
  push?: number;
  children: React.ReactNode;
}> = ({ depth, dur, driftX = 0, driftY = 0, push = 0.08, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  return (
    <AbsoluteFill
      style={{
        translate: `${-driftX * depth * p}px ${-driftY * depth * p}px`,
        scale: 1 + push * depth * p,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Sky: React.FC<{ horizon?: number; seed?: string }> = ({
  horizon = 1050,
  seed = "sky",
}) => {
  const f = useCurrentFrame();
  // April 14, 1912 was a moonless night: stars only.
  const stars = new Array(170).fill(0).map((_, i) => ({
    x: random(`${seed}x${i}`) * W,
    y: random(`${seed}y${i}`) * horizon,
    r: 0.8 + random(`${seed}r${i}`) * 2.2,
    tw: random(`${seed}t${i}`) * Math.PI * 2,
  }));
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id={`${seed}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PAL.skyTop} />
          <stop offset="1" stopColor={PAL.skyBottom} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${seed}-g)`} />
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#e8f2ff"
          opacity={0.35 + 0.65 * Math.abs(Math.sin(f / 18 + s.tw))}
        />
      ))}
    </svg>
  );
};

export const Ocean: React.FC<{ top?: number; seed?: string }> = ({
  top = 1050,
  seed = "sea",
}) => {
  const f = useCurrentFrame();
  const lines = new Array(16).fill(0).map((_, i) => {
    const y = top + Math.pow(i / 15, 1.6) * (H - top);
    const amp = 2 + i * 0.9;
    let d = `M -20 ${y}`;
    for (let x = -20; x <= W + 20; x += 30) {
      d += ` L ${x} ${y + Math.sin(x / (60 + i * 6) + f / 14 + i) * amp}`;
    }
    return (
      <path
        key={i}
        d={d}
        stroke={PAL.wave}
        strokeWidth={1 + i * 0.25}
        fill="none"
        opacity={0.25 + i * 0.03}
      />
    );
  });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id={`${seed}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1a33" />
          <stop offset="1" stopColor={PAL.sea} />
        </linearGradient>
      </defs>
      <rect y={top} width={W} height={H - top} fill={`url(#${seed}-g)`} />
      {lines}
    </svg>
  );
};

export const Railing: React.FC<{ y: number; color?: string }> = ({
  y,
  color = PAL.ink,
}) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <rect x={-10} y={y} width={W + 20} height={16} rx={6} fill={color} />
    <rect
      x={-10}
      y={y}
      width={W + 20}
      height={3}
      fill={PAL.rim}
      opacity={0.8}
    />
    <rect x={-10} y={y + 110} width={W + 20} height={8} fill={color} />
    {new Array(28).fill(0).map((_, i) => (
      <rect key={i} x={i * 40} y={y + 10} width={7} height={190} fill={color} />
    ))}
  </svg>
);

export const Deck: React.FC<{ top: number; tone?: [string, string] }> = ({
  top,
  tone = ["#141a2b", "#2a2220"],
}) => {
  const planks = new Array(22).fill(0).map((_, i) => {
    const xb = -600 + i * 110;
    return (
      <line
        key={i}
        x1={W / 2 + (xb - W / 2) * 0.25}
        y1={top}
        x2={xb}
        y2={H}
        stroke="#000"
        strokeWidth={2}
        opacity={0.35}
      />
    );
  });
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <linearGradient
          id={`deck-g-${tone[0].slice(1)}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0" stopColor={tone[0]} />
          <stop offset="1" stopColor={tone[1]} />
        </linearGradient>
      </defs>
      <rect
        y={top}
        width={W}
        height={H - top}
        fill={`url(#deck-g-${tone[0].slice(1)})`}
      />
      {planks}
    </svg>
  );
};

// Warm deck lamp: the "music and people" light of the film.
export const Lamp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swing?: number;
  id: string;
}> = ({ x, y, scale = 1, swing = 0, id }) => {
  const f = useCurrentFrame();
  const flicker = 0.92 + 0.08 * Math.sin(f / 3.3) * Math.sin(f / 7.1);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={PAL.warm} stopOpacity={0.55 * flicker} />
          <stop
            offset="0.4"
            stopColor={PAL.warmDeep}
            stopOpacity={0.18 * flicker}
          />
          <stop offset="1" stopColor={PAL.warmDeep} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${swing})`}>
        <circle cx={0} cy={40} r={420} fill={`url(#${id}-glow)`} />
        <rect x={-6} y={-200} width={12} height={200} fill={PAL.ink} />
        <path d="M -34 0 L 34 0 L 24 80 L -24 80 Z" fill="#20160c" />
        <rect
          x={-22}
          y={8}
          width={44}
          height={66}
          rx={6}
          fill={PAL.warm}
          opacity={flicker}
        />
        <path d="M -40 0 L 40 0 L 0 -34 Z" fill={PAL.ink} />
      </g>
    </svg>
  );
};

// Ship in side view: hull, superstructure, four funnels, lit portholes.
export const Ship: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tilt?: number;
  lights?: number;
}> = ({ x, y, scale = 1, tilt = 0, lights = 1 }) => {
  const ports = [];
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 46; i++) {
      if (random(`port${row}-${i}`) < 0.25) continue;
      ports.push(
        <rect
          key={`${row}-${i}`}
          x={60 + i * 26}
          y={70 + row * 34}
          width={9}
          height={7}
          fill={PAL.warm}
          opacity={0.85 * lights}
        />,
      );
    }
  }
  return (
    <svg
      width={W}
      height={H}
      style={{ position: "absolute", overflow: "visible" }}
    >
      <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${330 + i * 190} ${-210})`}>
            <path d="M 0 0 L 70 0 L 76 150 L -6 150 Z" fill="#c8913f" />
            <path d="M 52 0 L 70 0 L 76 150 L 58 150 Z" fill="#8a5c24" />
            <rect x={-2} y={0} width={74} height={26} fill="#05060a" />
          </g>
        ))}
        <rect x={150} y={-70} width={1000} height={70} fill="#e8ebf0" />
        <rect x={150} y={-14} width={1000} height={14} fill="#b9c1cd" />
        <rect x={200} y={-110} width={860} height={40} fill="#d6dbe3" />
        {new Array(30).fill(0).map((_, i) => (
          <rect
            key={i}
            x={170 + i * 32}
            y={-52}
            width={14}
            height={16}
            fill={PAL.warm}
            opacity={0.9 * lights}
          />
        ))}
        <path d="M 0 0 L 1300 0 L 1250 180 L 70 180 Z" fill="#06080d" />
        <rect x={20} y={0} width={1270} height={10} fill="#f2f4f7" />
        {ports}
      </g>
    </svg>
  );
};

export const Iceberg: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <svg
    width={W}
    height={H}
    style={{ position: "absolute", overflow: "visible" }}
  >
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M 0 300 L 60 150 L 140 120 L 190 20 L 260 90 L 330 60 L 420 180 L 470 300 Z"
        fill="#8fb4d6"
      />
      <path
        d="M 190 20 L 260 90 L 220 300 L 140 120 Z"
        fill={PAL.ice}
        opacity={0.85}
      />
      <path
        d="M 330 60 L 420 180 L 360 300 L 300 160 Z"
        fill="#b9d6ef"
        opacity={0.7}
      />
      <path
        d="M 0 300 L 470 300 L 430 340 L 40 340 Z"
        fill="#0b2443"
        opacity={0.8}
      />
    </g>
  </svg>
);

export const Note: React.FC<{
  x: number;
  y: number;
  size: number;
  opacity: number;
  glyph?: string;
}> = ({ x, y, size, opacity, glyph = "♪" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontSize: size,
      color: PAL.warm,
      opacity,
      textShadow: `0 0 18px ${PAL.warm}, 0 0 40px ${PAL.warmDeep}`,
      fontFamily: "DejaVu Sans",
    }}
  >
    {glyph}
  </div>
);

// Notes drifting up from a source point; `start` delays their appearance.
export const NoteStream: React.FC<{
  x: number;
  y: number;
  start?: number;
  count?: number;
  spread?: number;
}> = ({ x, y, start = 0, count = 10, spread = 260 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const born = start + i * 14;
        const t = (f - born) / 110;
        if (t < 0 || t > 1) return null;
        return (
          <Note
            key={i}
            glyph={i % 3 === 0 ? "♫" : "♪"}
            x={x + (random(`nx${i}`) - 0.5) * spread + Math.sin(t * 6 + i) * 30}
            y={y - t * 520}
            size={46 + random(`ns${i}`) * 34}
            opacity={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 0.8, 0])}
          />
        );
      })}
    </>
  );
};

// Cold air particles drifting across the frame.
export const ColdAir: React.FC<{ seed?: string; count?: number }> = ({
  seed = "air",
  count = 40,
}) => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {new Array(count).fill(0).map((_, i) => {
        const sx = random(`${seed}ax${i}`) * W;
        const sy = random(`${seed}ay${i}`) * H;
        const sp = 0.4 + random(`${seed}as${i}`) * 1.2;
        const xx = ((((sx + f * sp * 2) % (W + 40)) + W + 40) % (W + 40)) - 20;
        return (
          <circle
            key={i}
            cx={xx}
            cy={sy + Math.sin(f / 30 + i) * 12}
            r={1.5 + random(`${seed}ar${i}`) * 3}
            fill="#cfe3ff"
            opacity={0.18}
          />
        );
      })}
    </svg>
  );
};

const deg = (a: number) => (a * Math.PI) / 180;
// Two-segment limb from a joint; angles in degrees, 0 = straight down, positive = forward.
const limb = (
  x: number,
  y: number,
  a1: number,
  l1: number,
  a2: number,
  l2: number,
) => {
  const kx = x + Math.sin(deg(a1)) * l1;
  const ky = y + Math.cos(deg(a1)) * l1;
  return `M ${x} ${y} L ${kx} ${ky} L ${kx + Math.sin(deg(a1 + a2)) * l2} ${ky + Math.cos(deg(a1 + a2)) * l2}`;
};

export type Arms = "down" | "run" | "wave" | "reach";

/** 1912 passenger silhouette, 200 units tall with feet at (x, y); runs and waves. */
export const Person: React.FC<{
  x: number;
  y: number;
  h: number;
  color?: string;
  lean?: number;
  dir?: 1 | -1;
  run?: number; // 0 = standing, 1 = running
  phase?: number;
  arms?: Arms;
  dress?: boolean;
  hat?: boolean;
  baroque?: boolean; // c. 1700: tricorn, long coat and wig; fontange and wide skirt for women
}> = ({
  x,
  y,
  h,
  color = PAL.ink,
  lean = 0,
  dir = 1,
  run = 0,
  phase = 0,
  arms = "down",
  dress = false,
  hat = false,
  baroque = false,
}) => {
  const f = useCurrentFrame();
  const t = f * 0.35 + phase;
  const sw = Math.sin(t) * 34 * run;
  const knee = (i: number) =>
    Math.max(0, Math.sin(t + i * Math.PI + Math.PI / 2)) * 55 * run;
  const arm = (side: 1 | -1): [number, number] => {
    if (arms === "run") return [-side * sw * 1.2, 70];
    if (arms === "wave" && side === 1)
      return [165 + Math.sin(f * 0.5 + phase) * 22, 15];
    if (arms === "wave") return [50, 30];
    if (arms === "reach" && side === 1)
      return [95 + Math.sin(f * 0.2 + phase) * 8, 5];
    return [side * 6 + Math.sin(f * 0.1 + phase) * 4, 10];
  };
  const [ar1, ar2] = arm(1);
  const [al1, al2] = arm(-1);
  const limbs = {
    stroke: color,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
  } as const;
  return (
    <svg
      width={W}
      height={H}
      style={{
        position: "absolute",
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      <g
        transform={`translate(${x} ${y}) scale(${(dir * h) / 200} ${h / 200}) rotate(${lean})`}
      >
        <path
          d={limb(-7, -100, -sw, 50, -knee(1), 50)}
          strokeWidth={11}
          {...limbs}
        />
        <path
          d={limb(7, -100, sw, 50, -knee(0), 50)}
          strokeWidth={11}
          {...limbs}
        />
        <path
          d={limb(-21, -160, al1, 36, al2, 34)}
          strokeWidth={8}
          {...limbs}
        />
        <path
          d="M -23 -164 Q 0 -171 23 -164 L 19 -100 L 24 -62 L -24 -62 L -19 -100 Z"
          fill={color}
        />
        {dress && (
          <path
            d={baroque ? "M -16 -112 L 16 -112 L 46 -2 Q 0 8 -46 -2 Z" : "M -14 -112 L 14 -112 L 34 -10 Q 0 -2 -34 -10 Z"}
            fill={color}
          />
        )}
        {baroque && !dress && <path d="M -22 -112 L 22 -112 L 31 -52 L -31 -52 Z" fill={color} />}
        {baroque && !dress && (
          <>
            <circle cx={-12} cy={-174} r={11} fill={color} />
            <circle cx={12} cy={-174} r={11} fill={color} />
          </>
        )}
        {baroque && dress && <path d="M -9 -194 L 9 -194 L 6 -224 L -6 -224 Z" fill={color} />}
        <rect x={-4} y={-172} width={8} height={10} fill={color} />
        <circle cx={0} cy={-184} r={14} fill={color} />
        {hat && !dress && baroque && <path d="M -26 -190 L 26 -190 L 0 -208 Z" fill={color} />}
        {hat && !dress && !baroque && (
          <path
            d="M -16 -192 L 16 -192 L 13 -196 L 9 -206 L -9 -206 L -13 -196 Z"
            fill={color}
          />
        )}
        {hat && dress && (
          <ellipse cx={2} cy={-194} rx={25} ry={6} fill={color} />
        )}
        <path d={limb(21, -160, ar1, 36, ar2, 34)} strokeWidth={8} {...limbs} />
      </g>
    </svg>
  );
};
