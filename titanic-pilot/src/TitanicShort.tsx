import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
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

export const TitanicShort: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* Crossfades overlap by 15 frames, so every scene but the last is 15 frames longer; scene starts stay on the script timing. */}
      <AbsoluteFill
        style={{
          opacity: interpolate(frame, [0, 8, 1785, 1800], [0, 1, 1, 0], CLAMP),
        }}
      >
        <TransitionSeries>
          <TransitionSeries.Sequence name="Hook" durationInFrames={105}>
            <HookScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="Iceberg" durationInFrames={225}>
            <IcebergScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="Panic" durationInFrames={315}>
            <PanicScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="Band" durationInFrames={315}>
            <BandScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="FootTap" durationInFrames={165}>
            <FootTapScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="UntilEnd" durationInFrames={315}>
            <UntilEndScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="Bill" durationInFrames={315}>
            <BillScene />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: 15 })}
          />
          <TransitionSeries.Sequence name="Outro" durationInFrames={150}>
            <OutroScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
      <FilmLook />
      <Captions />
    </AbsoluteFill>
  );
};
