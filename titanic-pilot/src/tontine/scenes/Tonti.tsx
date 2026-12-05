import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, Layer, PAL, Scene } from "../../common";
import { Bars, Card, Portrait, Room, show } from "../art";

// The inventor: Lorenzo de Tonti, the Bastille, and a portrait that fades away.
export const TontiScene: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [122, 134], [0, 1], { ...CLAMP, easing: Easing.bounce });
  return (
    <Scene>
      <Layer depth={0.3} dur={330}>
        <Room seed="tt-room" />
      </Layer>
      <Layer depth={0.8} dur={330} push={0.1}>
        <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [20, 40], [0, 1], CLAMP) }}>
          <Portrait x={540} y={720} w={480} h={620} who="tonti" fade={interpolate(f, [200, 252], [0, 1], CLAMP)} />
        </div>
        <Bars x={540} y={720} w={560} h={720} drop={drop} />
      </Layer>
      <Card text="LORENZO DE TONTI" sub="INVENTED THE TONTINE" top={190} size={70} opacity={show(f, [40, 56, 318, 330])} />
      <Card text="BASTILLE" sub="1668 – 1675" top={1480} size={76} color="#d9524a" opacity={show(f, [134, 140, 240, 252])} />
      <Card text="† c. 1684" sub="FRANCE'S ROYAL TONTINE: 1689" top={1480} size={76} color={PAL.paper} opacity={show(f, [258, 270, 318, 330])} />
    </Scene>
  );
};
