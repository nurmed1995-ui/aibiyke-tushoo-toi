import {spawnSync} from "node:child_process";
import {existsSync, mkdirSync, renameSync, writeFileSync} from "node:fs";
import {SOUNDS} from "../src/script.ts";

// Skips clips that already exist: delete a file to make it again.
mkdirSync("public/sound", {recursive: true});
for (const s of SOUNDS) {
  const out = `public/sound/${s.file}.mp3`;
  if (existsSync(out)) continue;
  const call = (path: string, body: object) =>
    fetch(`https://api.elevenlabs.io/v1/${path}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: {"xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json"},
      body: JSON.stringify(body),
    });
  const sfx = () => call("sound-generation", {text: s.prompt, duration_seconds: s.sec, prompt_influence: 0.5});
  let res = s.kind === "music"
    ? await call("music", {prompt: s.prompt, music_length_ms: s.sec * 1000, model_id: "music_v1", force_instrumental: true})
    : await sfx();
  // Without the key's Music permission, music cues come from the sound effects model (up to 30 s).
  if (s.kind === "music" && res.status === 401) res = await sfx();
  if (!res.ok) throw new Error(`${s.file}: HTTP ${res.status} ${await res.text()}`);
  writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log("ok", s.file);
}

// Bring every clip to about -20 LUFS, never past -1 dB peak, so `vol` in SOUNDS is a plain mix level.
// Safe to rerun: clips already at the target are left alone.
const ffmpeg = (...args: string[]) => {
  const r = spawnSync("npx", ["remotion", "ffmpeg", "-hide_banner", "-nostats", ...args], {encoding: "utf8", shell: true});
  if (r.status !== 0) throw new Error(`ffmpeg ${args.join(" ")}: ${r.stderr}`);
  return r.stderr;
};
for (const s of SOUNDS) {
  const f = `public/sound/${s.file}.mp3`;
  const log = ffmpeg("-i", f, "-af", "loudnorm=print_format=json", "-f", "null", "-");
  const num = (k: string) => Number(log.match(new RegExp(`"${k}" : "(-?[\\d.]+|-inf)"`))?.[1]);
  const gain = Math.min(-20 - num("input_i"), -1 - num("input_tp"));
  if (!Number.isFinite(gain)) throw new Error(`${s.file}: could not measure loudness`);
  if (Math.abs(gain) < 1) continue;
  ffmpeg("-y", "-i", f, "-af", `volume=${gain.toFixed(1)}dB`, "-b:a", "128k", `${f}.tmp.mp3`);
  renameSync(`${f}.tmp.mp3`, f);
  console.log("level", s.file, `${gain > 0 ? "+" : ""}${gain.toFixed(1)} dB`);
}
