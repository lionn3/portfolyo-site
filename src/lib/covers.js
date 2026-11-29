import covers from '../data/covers.json';

/** Kapak var mı? (scripts/make-covers.py covers.json'a yazar) */
export function hasCover(id) {
  return Boolean(covers[id]);
}

/** '/covers/<id>-640.jpg' ya da kapak yoksa null */
export function coverSrc(id, width = 640) {
  return hasCover(id) ? `/covers/${id}-${width}.jpg` : null;
}

/** Orijinal 1:1 oranına göre img width/height değerleri */
export function coverSize(id, width = 640) {
  const c = covers[id];
  if (!c) return null;
  const w = Math.min(width, c.w);
  return { width: w, height: Math.round((w * c.h) / c.w) };
}
