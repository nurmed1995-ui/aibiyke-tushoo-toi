import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, Layer, Person, PAL, Scene } from "../../common";
import { Death, EYES } from "../../characters";
import { Card, Chest, coinArc, Room, show, Svg } from "../art";

const PLAYERS = [110, 230, 350, 470, 610, 730, 850, 970].map((x) => ({ x, y: 1000 + Math.abs(x - 540) * 0.15 }));
const LAST = 5; // she is the one left standing
// The frame each player is taken: one while Death explains, the rest fast on "last one standing".
const TAKEN = [318, 346, 235, 361, 338, 1e6, 354, 328];
const PULSES = [120, 150, 180, 210, 240, 270, 300, 330, 350, 365, 378];
const POT: [number, number] = [540, 980];

// The rules: everyone pays into the royal chest; every year it pays the living; Death's visits split the pot.
export const RulesScene: React.FC = () => {
  const f = useCurrentFrame();
  const alive = (i: number, t: number) => t < TAKEN[i];
  const victim = TAKEN.findIndex((t) => f >= t - 15 && f < t + 10);
  const lookX = victim >= 0 ? Math.sign(PLAYERS[victim].x - 540) * 12 : 0;
  const pulse = PULSES.filter((p) => f >= p).length;
  return (
    <Scene>
      <Layer depth={0.3} dur={390}>
        <Room seed="tr-room" />
      </Layer>
      <Layer depth={0.5} dur={390}>
        <Death id="tr-death" x={540} y={120} height={900} eyes={{ ...EYES.neutral, lookX, glow: 1.2 }} showBook={false} sway={0.4} />
      </Layer>
      <Layer depth={0.8} dur={390}>
        {PLAYERS.map((p, i) => {
          const gone = interpolate(f, [TAKEN[i], TAKEN[i] + 12], [1, 0], CLAMP);
          const glow = i === LAST ? interpolate(f, [366, 385], [0, 1], CLAMP) : 0;
          return (
            <React.Fragment key={i}>
              {glow > 0 && (
                <Svg>
                  <defs>
                    <radialGradient id="tr-win">
                      <stop offset="0" stopColor="#ffd77a" stopOpacity={0.55} />
                      <stop offset="1" stopColor="#ffd77a" stopOpacity={0} />
                    </radialGradient>
                  </defs>
                  <circle cx={p.x} cy={p.y - 140} r={230} fill="url(#tr-win)" opacity={glow} />
                </Svg>
              )}
              <div style={{ position: "absolute", inset: 0, opacity: gone }}>
                <Person x={p.x} y={p.y} h={280} color="#07080e" baroque dress={i % 3 !== 0} hat={i % 3 === 0} dir={p.x < 540 ? 1 : -1} phase={i} />
              </div>
              {/* the soul leaves in Death's eye colour */}
              {f >= TAKEN[i] && f < TAKEN[i] + 30 && (
                <Svg>
                  {new Array(10).fill(0).map((_, k) => {
                    const t = f - TAKEN[i];
                    return (
                      <circle
                        key={k}
                        cx={p.x + (random(`s${i}${k}`) - 0.5) * 80}
                        cy={p.y - 120 - t * (3 + random(`v${i}${k}`) * 4)}
                        r={4}
                        fill={PAL.eye}
                        opacity={1 - t / 30}
                      />
                    );
                  })}
                </Svg>
              )}
            </React.Fragment>
          );
        })}
      </Layer>
      <Layer depth={0.9} dur={390}>
        <Chest x={540} y={1150} s={1.1} glow={0.6 + 0.4 * Math.sin(f / 10)} />
        <Svg>
          {/* everyone pays in */}
          {PLAYERS.map((p, i) => coinArc(`in${i}`, f, 75 + i * 3, 26, [p.x, p.y - 180], POT, 14, 120))}
          {/* every year the pot pays the living; fewer players, bigger shares */}
          {PULSES.flatMap((t0, k) => {
            const n = PLAYERS.filter((_, i) => alive(i, t0)).length;
            return PLAYERS.map((p, i) =>
              alive(i, t0) ? coinArc(`out${k}-${i}`, f, t0, 22, POT, [p.x, p.y - 150], 10 * Math.sqrt(8 / n), 140) : null,
            );
          })}
        </Svg>
      </Layer>
      <Card text="TONTINE" top={70} size={130} color={PAL.warm} opacity={show(f, [5, 20, 62, 76])} />
      <Card text={String(1689 + pulse)} top={170} size={70} opacity={show(f, [118, 128, 376, 390])} />
    </Scene>
  );
};
