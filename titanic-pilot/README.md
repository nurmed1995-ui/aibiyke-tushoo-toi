# Death as a witness: Shorts (animatics)

Two vertical Shorts:

- **Titanic Band** (`TitanicShort`, 64 s)
- **The Tontine** (`TontineShort`, 74.5 s): Louis XIV sells a bet on death; Charlotte Barbier outlives everyone

Both are 1080×1920, 30 fps. Narrator: Death, who has no face, only two eye-lights.
Style: 2.5D parallax. This version is an animatic: the art is placeholder vector art made in code,
meant to lock timing, framing and the script before the final hand-drawn art goes in.

## Run

```bash
npm i
npx remotion studio      # preview and edit
npx remotion render TitanicShort out/titanic-short.mp4
npm run master           # loudness to YouTube's −14 LUFS: out/titanic-short-master.mp4
npx remotion render TontineShort out/tontine-short.mp4
npm run master:tontine   # out/tontine-short-master.mp4
```

## Structure

- `src/story.ts` and `src/Short.tsx`: what every short shares: the timeline maker and the renderer (scenes in a
  `<TransitionSeries>` with crossfades, captions, film grain, voice, music ducking and sound effects)
- `src/Root.tsx`: registers each short, plus its scenes in a Studio folder
- `src/TitanicShort.tsx`: the Titanic short, built from its 8 scenes
- `src/scenes/*`: one file per scene, each also registered on its own in Studio
- `src/characters.tsx`: Death (eye states: neutral, down, wide, happy, angry, soft) and the musicians
- `src/common.tsx`: palette, parallax `Layer`, sky, ocean, ship, iceberg, lamp, notes
- `src/script.ts`: scene lengths and the English script; each line starts at a frame inside its scene, captions end with the voice clip
- `src/Captions.tsx`: draws the captions
- `src/tontine/`: the tontine short: `script.ts` (script and sounds), `art.tsx` (Paris, the King, coins, ledger, portraits),
  `scenes/*` (9 scenes), `TontineShort.tsx`; its voice and sounds are in `public/tontine/`
- `scripts/gen-vo.ts`: makes `public/vo/NN.mp3` and `durations.json` with ElevenLabs (voice "George")
- `scripts/gen-sound.ts`: makes the music and sound effects in `public/sound/` from `SOUNDS` in `script.ts`,
  then levels them to about −20 LUFS and finds where each `hit` clip gets loud, so the hit lands on its frame. It skips clips that exist: delete one to make it again. Music comes
  from ElevenLabs Music if the key has that permission, otherwise from the sound effects model.

## Before publishing

- Voiceover: after editing a line in `src/script.ts`, run
  `NODE_USE_ENV_PROXY=1 ELEVENLABS_API_KEY=<key> node scripts/gen-vo.ts`. For the tontine, both generators take
  the script and the folder: `node scripts/gen-vo.ts src/tontine/script.ts public/tontine` (same for gen-sound.ts). If a new clip runs into the
  next line, Studio stops with an error that names the line; move its `at` in `script.ts`.
- Tontine facts are listed at the top of `src/tontine/script.ts`.
- Titanic facts checked (Dec 2026): 11:40 PM collision, sank 2:20 AM (2 h 40 min); about 1,500 dead;
  Hartley born 2 June 1878, so 33; eight musicians, none survived; C. W. & F. N. Black sent
  Andrew Hume a bill for his son J. L. "Jock" Hume's uniform (sources disagree on the amount,
  so the video shows none).
- Fonts: Inter and Caladea are taken from the system; install them if Studio falls back to other fonts.
