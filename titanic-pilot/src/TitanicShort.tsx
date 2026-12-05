import React from "react";
import hits from "../public/sound/hits.json" with { type: "json" };
import { BandScene } from "./scenes/Band";
import { BillScene } from "./scenes/Bill";
import { FootTapScene } from "./scenes/FootTap";
import { HookScene } from "./scenes/Hook";
import { IcebergScene } from "./scenes/Iceberg";
import { OutroScene } from "./scenes/Outro";
import { PanicScene } from "./scenes/Panic";
import { UntilEndScene } from "./scenes/UntilEnd";
import { LINES, SCENES, sceneStart, SILENCE, SOUNDS, TOTAL } from "./script";
import { Short, type Story } from "./Short";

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

export const titanic: Story = {
  dir: "",
  scenes: SCENES.map((s) => ({ ...s, Comp: COMPONENTS[s.name] })),
  lines: LINES,
  sounds: SOUNDS,
  hits,
  sceneStart,
  total: TOTAL,
  silence: SILENCE,
};

export const TitanicShort: React.FC = () => <Short story={titanic} />;
