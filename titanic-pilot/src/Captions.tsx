import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, PAL } from "./common";

// Script lines on the global timeline (30 fps). `hl` words glow warm.
export const LINES: {
  from: number;
  to: number;
  text: string;
  hl?: string[];
}[] = [
  {
    from: 0,
    to: 55,
    text: "That night, I came for fifteen hundred people.",
    hl: ["fifteen", "hundred"],
  },
  {
    from: 55,
    to: 92,
    text: "Eight of them… made me wait.",
    hl: ["Eight", "wait."],
  },
  { from: 96, to: 170, text: "April 14th, 1912. 11:40 PM." },
  { from: 170, to: 232, text: "Titanic hits an iceberg.", hl: ["iceberg."] },
  {
    from: 232,
    to: 300,
    text: "In less than three hours, she'll be gone.",
    hl: ["gone."],
  },
  { from: 308, to: 360, text: "Panic.", hl: ["Panic."] },
  { from: 360, to: 470, text: "Not enough lifeboats." },
  { from: 500, to: 600, text: "Then… I heard music.", hl: ["music."] },
  { from: 605, to: 680, text: "Eight musicians.", hl: ["Eight"] },
  {
    from: 680,
    to: 780,
    text: "Their leader, Wallace Hartley. Thirty-three.",
    hl: ["Wallace", "Hartley."],
  },
  {
    from: 780,
    to: 850,
    text: "They walked onto the deck… and played.",
    hl: ["played."],
  },
  { from: 850, to: 900, text: "To keep everyone calm." },
  { from: 905, to: 975, text: "I tapped my foot." },
  { from: 975, to: 1050, text: "I'm not proud of it.", hl: ["proud"] },
  { from: 1055, to: 1140, text: "They could've run for the boats." },
  { from: 1140, to: 1200, text: "They didn't.", hl: ["didn't."] },
  {
    from: 1200,
    to: 1350,
    text: "They played until the very end.",
    hl: ["very", "end."],
  },
  { from: 1355, to: 1440, text: "None of them survived." },
  { from: 1440, to: 1540, text: "Later, one musician's father got a letter…" },
  {
    from: 1540,
    to: 1650,
    text: "A bill. For his son's uniform.",
    hl: ["bill.", "uniform."],
  },
  { from: 1655, to: 1720, text: "I've seen a lot of endings." },
  { from: 1720, to: 1800, text: "That one… I still hum.", hl: ["hum."] },
];

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const line = LINES.find((l) => f >= l.from && f < l.to);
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
