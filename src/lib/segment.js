// Segmentation par plus long appariement (max 6 caractères) sur un dictionnaire
// construit à partir du glossaire du texte, du deck et des packs HSK.
import { isHan } from './pinyin.js';

export function buildDictionary({ glossary = {}, cards = [], packs = [] }) {
  const dict = new Map();
  for (const p of packs) for (const w of p) if (!dict.has(w.hanzi)) dict.set(w.hanzi, { pinyin: w.pinyin, meaning: w.meaning });
  for (const c of cards) if (!c.deleted) dict.set(c.hanzi, { pinyin: c.pinyin, meaning: c.meaning });
  // mots fréquents des cartes (meilleure segmentation des phrases)
  for (const c of cards) for (const w of c.words || []) if (!dict.has(w.w)) dict.set(w.w, { pinyin: w.p, meaning: '' });
  for (const [w, [pinyin, meaning]] of Object.entries(glossary)) dict.set(w, { pinyin, meaning });
  return dict;
}

export function segment(text, dict, maxLen = 6) {
  const chars = Array.from(text);
  const out = [];
  let i = 0;
  while (i < chars.length) {
    const ch = chars[i];
    if (!isHan(ch)) {
      // regroupe la ponctuation / l'alphanumérique
      let j = i;
      let s = '';
      while (j < chars.length && !isHan(chars[j])) s += chars[j++];
      out.push({ t: s, han: false });
      i = j;
      continue;
    }
    let match = null;
    for (let len = Math.min(maxLen, chars.length - i); len >= 1; len--) {
      const cand = chars.slice(i, i + len).join('');
      if (dict.has(cand)) {
        match = cand;
        break;
      }
    }
    const t = match || ch;
    const entry = dict.get(t);
    out.push({ t, han: true, pinyin: entry?.pinyin || '', meaning: entry?.meaning || '', known: !!entry });
    i += Array.from(t).length;
  }
  return out;
}

export function uniqueHan(str) {
  return new Set(Array.from(str).filter(isHan));
}
