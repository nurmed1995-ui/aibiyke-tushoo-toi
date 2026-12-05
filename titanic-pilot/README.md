# Titanic Band: Shorts pilot (animatic)

60-second vertical Short (1080×1920, 30 fps). Narrator: Death, who has no face, only two eye-lights.
Style: 2.5D parallax. This version is an animatic: the art is placeholder vector art made in code,
meant to lock timing, framing and the script before the final hand-drawn art goes in.

## Run

```bash
npm i
npx remotion studio      # preview and edit
npx remotion render TitanicShort out/titanic-short.mp4
```

## Structure

- `src/TitanicShort.tsx`: the main video, 8 scenes in a `<Series>` plus captions and film grain
- `src/scenes/*`: one file per scene, each also registered on its own in Studio
- `src/characters.tsx`: Death (eye states: neutral, down, wide, happy, angry, soft) and the musicians
- `src/common.tsx`: palette, parallax `Layer`, sky, ocean, ship, iceberg, lamp, notes
- `src/Captions.tsx`: the English script with timings (frames at 30 fps)

## Before publishing

- No voiceover yet: add it as `public/vo.mp3` and an `<Audio>` in `TitanicShort.tsx`, then retime `LINES`.
- Facts checked (Dec 2026): 11:40 PM collision, sank 2:20 AM (2 h 40 min); about 1,500 dead;
  Hartley born 2 June 1878, so 33; eight musicians, none survived; C. W. & F. N. Black sent
  Andrew Hume a bill for his son J. L. "Jock" Hume's uniform (sources disagree on the amount,
  so the video shows none).
- Fonts: Inter and Caladea are taken from the system; install them if Studio falls back to other fonts.
