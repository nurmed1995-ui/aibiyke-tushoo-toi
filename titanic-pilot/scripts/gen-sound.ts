import {spawnSync} from "node:child_process";
import {existsSync, mkdirSync, renameSync, unlinkSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import type {SoundCue} from "../src/story.ts";

// Run: ELEVENLABS_API_KEY=... node scripts/gen-sound.ts [script.ts] [public dir]   (default: the Titanic short)
const [script = "src/script.ts", pub = "public"] = process.argv.slice(2);
const {SOUNDS} = (await import(pathToFileURL(resolve(script)).href)) as {SOUNDS: SoundCue[]};
const dir = `${pub}/sound`;

// Skips clips that already exist: delete a file to make it again.
mkdirSync(dir, {recursive: true});
for (const s of SOUNDS) {
  const out = `${dir}/${s.file}.mp3`;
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
  // Without the Music permission (401) or a paid plan (402), music cues come from the sound effects model (up to 30 s).
  if (s.kind === "music" && (res.status === 401 || res.status === 402)) res = await sfx();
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
  const f = `${dir}/${s.file}.mp3`;
  const log = ffmpeg("-i", f, "-af", "loudnorm=print_format=json", "-f", "null", "-");
  const num = (k: string) => Number(log.match(new RegExp(`"${k}" : "(-?[\\d.]+|-inf)"`))?.[1]);
  const gain = Math.min(-20 - num("input_i"), -1 - num("input_tp"));
  if (!Number.isFinite(gain)) throw new Error(`${s.file}: could not measure loudness`);
  if (gain > 30) {
    unlinkSync(f); // nearly silent: boosting it would only bring up noise
    throw new Error(`${s.file}: clip came back nearly silent and was deleted; run again to make a new one`);
  }
  if (Math.abs(gain) < 1) continue;
  ffmpeg("-y", "-i", f, "-af", `volume=${gain.toFixed(1)}dB`, "-b:a", "128k", `${f}.tmp.mp3`);
  renameSync(`${f}.tmp.mp3`, f);
  console.log("level", s.file, `${gain > 0 ? "+" : ""}${gain.toFixed(1)} dB`);
}

// Where each `hit` clip first gets loud (first 10 ms window at half the peak level), so TitanicShort can line it up.
const hits: Record<string, number> = {};
for (const s of SOUNDS.filter((x) => x.hit)) {
  const r = spawnSync("npx", ["remotion", "ffmpeg", "-v", "error", "-i", `${dir}/${s.file}.mp3`, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", "-f", "wav", "-"], {shell: true, maxBuffer: 1 << 26});
  if (r.status !== 0) throw new Error(`${s.file}: could not decode: ${r.stderr}`);
  const data = r.stdout.indexOf("data") + 8; // samples start after the WAV "data" chunk header
  const pcm = new Int16Array(Uint8Array.from(r.stdout.subarray(data, data + ((r.stdout.length - data) & ~1))).buffer);
  const env: number[] = [];
  for (let i = 0; i + 160 <= pcm.length; i += 160) {
    let sum = 0;
    for (let j = i; j < i + 160; j++) sum += pcm[j] * pcm[j];
    env.push(Math.sqrt(sum / 160));
  }
  const peak = Math.max(...env);
  if (!(peak > 0)) throw new Error(`${s.file}: silent clip`);
  hits[s.file] = env.findIndex((v) => v >= peak / 2) / 100;
}
writeFileSync(`${dir}/hits.json`, JSON.stringify(hits, null, 1));
console.log("hits", hits);
