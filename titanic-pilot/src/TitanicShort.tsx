import React from "react";
import {AbsoluteFill, Series, useCurrentFrame} from "remotion";
import {Captions} from "./Captions";
import {H, W} from "./common";
import {BandScene} from "./scenes/Band";
import {BillScene} from "./scenes/Bill";
import {FootTapScene} from "./scenes/FootTap";
import {HookScene} from "./scenes/Hook";
import {IcebergScene} from "./scenes/Iceberg";
import {OutroScene} from "./scenes/Outro";
import {PanicScene} from "./scenes/Panic";
import {UntilEndScene} from "./scenes/UntilEnd";

// Film look on top of everything: vignette plus flickering grain.
const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)"}} />
      <svg width={W} height={H} style={{position: "absolute", opacity: 0.09, mixBlendMode: "overlay"}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width={W} height={H} filter="url(#grain)" />
      </svg>
    </>
  );
};

export const TitanicShort: React.FC = () => (
  <AbsoluteFill style={{background: "#000"}}>
    <Series>
      <Series.Sequence name="Hook" durationInFrames={90}>
        <HookScene />
      </Series.Sequence>
      <Series.Sequence name="Iceberg" durationInFrames={210}>
        <IcebergScene />
      </Series.Sequence>
      <Series.Sequence name="Panic" durationInFrames={300}>
        <PanicScene />
      </Series.Sequence>
      <Series.Sequence name="Band" durationInFrames={300}>
        <BandScene />
      </Series.Sequence>
      <Series.Sequence name="FootTap" durationInFrames={150}>
        <FootTapScene />
      </Series.Sequence>
      <Series.Sequence name="UntilEnd" durationInFrames={300}>
        <UntilEndScene />
      </Series.Sequence>
      <Series.Sequence name="Bill" durationInFrames={300}>
        <BillScene />
      </Series.Sequence>
      <Series.Sequence name="Outro" durationInFrames={150}>
        <OutroScene />
      </Series.Sequence>
    </Series>
    <FilmLook />
    <Captions />
  </AbsoluteFill>
);
