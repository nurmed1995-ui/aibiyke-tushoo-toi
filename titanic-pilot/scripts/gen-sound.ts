import {existsSync, mkdirSync, writeFileSync} from "node:fs";
import {SOUNDS} from "../src/script.ts";

// Skips clips that already exist: delete a file to make it again.
mkdirSync("public/sound", {recursive: true});
for (const s of SOUNDS) {
  const out = `public/sound/${s.file}.mp3`;
  if (existsSync(out)) continue;
  const [path, body] =
    s.kind === "music"
      ? ["music", {prompt: s.prompt, music_length_ms: s.sec * 1000, model_id: "music_v1", force_instrumental: true}]
      : ["sound-generation", {text: s.prompt, duration_seconds: s.sec, prompt_influence: 0.5}];
  const res = await fetch(`https://api.elevenlabs.io/v1/${path}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: {"xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json"},
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${s.file}: HTTP ${res.status} ${await res.text()}`);
  writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log("ok", s.file);
}
