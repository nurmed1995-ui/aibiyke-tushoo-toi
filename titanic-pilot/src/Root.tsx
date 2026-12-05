import React from "react";
import { Composition, Folder } from "remotion";
import { H, W } from "./common";
import type { Story } from "./Short";
import { titanic, TitanicShort } from "./TitanicShort";
import { tontine, TontineShort } from "./tontine/TontineShort";
import { XFADE } from "./story";

// Each short, plus each of its scenes on its own in Studio (ids get the prefix, so scene names may repeat).
const SHORTS: { id: string; prefix: string; story: Story; Comp: React.FC }[] = [
  { id: "TitanicShort", prefix: "", story: titanic, Comp: TitanicShort },
  { id: "TontineShort", prefix: "Tontine-", story: tontine, Comp: TontineShort },
];

export const RemotionRoot: React.FC = () => (
  <>
    {SHORTS.map(({ id, prefix, story, Comp }) => (
      <React.Fragment key={id}>
        <Folder name={`${id}-Scenes`}>
          {story.scenes.map((s, i) => (
            <Composition
              key={s.name}
              id={prefix + s.name}
              component={s.Comp}
              width={W}
              height={H}
              fps={30}
              durationInFrames={s.dur + (i < story.scenes.length - 1 ? XFADE : 0)}
            />
          ))}
        </Folder>
        <Composition id={id} component={Comp} width={W} height={H} fps={30} durationInFrames={story.total} />
      </React.Fragment>
    ))}
  </>
);
