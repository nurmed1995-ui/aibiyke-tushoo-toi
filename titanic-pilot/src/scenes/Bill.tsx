import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, Focus, Layer, PAL, Scene, W } from "../common";
import { Death, EYES, mixEyes } from "../characters";

const Table: React.FC = () => (
  <svg width={W} height={1920} style={{ position: "absolute" }}>
    <defs>
      <radialGradient id="tl" cx="0.25" cy="0.15" r="0.9">
        <stop offset="0" stopColor="#6a4424" />
        <stop offset="0.6" stopColor="#2b1a0f" />
        <stop offset="1" stopColor="#0b0705" />
      </radialGradient>
    </defs>
    <rect width={W} height={1920} fill="url(#tl)" />
    {new Array(14).fill(0).map((_, i) => (
      <path
        key={i}
        d={`M 0 ${140 * i + 40} C 300 ${140 * i + 10} 700 ${140 * i + 70} ${W} ${140 * i + 30}`}
        stroke="#000"
        strokeWidth={2}
        fill="none"
        opacity={0.25}
      />
    ))}
  </svg>
);

// 49–59 s: the letter from the agency. Death's eyes appear in the dark, angry.
export const BillScene: React.FC = () => {
  const f = useCurrentFrame();
  const eyes = mixEyes(
    EYES.neutral,
    EYES.angry,
    interpolate(f, [230, 255], [0, 1], CLAMP),
  );
  const dim = interpolate(f, [265, 295], [1, 0.45], CLAMP);
  return (
    <Scene>
      <Focus frames={[140, 158, 215, 238]} x={510} y={760} scale={1.5}>
        <Layer depth={0.5} dur={300}>
          <Table />
        </Layer>
        <Layer depth={1} dur={300} push={0.16} driftY={-60}>
          <AbsoluteFill
            style={{ alignItems: "center", paddingTop: 330, paddingRight: 60 }}
          >
            <div
              style={{
                width: 720,
                background: PAL.paper,
                padding: "56px 60px",
                fontFamily: "Caladea",
                color: "#2b2116",
                boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
                rotate: "-3deg",
                translate: interpolate(f, [0, 50], ["0px -1400px", "0px 0px"], {
                  ...CLAMP,
                  easing: EASE,
                }),
              }}
            >
              <div
                style={{ fontSize: 46, letterSpacing: 3, textAlign: "center" }}
              >
                C. W. & F. N. BLACK
              </div>
              <div
                style={{
                  fontSize: 26,
                  letterSpacing: 4,
                  textAlign: "center",
                  marginBottom: 30,
                }}
              >
                MUSICIANS' AGENTS · LIVERPOOL
              </div>
              <div
                style={{ height: 2, background: "#2b2116", marginBottom: 30 }}
              />
              <div
                style={{
                  fontSize: 34,
                  lineHeight: 1.5,
                  opacity: interpolate(f, [60, 90], [0, 1], CLAMP),
                }}
              >
                To: Mr. Andrew Hume
                <br />
                Re: J. L. Hume, violinist, S.S. Titanic
              </div>
              <div
                style={{
                  marginTop: 34,
                  fontSize: 50,
                  fontWeight: 700,
                  color: "#8f1d14",
                  border: "5px solid #8f1d14",
                  textAlign: "center",
                  padding: "8px 0",
                  rotate: "-6deg",
                  opacity: interpolate(f, [150, 158], [0, 1], CLAMP),
                  scale: interpolate(f, [150, 160], [1.6, 1], {
                    ...CLAMP,
                    easing: EASE,
                  }),
                }}
              >
                UNIFORM: BALANCE DUE
              </div>
            </div>
          </AbsoluteFill>
        </Layer>
      </Focus>
      <AbsoluteFill
        style={{ opacity: interpolate(f, [195, 225], [0, dim], CLAMP) }}
      >
        <Death
          id="d7"
          x={960}
          y={-150}
          height={760}
          eyes={eyes}
          showBook={false}
          sway={0.3}
        />
      </AbsoluteFill>
    </Scene>
  );
};
