import durations from "../public/vo/durations.json" with {type: "json"};
import {makeTimeline, type RawLine, type SoundCue} from "./story.ts";

// Scene lengths in frames (30 fps).
export {XFADE} from "./story.ts";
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

// Script lines.
const RAW: RawLine[] = [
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

export const {sceneStart, total: TOTAL, lines: LINES} = makeTimeline(SCENES, RAW, durations);

// Frames per beat of band.mp3 (measured at 153.75 BPM); Death's foot taps on every beat in FootTap.tsx.
// shortcut: measured by hand for this clip; after making a new band.mp3, measure its tempo and first beat again.
export const TAP = 1800 / 153.75;

// Every sound that starts before this frame stops on it: the Panic scene cuts to silence on Death's face.
export const SILENCE = sceneStart("Panic") + 180;

export const SOUNDS: SoundCue[] = [
  {file: "dread", kind: "music", scene: "Hook", at: 0, sec: 23, len: 650, vol: 0.55,
    prompt: "Dark cinematic underscore for a historical drama. Low sustained cello and double bass drone, a slow muffled timpani pulse like a heartbeat, distant high violin harmonics, cold and ominous, tension slowly building and growing louder toward the end. No melody, no drum kit, no vocals."},
  {file: "band", kind: "music", scene: "Panic", at: 217, // puts a beat on the first foot tap
    sec: 19, len: 555, vol: 0.6,
    prompt: "A small early-1900s string band (two violins, viola, cello, double bass) playing a light, graceful waltz in 3/4 at exactly 120 BPM, warm and reassuring, salon music from 1912, played in a room with natural reverb, steady tempo throughout. No vocals."},
  {file: "hymn", kind: "music", scene: "UntilEnd", at: 0, sec: 24, len: 710, vol: 0.8,
    prompt: "A slow, solemn 19th-century church hymn arranged for a small string ensemble, simple four-part chorale harmony, tender and mournful, a gentle swell in the middle, ending on a soft sustained final chord, slight room reverb. No vocals."},

  {file: "ocean", kind: "sfx", scene: "Hook", at: 0, sec: 22, len: 650, vol: 0.35,
    prompt: "Open ocean at night heard from the deck of a large ship: gentle waves washing against the steel hull far below, a soft steady sea wind, very calm, no birds, no music"},
  {file: "book", kind: "sfx", scene: "Hook", at: 8, sec: 1.5, vol: 0.6, hit: true,
    prompt: "Close-up foley: an old heavy leather-bound book opened slowly, a leather creak and a soft flutter of thick pages, quiet room"},
  {file: "eyes", kind: "sfx", scene: "Hook", at: 92, sec: 2, vol: 0.5, hit: true,
    prompt: "A low, dark, breath-like swell with a soft deep whoosh, subtle and eerie, cinematic sound design, no bells, no chimes"},
  {file: "impact", kind: "sfx", scene: "Iceberg", at: 150, sec: 5, vol: 0.6, hit: true,
    prompt: "A huge steel ocean liner hull strikes an iceberg: one deep heavy thud, then a long grinding scrape of metal against ice, groaning steel and cracking ice, cinematic, realistic"},
  {file: "steam", kind: "sfx", scene: "Panic", at: 0, sec: 7, len: 180, vol: 0.25,
    prompt: "A deafening continuous roar of high-pressure steam venting from the funnels of an old steamship, heard from the deck at night, no music"},
  {file: "crowd", kind: "sfx", scene: "Panic", at: 0, sec: 6.5, len: 180, vol: 0.35,
    prompt: "A frightened crowd on a ship's deck at night: urgent indistinct shouting, people calling out names, hurried footsteps on wooden planks, distant, no music"},
  // A distress socket signal: launched from a tube, it bursts high with one bang. Not a festive firework.
  {file: "launch", kind: "sfx", scene: "Panic", at: [30, 120], sec: 2, vol: 0.45, hit: true,
    prompt: "A signal flare rocket shooting up from a ship into the night sky: a short hollow pop, then a loud rushing whoosh and hiss rising fast and fading away high above, realistic, no whistle"},
  {file: "report", kind: "sfx", scene: "Panic", at: [48, 138], sec: 4, vol: 0.6, hit: true,
    prompt: "One single heavy explosive blast high above the open sea at night, like a distant cannon shot: a deep boom followed only by a long rolling echo across the water, realistic, no crackling, no sparkles"},
  {file: "murmur", kind: "sfx", scene: "Band", at: 0, sec: 10, vol: 0.2, fadeOut: 60,
    prompt: "An anxious crowd murmuring quietly on a ship's deck at night, indistinct low voices slowly calming down, distant, no music"},
  {file: "tap", kind: "sfx", scene: "FootTap", at: [0, 1, 2, 3, 4, 5, 6].map((k) => Math.round(k * TAP)), sec: 0.5, vol: 0.6, hit: true,
    prompt: "Close-up foley: one single soft tap of a foot on old wooden ship deck planks, dry, one tap only"},
  {file: "creak", kind: "sfx", scene: "UntilEnd", at: 0, sec: 8, vol: 0.35, fadeOut: 30,
    prompt: "A giant steel ship hull groaning under enormous strain as it tilts: low metallic moans and creaks, water rushing into the hull below, slow and heavy, no music"},
  {file: "clock", kind: "sfx", scene: "Bill", at: 0, sec: 10, len: 300, vol: 0.25, fadeOut: 30,
    prompt: "Old pendulum wall clock ticking steadily from the very first second, loud clear tick-tock"},
  {file: "paper", kind: "sfx", scene: "Bill", at: 48, sec: 1, vol: 0.5, hit: true,
    prompt: "Close-up foley: a single sheet of thick paper dropped flat onto a wooden desk, a soft papery slap, quiet room"},
  {file: "stamp", kind: "sfx", scene: "Bill", at: 155, sec: 1, vol: 0.8, hit: true,
    prompt: "Close-up foley: a heavy rubber stamp pressed down hard onto paper on a wooden desk, one solid dull thump, dry room"},
  {file: "wind", kind: "sfx", scene: "Outro", at: 0, sec: 5, vol: 0.4,
    prompt: "Cold night wind over the open sea, a single slow gust slowly fading away to silence"},
];
