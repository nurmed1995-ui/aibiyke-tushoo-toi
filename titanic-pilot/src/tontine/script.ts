import durations from "../../public/tontine/vo/durations.json" with {type: "json"};
import {makeTimeline, type RawLine, type SoundCue} from "../story.ts";

// The tontine short. Facts checked in Dec 2026: Louis XIV's royal tontine of 1689 (shares of 300 livres,
// money for the war); the last survivor, Charlotte Barbier, a widow, died in Paris in 1726 aged 96,
// her last yearly payment over 73,000 livres (73,000 or 73,500 by source); Lorenzo de Tonti was held in
// the Bastille 1668–1675 and died in obscurity around 1684, before France ran his scheme.
// Left out on purpose: how many people joined (no source gives it) and how many times her stake she got
// (one source says she bought into two tontines).

// Scene lengths in frames (30 fps).
export const SCENES = [
  {name: "Hook", dur: 210},
  {name: "Rules", dur: 390},
  {name: "Funeral", dur: 115},
  {name: "Charlotte", dur: 205},
  {name: "Years", dur: 225},
  {name: "Last", dur: 360},
  {name: "Visit", dur: 215},
  {name: "Tonti", dur: 330},
  {name: "Outro", dur: 185},
] as const;

const RAW: RawLine[] = [
  {scene: "Hook", at: 4, text: "In 1689, the King of France sold people a bet.", hl: ["bet."]},
  {scene: "Hook", at: 128, text: "A bet… on me.", hl: ["me."]},
  {scene: "Rules", at: 5, text: "They called it a tontine.", hl: ["tontine."]},
  {scene: "Rules", at: 70, text: "Everyone pays in. Every year, the pot pays whoever's still alive.", hl: ["alive."]},
  {scene: "Rules", at: 210, text: "When I take someone, their share goes to the rest."},
  {scene: "Rules", at: 312, text: "Last one standing gets everything.", hl: ["everything."]},
  {scene: "Funeral", at: 5, text: "So every funeral… was a pay raise.", hl: ["pay", "raise."]},
  {scene: "Charlotte", at: 5, text: "One of the players was Charlotte Barbier.", hl: ["Charlotte", "Barbier."]},
  {scene: "Charlotte", at: 95, text: "A Paris widow. She put in 300 livres.", hl: ["300"]},
  {scene: "Years", at: 5, text: "Then I got to work."},
  {scene: "Years", at: 56, text: "Year after year, I crossed out names."},
  {scene: "Years", at: 150, text: "And her payments kept growing.", hl: ["growing."]},
  {scene: "Last", at: 5, text: "By 1726, she was the last name left.", hl: ["last"]},
  {scene: "Last", at: 112, text: "Ninety-six years old."},
  {scene: "Last", at: 178, text: "Collecting over 73,000 livres a year.", hl: ["73,000"]},
  {scene: "Last", at: 288, text: "Just for staying alive.", hl: ["alive."]},
  {scene: "Visit", at: 10, text: "Then I came for her too."},
  {scene: "Visit", at: 80, text: "She beat everyone. She even beat me… for a while.", hl: ["me…"]},
  {scene: "Tonti", at: 5, text: "And the man who invented it? Lorenzo de Tonti.", hl: ["Lorenzo", "Tonti."]},
  {scene: "Tonti", at: 118, text: "Seven years in the Bastille.", hl: ["Bastille."]},
  {scene: "Tonti", at: 195, text: "He died forgotten… before France ever played his game."},
  {scene: "Outro", at: 5, text: "People still bet on me, you know."},
  {scene: "Outro", at: 78, text: "Now they call it… life insurance.", hl: ["life", "insurance."]},
];

export const {sceneStart, total: TOTAL, lines: LINES} = makeTimeline(SCENES, RAW, durations);

// Crossings in Years.tsx: crossed = interpolate(f, [20, 60, 120, 200], [0, 2, 8, 17]); one quill stroke starts per name.
// Stroke j starts when `crossed` reaches j.
const STROKES = Array.from({length: 17}, (_, j) => Math.round(j < 2 ? 20 + j * 20 : j < 8 ? 60 + (j - 2) * 10 : 120 + (j - 8) * (80 / 9)));

// eyes, clock and wind are copies of the Titanic clips.
export const SOUNDS: SoundCue[] = [
  {file: "minuet", kind: "music", scene: "Hook", at: 0, sec: 24, len: 715, vol: 0.5,
    prompt: "A dark, elegant baroque minuet for harpsichord and a small string ensemble, French royal court of Louis XIV in the 1680s, minor key, steady 3/4 time, mysterious and slightly sinister, quietly ironic. No vocals, no drums."},
  {file: "years", kind: "music", scene: "Charlotte", at: 0, sec: 27, len: 790, vol: 0.5,
    prompt: "A slow, wistful baroque harpsichord solo with soft strings, a delicate minuet in a minor key, an intimate candlelit salon in 18th-century Paris, time passing, gently building toward the end. No vocals, no drums."},
  {file: "dark", kind: "music", scene: "Tonti", at: 0, sec: 17, len: 515, vol: 0.45,
    prompt: "Dark, brooding baroque strings and a low harpsichord, slow and ominous, the mood of a stone prison cell, ending on a soft unresolved chord. No vocals, no drums."},

  {file: "night", kind: "sfx", scene: "Hook", at: 0, sec: 7, len: 210, vol: 0.35,
    prompt: "An excited crowd in an old Paris street at night in 1689: people murmuring and calling out, a few cheers, distant horse hooves on cobblestones, no music"},
  {file: "scroll", kind: "sfx", scene: "Hook", at: 18, sec: 1.5, vol: 0.5, hit: true,
    prompt: "Close-up foley: an old parchment scroll quickly unrolled, one crisp papery rustle, quiet"},
  {file: "coinpile", kind: "sfx", scene: "Hook", at: 58, sec: 4, vol: 0.35,
    prompt: "Many gold coins tossed one after another onto a pile of coins, rich metallic clinking, close, no music"},
  {file: "eyes", kind: "sfx", scene: "Hook", at: 150, sec: 2, vol: 0.5, hit: true, prompt: "copied from the Titanic short"},

  {file: "chest", kind: "sfx", scene: "Rules", at: 100, sec: 2, vol: 0.45, hit: true,
    prompt: "Close-up foley: a handful of gold coins poured into a wooden chest, a short bright cascade of clinks"},
  {file: "soul", kind: "sfx", scene: "Rules", at: [235, 318, 346, 361], sec: 1, vol: 0.35, hit: true,
    prompt: "A soft ghostly breath, a short airy whoosh rising upward and fading, ethereal, subtle, no bells"},
  {file: "kaching", kind: "sfx", scene: "Rules", at: 366, sec: 1.5, vol: 0.4, hit: true,
    prompt: "A single gold coin landing on a wooden table with a bright ringing metallic chime, close, dry"},

  {file: "bell", kind: "sfx", scene: "Funeral", at: 0, sec: 5, vol: 0.4, hit: true,
    prompt: "One slow funeral church bell toll, a deep bronze bell struck once with a long fading ring, heard across an old city"},
  {file: "kaching", kind: "sfx", scene: "Funeral", at: 62, sec: 1.5, vol: 0.55, hit: true, prompt: "same clip as above"},

  {file: "drop3", kind: "sfx", scene: "Charlotte", at: 164, sec: 1.5, vol: 0.5, hit: true,
    prompt: "Close-up foley: three heavy gold coins dropped one by one into a wooden chest, three distinct clinks"},

  {file: "quill", kind: "sfx", scene: "Years", at: STROKES, sec: 1, len: 10, vol: 0.35, hit: true,
    prompt: "Close-up foley: a quill pen crossing out a line on parchment with one quick, firm scratching stroke, dry, quiet room"},

  {file: "rain", kind: "sfx", scene: "Last", at: 190, sec: 4, vol: 0.45, fadeOut: 20,
    prompt: "A shower of gold coins pouring down onto a wooden table, a continuous rich cascade of metallic clinks, close, no music"},
  {file: "door", kind: "sfx", scene: "Last", at: 312, sec: 2, vol: 0.35,
    prompt: "An old heavy wooden door slowly creaking open in a quiet stone room, no music"},

  {file: "clock", kind: "sfx", scene: "Visit", at: 0, sec: 10, len: 215, vol: 0.25, fadeOut: 20, prompt: "copied from the Titanic short"},
  {file: "snuff", kind: "sfx", scene: "Visit", at: 190, sec: 1, vol: 0.6, hit: true,
    prompt: "Close-up foley: a candle flame blown out with one soft short breath and a tiny hiss, quiet room"},

  {file: "bars", kind: "sfx", scene: "Tonti", at: 122, sec: 2.5, vol: 0.7, hit: true,
    prompt: "A heavy iron prison cell gate slamming shut: one loud metallic clang and a short rattle, stone dungeon reverb"},
  {file: "wind", kind: "sfx", scene: "Tonti", at: 200, sec: 5, vol: 0.3, prompt: "copied from the Titanic short"},

  {file: "city", kind: "sfx", scene: "Outro", at: 0, sec: 6, len: 185, vol: 0.35,
    prompt: "A modern city street at night: distant traffic hum, one car passing, a faint siren far away, no music"},
  {file: "neon", kind: "sfx", scene: "Outro", at: 100, sec: 2, vol: 0.4, hit: true,
    prompt: "A large neon sign flickering on: a few sharp electric buzzes and crackles, then a steady low hum"},
  {file: "bookshut", kind: "sfx", scene: "Outro", at: 175, sec: 1, vol: 0.6, hit: true,
    prompt: "Close-up foley: a heavy old leather book snapped shut, one firm dull thud, quiet room"},
];
