import React from "react";
import { useCurrentFrame } from "remotion";
import { PAL } from "./common";

export type EyeState = {
  open: number; // 0 closed .. 1 open
  size: number; // 1 normal, >1 wide
  angry: number; // 0..1 inward slant
  happy: number; // 0..1 crossfade to ^ ^ arcs
  glow: number; // 0..1.4 brightness
  lookX: number;
  lookY: number;
};

export const EYES = {
  neutral: {
    open: 1,
    size: 1,
    angry: 0,
    happy: 0,
    glow: 1,
    lookX: 0,
    lookY: 0,
  },
  down: {
    open: 0.7,
    size: 1,
    angry: 0,
    happy: 0,
    glow: 0.9,
    lookX: 0,
    lookY: 9,
  },
  wide: {
    open: 1,
    size: 1.35,
    angry: 0,
    happy: 0,
    glow: 1.4,
    lookX: 0,
    lookY: -2,
  },
  happy: {
    open: 1,
    size: 1,
    angry: 0,
    happy: 1,
    glow: 1.1,
    lookX: 0,
    lookY: 0,
  },
  angry: {
    open: 0.55,
    size: 1,
    angry: 1,
    happy: 0,
    glow: 0.7,
    lookX: 0,
    lookY: 2,
  },
  soft: {
    open: 0.6,
    size: 0.95,
    angry: 0,
    happy: 0,
    glow: 0.8,
    lookX: 0,
    lookY: 4,
  },
} satisfies Record<string, EyeState>;

export const mixEyes = (a: EyeState, b: EyeState, t: number): EyeState => {
  const k = Math.min(1, Math.max(0, t));
  const m = (x: number, y: number) => x + (y - x) * k;
  return {
    open: m(a.open, b.open),
    size: m(a.size, b.size),
    angry: m(a.angry, b.angry),
    happy: m(a.happy, b.happy),
    glow: m(a.glow, b.glow),
    lookX: m(a.lookX, b.lookX),
    lookY: m(a.lookY, b.lookY),
  };
};

const Eye: React.FC<{
  cx: number;
  cy: number;
  side: 1 | -1;
  s: EyeState;
  blink: number;
  id: string;
}> = ({ cx, cy, side, s, blink, id }) => {
  const r = 13 * s.size;
  const ry = Math.max(1.2, r * s.open * blink);
  const tilt = side * 22 * s.angry;
  return (
    <g transform={`translate(${cx + s.lookX} ${cy + s.lookY}) rotate(${tilt})`}>
      <g opacity={1 - s.happy}>
        <ellipse
          rx={r * 2.3}
          ry={ry * 2.3}
          fill={PAL.eye}
          opacity={0.35 * s.glow}
          filter={`url(#${id}-blur)`}
        />
        <ellipse rx={r} ry={ry} fill={PAL.eye} opacity={Math.min(1, s.glow)} />
        {s.angry > 0 && (
          <rect
            x={-r * 1.6}
            y={-r * 1.6}
            width={r * 3.2}
            height={r * 1.6 * s.angry}
            fill="#000"
          />
        )}
      </g>
      <g opacity={s.happy}>
        <path
          d={`M ${-r} 4 Q 0 ${-r * 1.4} ${r} 4`}
          stroke={PAL.eye}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          filter={`url(#${id}-blur)`}
          opacity={0.6}
        />
        <path
          d={`M ${-r} 4 Q 0 ${-r * 1.4} ${r} 4`}
          stroke={PAL.eye}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

/**
 * Death: a tall hood with no face, only two soft eye-lights. No scythe;
 * a notebook of names instead. Rendered in a 400x900 box.
 */
export const Death: React.FC<{
  id: string;
  x: number;
  y: number;
  height: number;
  eyes: EyeState;
  book?: number; // 0 closed .. 1 open
  showBook?: boolean;
  sway?: number;
  hemBounce?: number;
}> = ({
  id,
  x,
  y,
  height,
  eyes,
  book = 0,
  showBook = true,
  sway = 1,
  hemBounce = 0,
}) => {
  const f = useCurrentFrame();
  const scale = height / 900;
  // Blink roughly every 3.5 s.
  const bp = f % 105;
  const blink = bp < 4 ? Math.abs(bp - 2) / 2 : 1;
  let hem = "";
  for (let i = 0; i <= 12; i++) {
    const hx = 392 - i * 32;
    hem += ` L ${hx} ${880 + Math.sin(i * 1.3 + f / 9) * 8 * sway - Math.abs(hemBounce) * (i % 2 ? 10 : 0)}`;
  }
  const cloak = `M200,30 C270,30 320,110 330,220 C338,300 360,340 372,420 C392,560 396,740 392,880 ${hem} C4,740 8,560 28,420 C40,340 62,300 70,220 C80,110 130,30 200,30 Z`;
  return (
    <svg
      width={400 * scale}
      height={900 * scale}
      viewBox="0 0 400 900"
      style={{
        position: "absolute",
        left: x - 200 * scale,
        top: y,
        overflow: "visible",
        rotate: `${Math.sin(f / 40) * 1.2 * sway}deg`,
        transformOrigin: "50% 100%",
      }}
    >
      <defs>
        <filter
          id={`${id}-blur`}
          x="-200%"
          y="-200%"
          width="500%"
          height="500%"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <radialGradient id={`${id}-face`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#060914" />
        </radialGradient>
        <linearGradient id={`${id}-cloak`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1b2a57" />
          <stop offset="0.45" stopColor="#0b1430" />
          <stop offset="1" stopColor="#060b1d" />
        </linearGradient>
      </defs>
      <path
        d={cloak}
        fill={`url(#${id}-cloak)`}
        stroke={PAL.rim}
        strokeWidth={3}
      />
      <path
        d="M200,60 C150,62 110,130 104,230 C140,200 260,200 296,230 C290,130 250,62 200,60 Z"
        fill="#081026"
        opacity={0.6}
      />
      <ellipse cx={200} cy={228} rx={80} ry={100} fill={`url(#${id}-face)`} />
      <Eye id={id} cx={166} cy={222} side={1} s={eyes} blink={blink} />
      <Eye id={id} cx={234} cy={222} side={-1} s={eyes} blink={blink} />
      <path
        d="M85,340 C55,450 118,535 190,548 L196,505 C140,492 112,432 122,352 Z"
        fill="#0a1233"
        stroke={PAL.rim}
        strokeWidth={2}
      />
      <path
        d="M315,340 C345,450 282,535 210,548 L204,505 C260,492 288,432 278,352 Z"
        fill="#0a1233"
        stroke={PAL.rim}
        strokeWidth={2}
      />
      {showBook && (
        <g transform="translate(200 520) rotate(-4)">
          <g transform={`scale(${0.35 + 0.65 * book} 1)`}>
            <rect
              x={-74}
              y={-48}
              width={148}
              height={96}
              rx={6}
              fill="#3b2416"
            />
            <rect
              x={-68}
              y={-43}
              width={66}
              height={86}
              fill={PAL.paper}
              opacity={book}
            />
            <rect
              x={2}
              y={-43}
              width={66}
              height={86}
              fill={PAL.paper}
              opacity={book}
            />
            {new Array(7).fill(0).map((_, i) => (
              <g key={i} opacity={book}>
                <rect
                  x={-60}
                  y={-34 + i * 11}
                  width={46 - (i % 3) * 8}
                  height={3}
                  fill="#6d5a40"
                />
                <rect
                  x={10}
                  y={-34 + i * 11}
                  width={50 - (i % 2) * 12}
                  height={3}
                  fill="#6d5a40"
                />
              </g>
            ))}
          </g>
          <ellipse cx={-72} cy={10} rx={16} ry={20} fill="#141c38" />
          <ellipse cx={72} cy={10} rx={16} ry={20} fill="#141c38" />
        </g>
      )}
    </svg>
  );
};

export type Instrument = "violin" | "cello" | "bass";

/** A musician silhouette lit from the lamp, bowing in time. */
export const Musician: React.FC<{
  x: number;
  y: number;
  h: number;
  inst: Instrument;
  phase?: number;
  tempo?: number;
  lit?: number;
}> = ({ x, y, h, inst, phase = 0, tempo = 1, lit = 1 }) => {
  const f = useCurrentFrame();
  const bow = Math.sin((f * tempo) / 7 + phase) * 16;
  const sway = Math.sin((f * tempo) / 22 + phase) * 2;
  const body = "#0b0e18";
  const rim = `rgba(255,196,107,${0.55 * lit})`;
  return (
    <svg
      width={400}
      height={600}
      viewBox="-200 -460 400 600"
      style={{
        position: "absolute",
        left: x - 200 * (h / 400),
        top: y - 460 * (h / 400),
        width: 400 * (h / 400),
        height: 600 * (h / 400),
        overflow: "visible",
      }}
    >
      <g transform={`rotate(${sway})`}>
        <circle
          cx={0}
          cy={-380}
          r={30}
          fill={body}
          stroke={rim}
          strokeWidth={2}
        />
        <rect x={-34} y={-428} width={68} height={22} rx={6} fill="#05060a" />
        <path
          d="M -48 -345 Q 0 -360 48 -345 L 58 -170 L 40 0 L -40 0 L -58 -170 Z"
          fill={body}
          stroke={rim}
          strokeWidth={2}
        />
        <path d="M -8 -345 L 0 -320 L 8 -345 Z" fill="#e8e4da" opacity={0.8} />
        {inst === "violin" && (
          <g>
            <g transform="translate(-30 -322) rotate(-28)">
              <ellipse
                cx={0}
                cy={0}
                rx={22}
                ry={44}
                fill="#7a3d18"
                stroke={rim}
                strokeWidth={2}
              />
              <rect x={-4} y={-90} width={8} height={56} fill="#2a1408" />
            </g>
            <g transform={`translate(20 -300) rotate(${-70 + bow})`}>
              <rect x={0} y={-2} width={140} height={4} fill="#d9c8a0" />
            </g>
          </g>
        )}
        {inst === "cello" && (
          <g>
            <g transform="translate(0 -150)">
              <ellipse
                cx={0}
                cy={0}
                rx={46}
                ry={90}
                fill="#6b3414"
                stroke={rim}
                strokeWidth={2}
              />
              <rect x={-5} y={-200} width={10} height={120} fill="#2a1408" />
            </g>
            <g transform={`translate(${-70 + bow * 2} -150) rotate(-8)`}>
              <rect x={0} y={-2} width={150} height={5} fill="#d9c8a0" />
            </g>
          </g>
        )}
        {inst === "bass" && (
          <g>
            <g transform="translate(10 -170)">
              <ellipse
                cx={0}
                cy={0}
                rx={58}
                ry={120}
                fill="#5a2c10"
                stroke={rim}
                strokeWidth={2}
              />
              <rect x={-6} y={-260} width={12} height={150} fill="#2a1408" />
            </g>
            <g transform={`translate(${-75 + bow * 2} -160) rotate(-10)`}>
              <rect x={0} y={-2} width={160} height={5} fill="#d9c8a0" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
