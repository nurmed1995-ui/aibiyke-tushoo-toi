import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, H, PAL, W } from "../common";

// Art for the tontine short: Paris c. 1700, candlelight and gold.
export const GOLD = "#e3b04b";
const GOLD_DARK = "#8f6118";

// A full-frame SVG to draw <g> pieces into.
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={W} height={H} style={{ position: "absolute", overflow: "visible", ...style }}>
    {children}
  </svg>
);

// A livre coin; `spin` turns it edge-on.
export const coin = (key: React.Key, x: number, y: number, r = 16, spin = 0, opacity = 1) => {
  const rx = Math.max(1.5, r * Math.abs(Math.cos(spin)));
  return (
    <g key={key} opacity={opacity}>
      <ellipse cx={x} cy={y} rx={rx} ry={r} fill={GOLD} stroke={GOLD_DARK} strokeWidth={r * 0.18} />
      <ellipse cx={x} cy={y} rx={rx * 0.6} ry={r * 0.6} fill="none" stroke="#fff3c4" strokeWidth={r * 0.08} opacity={0.7} />
    </g>
  );
};

// Coins flying along an arc from a to b over [t0, t0 + dur].
export const coinArc = (
  key: string,
  f: number,
  t0: number,
  dur: number,
  a: [number, number],
  b: [number, number],
  r = 14,
  lift = 160,
) => {
  const k = (f - t0) / dur;
  if (k < 0 || k > 1) return null;
  const x = a[0] + (b[0] - a[0]) * k;
  const y = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * lift;
  return coin(key, x, y, r, f * 0.4, interpolate(k, [0, 0.1, 0.85, 1], [0, 1, 1, 0]));
};

export const CoinStack: React.FC<{ x: number; y: number; n: number; r?: number }> = ({ x, y, n, r = 26 }) => (
  <Svg>
    {new Array(Math.max(0, Math.floor(n))).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={x - r + (random(`cs${i}`) - 0.5) * 6} y={y - i * 7 - 7} width={r * 2} height={7} rx={3} fill={i % 2 ? GOLD : "#d59d38"} stroke={GOLD_DARK} strokeWidth={1.5} />
      </g>
    ))}
  </Svg>
);

// Night sky over Paris: mansard roofs, chimneys, the towers of Notre-Dame, a few lit windows.
export const Paris: React.FC<{ y: number; seed?: string; color?: string }> = ({ y, seed = "paris", color = "#090d1c" }) => {
  const f = useCurrentFrame();
  const houses: React.ReactNode[] = [];
  let x = -40;
  let i = 0;
  while (x < W + 40) {
    const w = 90 + random(`${seed}w${i}`) * 110;
    const h = 120 + random(`${seed}h${i}`) * 160;
    const roof = 40 + random(`${seed}r${i}`) * 40;
    houses.push(
      <g key={i}>
        <path d={`M ${x} ${y} L ${x} ${y - h} L ${x + 14} ${y - h - roof} L ${x + w - 14} ${y - h - roof} L ${x + w} ${y - h} L ${x + w} ${y} Z`} fill={color} />
        <rect x={x + w * 0.65} y={y - h - roof - 28} width={14} height={30} fill={color} />
        {new Array(3).fill(0).map((_, j) =>
          random(`${seed}l${i}-${j}`) < 0.35 ? (
            <rect
              key={j}
              x={x + 16 + j * ((w - 40) / 3)}
              y={y - h + 30 + (j % 2) * 50}
              width={14}
              height={22}
              fill={PAL.warm}
              opacity={0.55 + 0.25 * Math.sin(f / 23 + i + j)}
            />
          ) : null,
        )}
      </g>,
    );
    x += w - 4;
    i++;
  }
  return (
    <Svg>
      {/* Notre-Dame: two square towers and the spire */}
      <g fill={color}>
        <rect x={250} y={y - 520} width={80} height={520} />
        <rect x={360} y={y - 520} width={80} height={520} />
        <rect x={322} y={y - 420} width={46} height={420} />
        <path d={`M 470 ${y - 300} L 486 ${y - 640} L 502 ${y - 300} Z`} />
        <rect x={430} y={y - 300} width={260} height={300} />
      </g>
      {houses}
    </Svg>
  );
};

// A dark panelled room, lit from below by candles.
export const Room: React.FC<{ seed?: string }> = ({ seed = "room" }) => (
  <Svg>
    <defs>
      <linearGradient id={`${seed}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b0a12" />
        <stop offset="0.7" stopColor="#2e1f15" />
        <stop offset="1" stopColor="#130d09" />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${seed}-wall)`} />
    {new Array(7).fill(0).map((_, i) => (
      <rect key={i} x={20 + i * 155} y={300} width={130} height={900} rx={6} fill="none" stroke="#3a2618" strokeWidth={4} opacity={0.6} />
    ))}
    <rect y={1200} width={W} height={H - 1200} fill="#0e0907" />
  </Svg>
);

export const Candle: React.FC<{ x: number; y: number; s?: number; out?: number; seed?: string }> = ({ x, y, s = 1, out = 0, seed = "c" }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f * 0.7 + random(seed) * 9) * 0.08 + Math.sin(f * 1.9) * 0.05;
  const lit = 1 - out;
  return (
    <Svg>
      <defs>
        <radialGradient id={`${seed}-glow`}>
          <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cy={-90} r={260 * fl} fill={`url(#${seed}-glow)`} opacity={lit} />
        <rect x={-14} y={-70} width={28} height={70} rx={4} fill="#efe3c6" />
        <ellipse cy={0} rx={34} ry={8} fill="#6b4a2c" />
        <path d={`M 0 ${-72 - 40 * fl} Q 12 -88 0 -72 Q -12 -88 0 ${-72 - 40 * fl} Z`} fill="#ffd27a" opacity={lit} />
        <path d={`M 0 ${-74 - 18 * fl} Q 5 -82 0 -74 Q -5 -82 0 ${-74 - 18 * fl} Z`} fill="#fff6dc" opacity={lit} />
        {/* smoke once it is snuffed */}
        {out > 0 && <path d={`M 0 -74 q 14 -40 -4 -80 q -16 -40 6 -90`} stroke="#9aa0ad" strokeWidth={4} fill="none" opacity={0.5 * out * (1 - out)} />}
      </g>
    </Svg>
  );
};

// Strongbox of the royal tontine.
export const Chest: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => (
  <Svg>
    <defs>
      <radialGradient id="chest-glow">
        <stop offset="0" stopColor="#ffd77a" stopOpacity={0.8} />
        <stop offset="1" stopColor="#ffd77a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={-150} rx={260} ry={180} fill="url(#chest-glow)" opacity={glow} />
      <path d="M -150 -120 L -120 -230 L 120 -230 L 150 -120 Z" fill="#3b2212" stroke="#1d1009" strokeWidth={6} />
      <ellipse cy={-120} rx={140} ry={22} fill={GOLD} opacity={0.9} />
      <rect x={-160} y={-120} width={320} height={150} rx={10} fill="#4a2c17" stroke="#1d1009" strokeWidth={6} />
      <rect x={-160} y={-80} width={320} height={14} fill="#2a1a0e" />
      <rect x={-110} y={-120} width={16} height={150} fill="#2a1a0e" />
      <rect x={94} y={-120} width={16} height={150} fill="#2a1a0e" />
      <circle cy={-40} r={22} fill="#b8892f" stroke="#1d1009" strokeWidth={4} />
    </g>
  </Svg>
);

// Louis XIV in silhouette: the great wig, a long coat, a cane, red heels.
export const King: React.FC<{ x: number; y: number; s?: number; arm?: number }> = ({ x, y, s = 1, arm = 0 }) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={PAL.ink}>
      <path d="M -40 -160 L 40 -160 L 70 -20 L -70 -20 Z" />
      <rect x={-36} y={-20} width={26} height={60} />
      <rect x={10} y={-20} width={26} height={60} />
      <rect x={-40} y={34} width={32} height={8} fill="#b3262b" />
      <rect x={8} y={34} width={32} height={8} fill="#b3262b" />
      {[-30, -15, 0, 15, 30].map((dx, i) => (
        <circle key={i} cx={dx} cy={-200 + Math.abs(dx) * 0.4} r={26} />
      ))}
      <circle cx={-30} cy={-160} r={20} />
      <circle cx={30} cy={-160} r={20} />
      <circle cy={-222} r={24} />
      <line x1={60} y1={-40} x2={86} y2={42} stroke={PAL.ink} strokeWidth={6} />
      <g transform={`rotate(${arm * 110} -40 -140)`}>
        <path d="M -40 -140 L -96 -90" stroke={PAL.ink} strokeWidth={18} strokeLinecap="round" />
      </g>
    </g>
  </Svg>
);

// A gilded frame with a lit profile inside; `who` picks the sitter.
export const Portrait: React.FC<{ x: number; y: number; w: number; h: number; who: "charlotte" | "tonti"; fade?: number }> = ({
  x,
  y,
  w,
  h,
  who,
  fade = 0,
}) => {
  const oval = who === "charlotte";
  return (
    <Svg>
      <defs>
        <radialGradient id={`pt-${who}`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#5a3b22" />
          <stop offset="1" stopColor="#1a0f08" />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y})`}>
        {oval ? (
          <>
            <ellipse rx={w / 2 + 26} ry={h / 2 + 26} fill="#8f6118" stroke={GOLD} strokeWidth={10} />
            <ellipse rx={w / 2} ry={h / 2} fill={`url(#pt-${who})`} stroke="#3b2612" strokeWidth={6} />
          </>
        ) : (
          <>
            <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} fill="#8f6118" stroke={GOLD} strokeWidth={10} />
            <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#pt-${who})`} stroke="#3b2612" strokeWidth={6} />
          </>
        )}
        <g opacity={1 - fade} transform={`scale(${w / 400})`}>
          {who === "charlotte" ? (
            <g fill="#0b0705" stroke="#e8b871" strokeWidth={3}>
              {/* a widow in black, white lace and the tall fontange of the 1690s */}
              <path d="M -150 300 Q -140 120 -40 90 L -20 40 Q -70 20 -60 -40 Q -50 -120 20 -120 Q 80 -110 70 -40 Q 70 0 40 30 L 50 90 Q 150 120 150 300 Z" />
              {/* the fontange: tiers of pleated lace standing up from the forehead */}
              {[0, 1, 2, 3].map((k) => (
                <path
                  key={k}
                  d={`M ${-30 + k * 6} ${-112 - k * 30} Q ${8 + k * 4} ${-150 - k * 34} ${52 - k * 4} ${-110 - k * 28} L ${48 - k * 4} ${-100 - k * 26} Q ${8 + k * 4} ${-132 - k * 30} ${-26 + k * 6} ${-102 - k * 28} Z`}
                  fill="#f2ead8"
                  stroke="#bfae8a"
                  strokeWidth={2}
                  opacity={0.92 - k * 0.12}
                />
              ))}
              <path d="M -60 120 Q 0 160 70 120 L 60 150 Q 0 190 -50 150 Z" fill="#f2ead8" stroke="#bfae8a" />
            </g>
          ) : (
            <g fill="#0b0705" stroke="#e8b871" strokeWidth={3}>
              {/* Tonti: a banker of the 1650s, wide plumed hat, moustache, lace collar */}
              <path d="M -150 300 Q -140 110 -50 90 L -30 40 Q -80 10 -70 -50 Q -60 -110 10 -110 Q 75 -100 70 -40 Q 70 10 40 35 L 55 90 Q 150 110 150 300 Z" />
              <path d="M -170 -90 Q 0 -150 180 -90 Q 40 -70 -170 -90 Z" />
              <path d="M -60 -120 Q 20 -220 100 -150 Q 30 -170 -10 -120 Z" />
              <path d="M 40 10 q 30 6 46 -6" fill="none" strokeWidth={6} stroke="#e8b871" />
              <path d="M -80 100 L 80 100 L 60 150 L -60 150 Z" fill="#f2ead8" stroke="#bfae8a" />
            </g>
          )}
        </g>
      </g>
    </Svg>
  );
};

// Death's ledger close up: scribbled names crossed out one by one; Charlotte's name is last and stays.
export const Ledger: React.FC<{ crossed: number; rows?: number }> = ({ crossed, rows = 18 }) => {
  const perPage = rows / 2;
  const row = (i: number) => ({ x: i < perPage ? 120 : 570, y: 420 + (i % perPage) * 78 });
  return (
    <Svg>
      <path d="M 70 330 Q 300 300 540 340 Q 780 300 1010 330 L 1010 1120 Q 780 1090 540 1130 Q 300 1090 70 1120 Z" fill={PAL.paper} stroke="#6b5434" strokeWidth={4} />
      <line x1={540} y1={340} x2={540} y2={1130} stroke="#9c8558" strokeWidth={3} />
      {new Array(rows).fill(0).map((_, i) => {
        const { x, y } = row(i);
        if (i === rows - 1)
          return (
            <text key={i} x={x} y={y + 10} fontFamily="Caladea" fontStyle="italic" fontSize={40} fill="#2b1d10">
              Charlotte Barbier
            </text>
          );
        let d = `M ${x} ${y}`;
        for (let k = 1; k <= 14; k++) d += ` L ${x + k * 22} ${y + Math.sin(k * 1.7 + i) * 8 - (k % 3 === 0 ? 10 : 0)}`;
        const p = Math.min(1, Math.max(0, crossed - i));
        return (
          <g key={i}>
            <path d={d} stroke="#3a2a18" strokeWidth={3} fill="none" opacity={0.8} />
            <line x1={x - 10} y1={y - 2} x2={x - 10 + 330 * p} y2={y - 6} stroke="#7a1410" strokeWidth={6} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
          </g>
        );
      })}
    </Svg>
  );
};

// A coffin on the shoulders of four bearers in long coats.
export const Coffin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f * 0.35) * 4;
  return (
    <Svg>
      <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
        <path d="M -190 -40 L -150 -70 L 190 -60 L 200 -30 L 190 0 L -150 10 L -190 -20 Z" fill="#20140d" stroke="#4a3322" strokeWidth={4} />
        <path d="M -40 -55 L -40 -5 M -60 -30 L -20 -30" stroke="#8f6118" strokeWidth={6} />
      </g>
    </Svg>
  );
};

// Iron bars dropping over the frame.
export const Bars: React.FC<{ x: number; y: number; w: number; h: number; drop: number }> = ({ x, y, w, h, drop }) => (
  <Svg>
    <g transform={`translate(${x - w / 2} ${y - h / 2 - (1 - drop) * (h + 200)})`}>
      {new Array(7).fill(0).map((_, i) => (
        <rect key={i} x={i * (w / 6) - 9} y={0} width={18} height={h} rx={6} fill="#262a33" stroke="#555c6b" strokeWidth={2} />
      ))}
      <rect x={-20} y={h * 0.15} width={w + 40} height={22} rx={6} fill="#262a33" stroke="#555c6b" strokeWidth={2} />
      <rect x={-20} y={h * 0.8} width={w + 40} height={22} rx={6} fill="#262a33" stroke="#555c6b" strokeWidth={2} />
    </g>
  </Svg>
);

// A plain text card in the period serif.
export const Card: React.FC<{ text: string; sub?: string; top: number; opacity: number; size?: number; color?: string }> = ({
  text,
  sub,
  top,
  opacity,
  size = 92,
  color = "#e8eefc",
}) => (
  <AbsoluteFill style={{ alignItems: "center", paddingTop: top, opacity }}>
    <div style={{ fontFamily: "Caladea", fontSize: size, color, letterSpacing: 6, textAlign: "center", textShadow: "0 4px 18px #000" }}>{text}</div>
    {sub && <div style={{ fontFamily: "Caladea", fontSize: size * 0.42, color: PAL.warm, letterSpacing: 8, marginTop: 8, textShadow: "0 3px 12px #000" }}>{sub}</div>}
  </AbsoluteFill>
);

// Fade [in start, in end, out start, out end].
export const show = (f: number, k: [number, number, number, number]) => interpolate(f, k, [0, 1, 1, 0], CLAMP);
