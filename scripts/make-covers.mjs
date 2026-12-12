// Kapak görsellerinin hafif sürümlerini üretir -> public/covers/<id>-640.jpg ve -1280.jpg
// Kullanım (proje kökünden):  node scripts/make-covers.mjs
// Yeni proje eklerken COVERS listesine ['proje-id', 'orijinal/dosya/yolu.jpg'] satırı ekle.
// Gereksinim: Node.js ve ffmpeg + ffprobe (PATH'te). Python GEREKMEZ.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT = path.join(PUBLIC, 'covers');
mkdirSync(OUT, { recursive: true });

const COVERS = [
  ['avlunun-krali', 'avlunun_krali/cover.jpg'],
  ['sovyet-cicek', 'sovyet_cicek_laboratuvari/cover.jpg'],
  ['rocket-rat', 'rocket_rat/cover.jpg'],
  ['nine-stages', 'nine_stages_of_heaven/cover.jpg'],
  // ['final-crystal', 'find_the_last_crystal/cover.jpg'], // gerçek kapağı ekleyince bu satırı aç
  ['uncultivated', 'uncultivated.jpg'],
  ['fine-flow', 'fine_flow.jpg'],
  ['the-tunnels', 'the_tunnels/cover.jpg'],
  ['fine-flow-ii', 'fine_flow_ii.jpg'],
];

function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.error) {
    console.error(`\n${cmd} çalıştırılamadı. Terminalde "${cmd} -version" yazınca sürüm görünmeli.`);
    console.error('Yeni kurduysan terminali / VS Code\'u kapatıp yeniden aç.\n');
    process.exit(1);
  }
  if (r.status !== 0) throw new Error(`${cmd} hata verdi:\n${r.stderr}`);
  return r.stdout;
}

const meta = {};
for (const [id, rel] of COVERS) {
  const src = path.join(PUBLIC, ...rel.split('/'));
  if (!existsSync(src)) { console.log(`ATLANDI (dosya yok): ${rel}`); continue; }
  const info = JSON.parse(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', src]));
  const { width: w, height: h } = info.streams[0];
  for (const target of [640, 1280]) {
    run('ffmpeg', ['-y', '-v', 'error', '-i', src, '-vf', `scale='min(${target},iw)':-2`, '-q:v', '4', path.join(OUT, `${id}-${target}.jpg`)]);
  }
  meta[id] = { w, h };
  const kb = (n) => Math.round(statSync(path.join(OUT, `${id}-${n}.jpg`)).size / 1024);
  console.log(`${id.padEnd(15)} ${w}x${h}  -> ${kb(640)} KB / ${kb(1280)} KB`);
}
writeFileSync(path.join(ROOT, 'src', 'data', 'covers.json'), JSON.stringify(meta, null, 1));
