import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./Captions";
import { CLAMP, H, W } from "./common";
import { BandScene } from "./scenes/Band";
import { BillScene } from "./scenes/Bill";
import { FootTapScene } from "./scenes/FootTap";
import { HookScene } from "./scenes/Hook";
import { IcebergScene } from "./scenes/Iceberg";
import { OutroScene } from "./scenes/Outro";
import { PanicScene } from "./scenes/Panic";
import { UntilEndScene } from "./scenes/UntilEnd";
import hits from "../public/sound/hits.json" with { type: "json" };
import { LINES, SCENES, sceneStart, SILENCE, SOUNDS, TOTAL, XFADE } from "./script";

// Film look on top of everything: vignette plus flickering grain.
const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <svg
        width={W}
        height={H}
        style={{ position: "absolute", opacity: 0.09, mixBlendMode: "overlay" }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={f % 12}
          />
        </filter>
        <rect width={W} height={H} filter="url(#grain)" />
      </svg>
    </>
  );
};

const COMPONENTS: Record<(typeof SCENES)[number]["name"], React.FC> = {
  Hook: HookScene,
  Iceberg: IcebergScene,
  Panic: PanicScene,
  Band: BandScene,
  FootTap: FootTapScene,
  UntilEnd: UntilEndScene,
  Bill: BillScene,
  Outro: OutroScene,
};

// Music dips while Death speaks: 1 away from the voice, 0.4 under it, with a 10-frame ramp.
const duck = (f: number) => {
  const gap = Math.min(...LINES.map((l) => Math.max(l.from - f, f - l.to, 0)));
  return interpolate(gap, [0, 10], [0.4, 1], CLAMP);
};

const Sound: React.FC<{ s: (typeof SOUNDS)[number]; from: number }> = ({ s, from }) => {
  const music = s.kind === "music";
  const full = s.len ?? Math.round(s.sec * 30);
  const len = from < SILENCE ? Math.min(full, SILENCE - from) : full;
  return (
    <Sequence name={s.file} from={from} durationInFrames={len} layout="none">
      <Audio
        src={staticFile(`sound/${s.file}.mp3`)}
        volume={(f) =>
          music
            ? s.vol * duck(from + f) * interpolate(f, [0, 12, len - 10, len], [0, 1, 1, 0], CLAMP)
            : s.vol * interpolate(f, [len - (s.fadeOut ?? 3), len], [1, 0], CLAMP)
        }
      />
    </Sequence>
  );
};

export const TitanicShort: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* Crossfades overlap by XFADE frames, so every scene but the last runs XFADE longer; scene starts stay on the script timing. */}
      <AbsoluteFill
        style={{
          opacity: interpolate(frame, [0, 8, TOTAL - 15, TOTAL], [0, 1, 1, 0], CLAMP),
        }}
      >
        <TransitionSeries>
          {SCENES.map((s, i) => {
            const Comp = COMPONENTS[s.name];
            return (
              <React.Fragment key={s.name}>
                {i > 0 && (
                  <TransitionSeries.Transition
                    presentation={fade()}
                    timing={linearTiming({ durationInFrames: XFADE })}
                  />
                )}
                <TransitionSeries.Sequence
                  name={s.name}
                  durationInFrames={s.dur + (i < SCENES.length - 1 ? XFADE : 0)}
                >
                  <Comp />
                </TransitionSeries.Sequence>
              </React.Fragment>
            );
          })}
        </TransitionSeries>
      </AbsoluteFill>
      <FilmLook />
      <Captions />
      {SOUNDS.flatMap((s) =>
        [s.at].flat().map((at) => {
          const hit = (hits as Record<string, number>)[s.file] ?? 0;
          const from = sceneStart(s.scene) + at - Math.round(hit * 30);
          return <Sound key={`${s.file}-${at}`} s={s} from={from} />;
        }),
      )}
      {LINES.map((l, i) => (
        <Sequence key={i} name={`VO ${i}`} from={l.from} layout="none">
          <Audio src={staticFile(`vo/${String(i).padStart(2, "0")}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
