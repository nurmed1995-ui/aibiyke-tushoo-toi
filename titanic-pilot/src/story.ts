// Shared by every short: the timeline math and the types each short's script.ts fills in.
export const XFADE = 15; // crossfade frames between scenes; every scene but the last runs this much longer

// `at` is the frame inside the scene where the voice starts. `hl` words glow warm in the captions.
export type RawLine = {scene: string; at: number; text: string; hl?: string[]};
export type Line = RawLine & {from: number; to: number};

// Music and sound effects, made by scripts/gen-sound.ts. `at` is a frame inside the scene,
// `sec` the clip length asked from ElevenLabs, `len` how many frames of it to play (default: all).
// `hit`: the clip's first loud moment lands on `at` (gen-sound.ts measures it into hits.json).
export type SoundCue = {
  file: string;
  kind: "music" | "sfx";
  scene: string;
  at: number | number[];
  sec: number;
  len?: number;
  vol: number;
  hit?: boolean;
  fadeOut?: number;
  prompt: string;
};

export const makeTimeline = (
  scenes: readonly {name: string; dur: number}[],
  raw: RawLine[],
  durations: number[], // seconds per voice clip; empty until gen-vo.ts has run
) => {
  const sceneStart = (name: string) => {
    let t = 0;
    for (const s of scenes) {
      if (s.name === name) return t;
      t += s.dur;
    }
    throw new Error(`no scene ${name}`);
  };
  const total = scenes.reduce((a, s) => a + s.dur, 0);
  // A caption stays up while its clip plays, plus a short hold, never past the next line.
  const froms = raw.map((l) => sceneStart(l.scene) + l.at);
  const lines: Line[] = raw.map((l, i) => {
    const next = froms[i + 1] ?? total;
    const end = froms[i] + Math.ceil((durations[i] ?? 0) * 30);
    if (end > next) throw new Error(`Voice line ${i} runs ${end - next} frames into the next one: move it in script.ts`);
    return {...l, from: froms[i], to: Math.min(end + 8, next)};
  });
  return {sceneStart, total, lines};
};
