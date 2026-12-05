import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, PAL } from "./common";
import type { Line } from "./story";

export const Captions: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const line = lines.find((l) => f >= l.from && f < l.to);
  if (!line) return null;
  const local = f - line.from;
  const len = line.to - line.from;
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 1180,
      }}
    >
      <div
        style={{
          width: 880,
          textAlign: "center",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1.12,
          color: "#fff",
          letterSpacing: -1,
          textShadow: "0 4px 0 #000, 0 0 24px rgba(0,0,0,0.9)",
          WebkitTextStroke: "3px #000",
          paintOrder: "stroke fill",
          opacity: interpolate(
            local,
            [0, 4, len - 4, len],
            [0, 1, 1, 0],
            CLAMP,
          ),
          scale: interpolate(local, [0, 7], [0.88, 1], {
            ...CLAMP,
            easing: EASE,
          }),
        }}
      >
        {line.text.split(" ").map((w, i) => (
          <span
            key={i}
            style={{ color: line.hl?.includes(w) ? PAL.warm : "#fff" }}
          >
            {w}{" "}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
