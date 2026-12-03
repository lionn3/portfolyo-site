import { wavePath, fmtTime } from '../lib/waveform.js';

/**
 * Kalıcı oynatıcı. Astro ClientRouter ile sayfa değişse bile <audio> yaşar
 * (Player.astro içindeki transition:persist). Bu dosya sayfa başına bir kez çalışır;
 * tüm tıklamalar document üzerinden (event delegation) yakalanır.
 */

const $ = (id) => document.getElementById(id);
const audio = $('audio');
const player = $('player');
const meta = JSON.parse($('audio-meta')?.textContent || '{}');

const UI = {
  en: { play: 'Play', pause: 'Pause', error: 'This track could not be loaded.', loopOn: 'Loop: on', loopOff: 'Loop: off' },
  fr: { play: 'Lire', pause: 'Pause', error: "Ce morceau n'a pas pu être chargé.", loopOn: 'Boucle : activée', loopOff: 'Boucle : désactivée' },
};
const lang = () => (document.documentElement.dataset.lang === 'fr' ? 'fr' : 'en');

const state = { queue: [], index: -1, pendingSeek: null, failed: false };
const current = () => state.queue[state.index];

const el = {
  toggle: $('p-toggle'), prev: $('p-prev'), next: $('p-next'),
  title: $('p-title'), project: $('p-project'),
  cur: $('p-cur'), dur: $('p-dur'), wave: $('p-wave'),
  waveBase: $('p-wave-base'), waveFill: $('p-wave-fill'), vol: $('p-vol'), loop: $('p-loop'),
};

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const durationOf = (item) => (Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : meta[item.src]?.duration || 0);

/* ---------- sıra (queue) ---------- */
function rowToItem(row) {
  return {
    src: row.dataset.src,
    title: row.dataset.title,
    project: { en: row.dataset.projectEn, fr: row.dataset.projectFr },
    cover: row.dataset.cover || null,
    kind: row.dataset.kind,
  };
}
function queueFromRow(row) {
  const group = row.closest('[data-queue]');
  const rows = group ? [...group.querySelectorAll('[data-track]')] : [row];
  return { items: rows.map(rowToItem), index: Math.max(0, rows.indexOf(row)) };
}

/* ---------- oynatma ---------- */
function load(index, startFrac = null) {
  const item = state.queue[index];
  if (!item) return;
  state.index = index;
  state.failed = false;
  state.pendingSeek = startFrac;
  audio.src = item.src;
  paintNow(item);
  setMediaSession(item);
  audio.play().catch(() => { /* kullanıcı başka bir parçaya geçti ya da tarayıcı engelledi */ });
  syncUI();
}

function startQueue(items, index, startFrac = null) {
  state.queue = items;
  load(index, startFrac);
}

function playRow(row, frac = null) {
  const item = rowToItem(row);
  const cur = current();
  if (cur && cur.src === item.src) {
    if (frac === null) return toggle();
    seekFrac(frac);
    if (audio.paused) audio.play().catch(() => {});
    return;
  }
  const { items, index } = queueFromRow(row);
  startQueue(items, index, frac);
}

function toggle() {
  if (!current()) return;
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
}

function seekFrac(frac) {
  const item = current();
  if (!item) return;
  const d = durationOf(item);
  if (d) audio.currentTime = clamp01(frac) * d;
}

function step(delta) {
  const next = state.index + delta;
  if (next < 0 || next >= state.queue.length) return;
  load(next);
}

/* ---------- arayüz ---------- */
function paintNow(item) {
  player.hidden = false;
  player.dataset.kind = item.kind;
  el.title.textContent = item.title;
  el.project.textContent = item.project[lang()];
  const peaks = meta[item.src]?.peaks;
  const d = peaks ? wavePath(peaks) : '';
  el.waveBase.setAttribute('d', d);
  el.waveFill.setAttribute('d', d);
  el.dur.textContent = fmtTime(meta[item.src]?.duration ?? 0);
  el.cur.textContent = '0:00';
  setProgress(0);
}

function setProgress(frac) {
  const pct = `${(clamp01(frac) * 100).toFixed(2)}%`;
  player.style.setProperty('--p', pct);
  el.wave.setAttribute('aria-valuenow', String(Math.round(clamp01(frac) * 100)));
  const item = current();
  if (!item) return;
  document.querySelectorAll(`[data-track][data-src="${item.src}"]`).forEach((row) => row.style.setProperty('--p', pct));
}

function syncUI() {
  const item = current();
  const playing = Boolean(item) && !audio.paused && !state.failed;
  const t = UI[lang()];
  player.classList.toggle('is-playing', playing);
  el.toggle.setAttribute('aria-label', playing ? t.pause : t.play);
  el.loop.setAttribute('aria-pressed', String(audio.loop));
  el.loop.setAttribute('aria-label', audio.loop ? t.loopOn : t.loopOff);
  el.prev.disabled = state.index <= 0;
  el.next.disabled = state.index < 0 || state.index >= state.queue.length - 1;
  if (item) el.project.textContent = state.failed ? t.error : item.project[lang()];

  document.querySelectorAll('[data-track]').forEach((row) => {
    const isCur = Boolean(item) && row.dataset.src === item.src;
    row.classList.toggle('is-current', isCur);
    row.classList.toggle('is-playing', isCur && playing);
    if (!isCur) row.style.setProperty('--p', '0%');
    const btn = row.querySelector('[data-play]');
    if (btn) btn.setAttribute('aria-label', `${isCur && playing ? t.pause : t.play} ${row.dataset.title}`);
  });
  if (item) {
    const d = durationOf(item);
    setProgress(d ? audio.currentTime / d : 0);
  }
}

function setMediaSession(item) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: item.title,
    artist: 'Arhan Bora Egemen',
    album: item.project.en,
    artwork: item.cover ? [{ src: item.cover, sizes: '640x640', type: 'image/jpeg' }] : [],
  });
  navigator.mediaSession.setActionHandler('play', () => audio.play().catch(() => {}));
  navigator.mediaSession.setActionHandler('pause', () => audio.pause());
  navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
  navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
}

/* ---------- audio olayları ---------- */
audio.addEventListener('loadedmetadata', () => {
  const item = current();
  if (item) el.dur.textContent = fmtTime(durationOf(item));
  if (state.pendingSeek !== null) {
    seekFrac(state.pendingSeek);
    state.pendingSeek = null;
  }
});
audio.addEventListener('timeupdate', () => {
  const item = current();
  if (!item) return;
  const d = durationOf(item);
  el.cur.textContent = fmtTime(audio.currentTime);
  setProgress(d ? audio.currentTime / d : 0);
});
audio.addEventListener('play', syncUI);
audio.addEventListener('pause', syncUI);
audio.addEventListener('ended', () => {
  if (state.index < state.queue.length - 1) step(1);
  else { setProgress(0); syncUI(); }
});
audio.addEventListener('error', () => {
  if (!audio.getAttribute('src')) return;
  state.failed = true;
  syncUI();
});

/* ---------- kontroller ---------- */
el.toggle.addEventListener('click', toggle);
el.next.addEventListener('click', () => step(1));
el.prev.addEventListener('click', () => {
  if (audio.currentTime > 3) audio.currentTime = 0;
  else step(-1);
});
/* ---------- döngü (loop) ---------- */
// audio.loop açıkken 'ended' olayı tetiklenmez: parça bitince kendiliğinden başa sarar, sıra ilerlemez.
function setLoop(on) {
  audio.loop = on;
  try { localStorage.setItem('loop', on ? '1' : '0'); } catch (_) { /* yoksay */ }
  syncUI();
}
el.loop.addEventListener('click', () => setLoop(!audio.loop));
try { audio.loop = localStorage.getItem('loop') === '1'; } catch (_) { /* yoksay */ }
audio.volume = Number(el.vol.value);
el.vol.addEventListener('input', () => { audio.volume = Number(el.vol.value); });

function fracFromPointer(e, node) {
  const r = node.getBoundingClientRect();
  return clamp01((e.clientX - r.left) / r.width);
}
let scrubbing = false;
el.wave.addEventListener('pointerdown', (e) => {
  if (!current()) return;
  scrubbing = true;
  el.wave.setPointerCapture(e.pointerId);
  seekFrac(fracFromPointer(e, el.wave));
});
el.wave.addEventListener('pointermove', (e) => { if (scrubbing) seekFrac(fracFromPointer(e, el.wave)); });
el.wave.addEventListener('pointerup', () => { scrubbing = false; });
el.wave.addEventListener('pointercancel', () => { scrubbing = false; });
el.wave.addEventListener('keydown', (e) => {
  const item = current();
  if (!item) return;
  const d = durationOf(item);
  const keys = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 };
  if (e.key in keys) { audio.currentTime = Math.min(d, Math.max(0, audio.currentTime + keys[e.key])); e.preventDefault(); }
  else if (e.key === 'Home') { audio.currentTime = 0; e.preventDefault(); }
  else if (e.key === 'End') { audio.currentTime = Math.max(0, d - 0.1); e.preventDefault(); }
});

/* ---------- sayfa içi tıklamalar (delegation) ---------- */
const padAudio = new Map();
function hitPad(btn) {
  const src = btn.dataset.src;
  let a = padAudio.get(src);
  if (!a) { a = new Audio(src); a.preload = 'auto'; padAudio.set(src, a); }
  a.currentTime = 0;
  a.play().catch(() => {});
  btn.classList.add('is-hit');
  setTimeout(() => btn.classList.remove('is-hit'), 350);
}

document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;

  const all = target.closest('[data-play-all]');
  if (all) {
    const group = document.getElementById(all.dataset.playAll);
    const first = group?.querySelector('[data-track]');
    if (first) playRow(first);
    return;
  }
  const pad = target.closest('[data-pad]');
  if (pad) { hitPad(pad); return; }

  const wave = target.closest('[data-track] [data-wave]');
  if (wave) {
    playRow(wave.closest('[data-track]'), fracFromPointer(e, wave));
    return;
  }
  const btn = target.closest('[data-track] [data-play]');
  if (btn) playRow(btn.closest('[data-track]'));
});

/* ---------- dil seçici ---------- */
function applyLang(l) {
  document.documentElement.dataset.lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-lang-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.langSet === l)));
}
document.addEventListener('click', (e) => {
  const b = e.target instanceof Element ? e.target.closest('[data-lang-set]') : null;
  if (!b) return;
  const l = b.dataset.langSet === 'fr' ? 'fr' : 'en';
  try { localStorage.setItem('lang', l); } catch (_) { /* özel mod vb. */ }
  applyLang(l);
  const item = current();
  if (item) el.project.textContent = state.failed ? UI[l].error : item.project[l];
  syncUI();
});

/* ---------- sayfa geçişleri ---------- */
function onPage() {
  let l = 'en';
  try { l = localStorage.getItem('lang') === 'fr' ? 'fr' : 'en'; } catch (_) { /* yoksay */ }
  applyLang(l);
  syncUI();
}
document.addEventListener('astro:page-load', onPage);
if (document.readyState !== 'loading') onPage();
