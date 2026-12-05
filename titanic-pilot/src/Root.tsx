import React from "react";
import { Composition, Folder } from "remotion";
import { H, W } from "./common";
import { BandScene } from "./scenes/Band";
import { BillScene } from "./scenes/Bill";
import { FootTapScene } from "./scenes/FootTap";
import { HookScene } from "./scenes/Hook";
import { IcebergScene } from "./scenes/Iceberg";
import { OutroScene } from "./scenes/Outro";
import { PanicScene } from "./scenes/Panic";
import { UntilEndScene } from "./scenes/UntilEnd";
import { SCENES, TOTAL, XFADE } from "./script";
import { TitanicShort } from "./TitanicShort";

const COMPS = { HookScene, IcebergScene, PanicScene, BandScene, FootTapScene, UntilEndScene, BillScene, OutroScene };
const scenes = SCENES.map((s, i) => ({
  id: s.name,
  component: COMPS[`${s.name}Scene`],
  d: s.dur + (i < SCENES.length - 1 ? XFADE : 0),
}));

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="TitanicShort-Scenes">
      {scenes.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          component={s.component}
          width={W}
          height={H}
          fps={30}
          durationInFrames={s.d}
        />
      ))}
    </Folder>
    <Composition
      id="TitanicShort"
      component={TitanicShort}
      width={W}
      height={H}
      fps={30}
      durationInFrames={TOTAL}
    />
  </>
);
