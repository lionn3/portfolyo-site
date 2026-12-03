// Her mp3 için süre + dalga formu özeti üretir -> src/data/audio-meta.json
// Kullanım (proje kökünden):  node scripts/make-peaks.mjs
// Gereksinim: Node.js ve ffmpeg (PATH'te). Python / numpy GEREKMEZ.
import { spawnSync } from 'node:child_process';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const BARS = 96;
const SR = 8000;

function findMp3(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) out.push(...findMp3(p));
    else if (name.toLowerCase().endsWith('.mp3')) out.push(p);
  }
  return out.sort();
}

function decode(file) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], {
    maxBuffer: 1024 * 1024 * 256,
  });
  if (r.error) {
    console.error('\nffmpeg çalıştırılamadı. Terminalde "ffmpeg -version" yazınca sürüm görünmeli.');
    console.error('Yeni kurduysan terminali / VS Code\'u kapatıp yeniden aç.\n');
    process.exit(1);
  }
  if (r.status !== 0) throw new Error(`ffmpeg hata verdi: ${file}\n${r.stderr?.toString()}`);
  const buf = r.stdout;
  const n = Math.floor(buf.length / 2);
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = buf.readInt16LE(i * 2) / 32768;
  return s;
}

function percentile(sorted, q) {
  const idx = (sorted.length - 1) * q;
  const lo = Math.floor(idx), hi = Math.ceil(idx);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

function peaks(samples) {
  if (samples.length === 0) return new Array(BARS).fill(0);
  const vals = [];
  const base = Math.floor(samples.length / BARS);
  const extra = samples.length % BARS;
  let pos = 0;
  for (let b = 0; b < BARS; b++) {
    const len = base + (b < extra ? 1 : 0);
    let sum = 0;
    for (let i = pos; i < pos + len; i++) sum += samples[i] * samples[i];
    vals.push(len ? Math.sqrt(sum / len) : 0);
    pos += len;
  }
  const top = percentile([...vals].sort((a, b) => a - b), 0.98) || 1;
  return vals.map((v) => Math.round(Math.min(1, Math.max(0, v / top)) * 100));
}

const meta = {};
for (const file of findMp3(PUBLIC)) {
  const rel = '/' + path.relative(PUBLIC, file).split(path.sep).join('/');
  const s = decode(file);
  const duration = Math.round((s.length / SR) * 100) / 100;
  meta[rel] = { duration, peaks: peaks(s) };
  console.log(rel.padEnd(60), duration.toFixed(1).padStart(8) + 's');
}

const out = path.join(ROOT, 'src', 'data', 'audio-meta.json');
writeFileSync(out, JSON.stringify(meta));
console.log(`\n${Object.keys(meta).length} dosya -> src/data/audio-meta.json`);
