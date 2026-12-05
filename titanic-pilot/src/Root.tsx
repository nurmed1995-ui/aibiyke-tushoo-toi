import React from "react";
import {Composition, Folder} from "remotion";
import {H, W} from "./common";
import {BandScene} from "./scenes/Band";
import {BillScene} from "./scenes/Bill";
import {FootTapScene} from "./scenes/FootTap";
import {HookScene} from "./scenes/Hook";
import {IcebergScene} from "./scenes/Iceberg";
import {OutroScene} from "./scenes/Outro";
import {PanicScene} from "./scenes/Panic";
import {UntilEndScene} from "./scenes/UntilEnd";
import {TitanicShort} from "./TitanicShort";

const scenes = [
  {id: "Hook", component: HookScene, d: 90},
  {id: "Iceberg", component: IcebergScene, d: 210},
  {id: "Panic", component: PanicScene, d: 300},
  {id: "Band", component: BandScene, d: 300},
  {id: "FootTap", component: FootTapScene, d: 150},
  {id: "UntilEnd", component: UntilEndScene, d: 300},
  {id: "Bill", component: BillScene, d: 300},
  {id: "Outro", component: OutroScene, d: 150},
];

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="TitanicShort-Scenes">
      {scenes.map((s) => (
        <Composition key={s.id} id={s.id} component={s.component} width={W} height={H} fps={30} durationInFrames={s.d} />
      ))}
    </Folder>
    <Composition id="TitanicShort" component={TitanicShort} width={W} height={H} fps={30} durationInFrames={1800} />
  </>
);
