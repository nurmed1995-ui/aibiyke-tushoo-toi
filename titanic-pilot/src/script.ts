import durations from "../public/vo/durations.json" with {type: "json"};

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

// Music and sound effects, made by scripts/gen-sound.ts. `at` is a frame inside the scene,
// `sec` the clip length asked from ElevenLabs, `len` how many frames of it to play (default: all).
// Everything before the band stops at frame 650, where the Panic scene goes silent.
export const SOUNDS: {
  file: string;
  kind: "music" | "sfx";
  scene: string;
  at: number | number[];
  sec: number;
  len?: number;
  vol: number;
  prompt: string;
}[] = [
  {file: "dread", kind: "music", scene: "Hook", at: 0, sec: 23, len: 650, vol: 0.55,
    prompt: "Dark cinematic underscore: low cello drone, distant timpani pulses like a slow heartbeat, cold ocean at night, tension slowly rising, sparse and ominous, no drum kit, no vocals"},
  {file: "band", kind: "music", scene: "Panic", at: 212, sec: 19, len: 555, vol: 0.6,
    prompt: "Small Edwardian string band (two violins, cello, double bass) playing a gentle, warm, hopeful waltz at 120 bpm, early 1900s salon music, slightly distant as if heard across a ship's deck at night, no vocals"},
  {file: "hymn", kind: "music", scene: "UntilEnd", at: 0, sec: 24, len: 710, vol: 0.8,
    prompt: "Slow, mournful 19th-century church hymn played by a small string quartet, simple four-part harmony, solemn and tender, swelling in the middle, fading to a quiet final chord, no vocals"},
  {file: "ocean", kind: "sfx", scene: "Hook", at: 0, sec: 22, len: 650, vol: 0.35,
    prompt: "calm ocean at night, gentle waves lapping against a large ship hull, cold wind, quiet ambience"},
  {file: "book", kind: "sfx", scene: "Hook", at: 6, sec: 1.5, vol: 0.6,
    prompt: "an old leather-bound book opening, dry pages rustling"},
  {file: "eyes", kind: "sfx", scene: "Hook", at: 85, sec: 1.5, vol: 0.5,
    prompt: "soft eerie magical shimmer with a low whoosh, something glowing to life"},
  {file: "scrape", kind: "sfx", scene: "Iceberg", at: 145, sec: 4, vol: 0.55,
    prompt: "huge steel ship hull scraping and grinding along an iceberg, deep metallic groan, ice cracking"},
  {file: "crowd", kind: "sfx", scene: "Panic", at: 0, sec: 6.5, len: 180, vol: 0.35,
    prompt: "panicked crowd on a ship deck at night, people shouting and screaming in the distance, running footsteps"},
  {file: "rocket", kind: "sfx", scene: "Panic", at: [30, 120], sec: 2, vol: 0.4,
    prompt: "signal flare rocket launching with a rising hiss, then a sharp pop and crackle high in the sky"},
  // Death's hem lands on every 15th frame, see FootTap.tsx.
  {file: "tap", kind: "sfx", scene: "FootTap", at: [0, 15, 30, 45, 60], sec: 0.5, vol: 0.7,
    prompt: "a single soft foot tap on a wooden ship deck"},
  {file: "creak", kind: "sfx", scene: "UntilEnd", at: 0, sec: 8, vol: 0.35,
    prompt: "huge ship hull creaking and groaning under strain, metal stress, water rushing in below"},
  {file: "paper", kind: "sfx", scene: "Bill", at: 40, sec: 1, vol: 0.5,
    prompt: "a paper letter slapped down onto a wooden table"},
  {file: "stamp", kind: "sfx", scene: "Bill", at: 150, sec: 1, vol: 0.9,
    prompt: "rubber stamp thumped hard onto paper on a wooden desk"},
  {file: "wind", kind: "sfx", scene: "Outro", at: 0, sec: 5, vol: 0.4,
    prompt: "cold night wind over the open sea, slowly fading away"},
];
