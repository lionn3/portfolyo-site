import meta from '../data/audio-meta.json';

/** @typedef {{ duration: number, peaks: number[] }} AudioMeta */

/** Tüm ses dosyalarının süre + dalga formu özeti (scripts/make-peaks.py üretir). */
export const audioMeta = /** @type {Record<string, AudioMeta>} */ (meta);

/** Bir mp3 için meta döndürür; yoksa build'i anlamlı bir hata ile durdurur. */
export function getMeta(src) {
  const m = audioMeta[src];
  if (!m) {
    throw new Error(`"${src}" için ses verisi yok. Proje kökünde şunu çalıştır: python3 scripts/make-peaks.py`);
  }
  return m;
}

/** Tek bir <path> d değeri üretir: her çubuk dikey bir çizgi. */
export function wavePath(peaks, width = 192, height = 32) {
  const step = width / peaks.length;
  const mid = height / 2;
  let d = '';
  for (let i = 0; i < peaks.length; i++) {
    const h = Math.max(2, (peaks[i] / 100) * (height - 2));
    const x = (i * step + step / 2).toFixed(2);
    d += `M${x} ${(mid - h / 2).toFixed(2)}V${(mid + h / 2).toFixed(2)}`;
  }
  return d;
}

/** 83.4 -> "1:23" */
export function fmtTime(s) {
  if (!Number.isFinite(s) || s < 0) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}
