import React from "react";
import hits from "../../public/tontine/sound/hits.json" with { type: "json" };
import { Short, type Story } from "../Short";
import { CharlotteScene } from "./scenes/Charlotte";
import { FuneralScene } from "./scenes/Funeral";
import { HookScene } from "./scenes/Hook";
import { LastScene } from "./scenes/Last";
import { OutroScene } from "./scenes/Outro";
import { RulesScene } from "./scenes/Rules";
import { TontiScene } from "./scenes/Tonti";
import { VisitScene } from "./scenes/Visit";
import { YearsScene } from "./scenes/Years";
import { LINES, SCENES, sceneStart, SOUNDS, TOTAL } from "./script";

const COMPONENTS: Record<(typeof SCENES)[number]["name"], React.FC> = {
  Hook: HookScene,
  Rules: RulesScene,
  Funeral: FuneralScene,
  Charlotte: CharlotteScene,
  Years: YearsScene,
  Last: LastScene,
  Visit: VisitScene,
  Tonti: TontiScene,
  Outro: OutroScene,
};

export const tontine: Story = {
  dir: "tontine/",
  scenes: SCENES.map((s) => ({ ...s, Comp: COMPONENTS[s.name] })),
  lines: LINES,
  sounds: SOUNDS,
  hits,
  sceneStart,
  total: TOTAL,
};

export const TontineShort: React.FC = () => <Short story={tontine} />;
