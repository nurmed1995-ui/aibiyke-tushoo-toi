// Generates one voiceover clip per script line into <public dir>/vo/NN.mp3 with ElevenLabs.
// Run: ELEVENLABS_API_KEY=... node scripts/gen-vo.ts [script.ts] [public dir]   (default: the Titanic short)
import {mkdirSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";

const [script = "src/script.ts", out = "public"] = process.argv.slice(2);
const {LINES} = (await import(pathToFileURL(resolve(script)).href)) as {LINES: {text: string}[]};

const seconds: number[] = [];

const VOICE = "JBFqnCBsd6RMkjVDRZzb"; // "George": warm British narrator, picked for Death
mkdirSync(`${out}/vo`, {recursive: true});

for (const [i, line] of LINES.entries()) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: {"xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json"},
    body: JSON.stringify({
      text: line.text,
      model_id: "eleven_multilingual_v2",
      // Neighbouring lines keep the intonation continuous across clips.
      previous_text: LINES[i - 1]?.text,
      next_text: LINES[i + 1]?.text,
      voice_settings: {stability: 0.5, similarity_boost: 0.75, style: 0.3},
    }),
  });
  if (!res.ok) throw new Error(`line ${i}: HTTP ${res.status} ${await res.text()}`);
  const mp3 = Buffer.from(await res.arrayBuffer());
  writeFileSync(`${out}/vo/${String(i).padStart(2, "0")}.mp3`, mp3);
  seconds.push(+((mp3.length * 8) / 128000).toFixed(2)); // 128 kbps CBR, so size gives duration
  console.log("ok", i, line.text);
}
writeFileSync(`${out}/vo/durations.json`, JSON.stringify(seconds));
