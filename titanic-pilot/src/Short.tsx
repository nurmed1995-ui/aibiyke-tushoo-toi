import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./Captions";
import { CLAMP, H, W } from "./common";
import { type Line, type SoundCue, XFADE } from "./story";

// Everything one short needs; each short builds this from its own script.ts and scenes.
export type Story = {
  dir: string; // its audio lives in public/<dir>vo and public/<dir>sound
  scenes: { name: string; dur: number; Comp: React.FC }[];
  lines: Line[];
  sounds: SoundCue[];
  hits: Record<string, number>;
  sceneStart: (name: string) => number;
  total: number;
  silence?: number; // every sound that starts before this frame stops on it
};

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

// Music dips while Death speaks: 1 away from the voice, 0.4 under it, with a 10-frame ramp.
const duck = (lines: Line[], f: number) => {
  const gap = Math.min(...lines.map((l) => Math.max(l.from - f, f - l.to, 0)));
  return interpolate(gap, [0, 10], [0.4, 1], CLAMP);
};

const Sound: React.FC<{ story: Story; s: SoundCue; from: number }> = ({ story, s, from }) => {
  const music = s.kind === "music";
  const full = s.len ?? Math.round(s.sec * 30);
  const len = story.silence !== undefined && from < story.silence ? Math.min(full, story.silence - from) : full;
  return (
    <Sequence name={s.file} from={from} durationInFrames={len} layout="none">
      <Audio
        src={staticFile(`${story.dir}sound/${s.file}.mp3`)}
        volume={(f) =>
          music
            ? s.vol * duck(story.lines, from + f) * interpolate(f, [0, 12, len - 10, len], [0, 1, 1, 0], CLAMP)
            : s.vol * interpolate(f, [len - (s.fadeOut ?? 3), len], [1, 0], CLAMP)
        }
      />
    </Sequence>
  );
};

export const Short: React.FC<{ story: Story }> = ({ story }) => {
  const frame = useCurrentFrame();
  const { scenes, total } = story;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill
        style={{
          opacity: interpolate(frame, [0, 8, total - 15, total], [0, 1, 1, 0], CLAMP),
        }}
      >
        <TransitionSeries>
          {scenes.map(({ name, dur, Comp }, i) => (
            <React.Fragment key={name}>
              {i > 0 && (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: XFADE })}
                />
              )}
              <TransitionSeries.Sequence
                name={name}
                durationInFrames={dur + (i < scenes.length - 1 ? XFADE : 0)}
              >
                <Comp />
              </TransitionSeries.Sequence>
            </React.Fragment>
          ))}
        </TransitionSeries>
      </AbsoluteFill>
      <FilmLook />
      <Captions lines={story.lines} />
      {story.sounds.flatMap((s) =>
        [s.at].flat().map((at) => {
          const from = story.sceneStart(s.scene) + at - Math.round((story.hits[s.file] ?? 0) * 30);
          return <Sound key={`${s.file}-${at}`} story={story} s={s} from={from} />;
        }),
      )}
      {story.lines.map((l, i) => (
        <Sequence key={i} name={`VO ${i}`} from={l.from} layout="none">
          <Audio src={staticFile(`${story.dir}vo/${String(i).padStart(2, "0")}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
