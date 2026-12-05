import durations from "../public/vo/durations.json";

// Scene lengths in frames (30 fps). Each scene but the last also overlaps the next by XFADE.
export const XFADE = 15;
export const SCENES = [
  {name: "Hook", dur: 175},
  {name: "Iceberg", dur: 295},
  {name: "Panic", dur: 270},
  {name: "Band", dur: 320},
  {name: "FootTap", dur: 150},
  {name: "UntilEnd", dur: 260},
  {name: "Bill", dur: 300},
  {name: "Outro", dur: 150},
] as const;

export const sceneStart = (name: string) => {
  let t = 0;
  for (const s of SCENES) {
    if (s.name === name) return t;
    t += s.dur;
  }
  throw new Error(`no scene ${name}`);
};

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

// Script lines: `at` is the frame inside the scene where the voice starts. `hl` words glow warm.
const RAW: {scene: string; at: number; text: string; hl?: string[]}[] = [
  {scene: "Hook", at: 4, text: "That night, I came for fifteen hundred people.", hl: ["fifteen", "hundred"]},
  {scene: "Hook", at: 92, text: "Eight of them… made me wait.", hl: ["Eight", "wait."]},
  {scene: "Iceberg", at: 5, text: "April 14th, 1912. 11:40 PM."},
  {scene: "Iceberg", at: 134, text: "Titanic hits an iceberg.", hl: ["iceberg."]},
  {scene: "Iceberg", at: 205, text: "In less than three hours, she'll be gone.", hl: ["gone."]},
  {scene: "Panic", at: 8, text: "Panic.", hl: ["Panic."]},
  {scene: "Panic", at: 60, text: "Not enough lifeboats."},
  {scene: "Panic", at: 205, text: "Then… I heard music.", hl: ["music."]},
  {scene: "Band", at: 3, text: "Eight musicians.", hl: ["Eight"]},
  {scene: "Band", at: 65, text: "Their leader, Wallace Hartley. Thirty-three.", hl: ["Wallace", "Hartley."]},
  {scene: "Band", at: 172, text: "They walked onto the deck… and played.", hl: ["played."]},
  {scene: "Band", at: 252, text: "To keep everyone calm."},
  {scene: "FootTap", at: 5, text: "I tapped my foot."},
  {scene: "FootTap", at: 75, text: "I'm not proud of it.", hl: ["proud"]},
  {scene: "UntilEnd", at: 5, text: "They could've run for the boats."},
  {scene: "UntilEnd", at: 72, text: "They didn't.", hl: ["didn't."]},
  {scene: "UntilEnd", at: 140, text: "They played until the very end.", hl: ["very", "end."]},
  {scene: "Bill", at: 5, text: "None of them survived."},
  {scene: "Bill", at: 72, text: "Later, one musician's father got a letter…"},
  {scene: "Bill", at: 150, text: "A bill. For his son's uniform.", hl: ["bill.", "uniform."]},
  {scene: "Outro", at: 5, text: "I've seen a lot of endings."},
  {scene: "Outro", at: 60, text: "That one… I still hum.", hl: ["hum."]},
];

// Global timeline: a caption stays up while its clip plays, plus a short hold, never past the next line.
const froms = RAW.map((l) => sceneStart(l.scene) + l.at);
export const LINES = RAW.map((l, i) => {
  const next = froms[i + 1] ?? TOTAL;
  const end = froms[i] + Math.ceil(durations[i] * 30);
  if (end > next) throw new Error(`Voice line ${i} runs ${end - next} frames into the next one: move it in script.ts`);
  return {...l, from: froms[i], to: Math.min(end + 8, next)};
});
