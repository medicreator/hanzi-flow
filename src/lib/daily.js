// Lecture du jour : phrases réelles (HSK / Tatoeba) choisies pour faire relire les caractères
// introduits aujourd'hui, avec uniquement des caractères déjà vus (≤ 1 inconnu en dernier recours).
import { dayKey, parseDay } from './dates.js';
import { isHan } from './pinyin.js';
import { startOfDay } from './srs.js';

let corpusPromise = null;
export function loadCorpus() {
  if (!corpusPromise) {
    corpusPromise = fetch('./sentences.json')
      .then((r) => { if (!r.ok) throw new Error(`sentences.json : HTTP ${r.status}`); return r.json(); })
      .catch((e) => { corpusPromise = null; throw e; });
  }
  return corpusPromise;
}

function rng(seedStr) {
  let h = 2166136261;
  for (const ch of seedStr) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

// Caractères cibles : introduits aujourd'hui ; sinon (ou en complément) les plus récents des 3 derniers jours ;
// si rien n'a encore été introduit, les prochains nouveaux de la file.
export function pickTargets(cards, logs, upcoming = [], day = dayKey(), max = 12) {
  const dayStart = parseDay(day).getTime();
  const firstSeen = new Map();
  for (const l of logs) if (!firstSeen.has(l.cardId) || l.ts < firstSeen.get(l.cardId)) firstSeen.set(l.cardId, l.ts);
  const introduced = cards
    .filter((c) => !c.deleted && c.state !== 'new' && Array.from(c.hanzi).length === 1 && isHan(c.hanzi))
    .map((c) => ({ c, t: firstSeen.get(c.id) ?? c.createdAt }))
    .sort((a, b) => b.t - a.t);
  const today = introduced.filter((x) => x.t >= dayStart).map((x) => x.c.hanzi);
  const recent = introduced.filter((x) => x.t < dayStart && x.t >= dayStart - 3 * 86400000).map((x) => x.c.hanzi);
  let targets = [...today];
  if (targets.length < 6) targets.push(...recent.slice(0, 6 - targets.length));
  if (targets.length === 0) targets = upcoming.filter((c) => Array.from(c.hanzi).length === 1).map((c) => c.hanzi);
  return [...new Set(targets)].slice(0, max);
}

export function buildDaily(corpus, knownChars, targets, day = dayKey(), size = 10, seed = '') {
  const T = new Set(targets);
  const K = new Set([...knownChars, ...targets]);
  const rand = rng(day + seed + targets.join(''));
  const cand = [];
  for (const [zh, en, src] of corpus) {
    const han = Array.from(zh).filter(isHan);
    const hits = [...new Set(han.filter((c) => T.has(c)))];
    if (!hits.length) continue;
    const unknown = [...new Set(han.filter((c) => !K.has(c)))];
    if (unknown.length > 1) continue;
    cand.push({ zh, en, src, hits, unknown, len: han.length, r: rand() });
  }
  const cover = new Map(targets.map((t) => [t, 0]));
  const chosen = [];
  const used = new Set();
  const pass = (allowUnknown, perTarget) => {
    while (chosen.length < size) {
      let best = null;
      let bestScore = -Infinity;
      for (const s of cand) {
        if (used.has(s.zh) || s.unknown.length > allowUnknown) continue;
        const gain = s.hits.filter((t) => cover.get(t) < perTarget).length;
        if (!gain) continue;
        const score = gain * 10 + (s.src === 'h' ? 3 : 0) - Math.abs(s.len - 11) * 0.3 + s.r * 2 - s.unknown.length * 6;
        if (score > bestScore) { bestScore = score; best = s; }
      }
      if (!best) break;
      chosen.push(best);
      used.add(best.zh);
      for (const t of best.hits) cover.set(t, cover.get(t) + 1);
    }
  };
  pass(0, 1); // chaque caractère au moins une fois, sans inconnu
  pass(1, 1); // caractères restants : 1 inconnu toléré
  pass(0, 2); // deuxième occurrence si de la place
  return {
    day,
    targets,
    missing: targets.filter((t) => cover.get(t) === 0),
    sentences: chosen.map(({ zh, en, src, unknown }) => ({ zh, en, src, unknown })),
    createdAt: Date.now(),
  };
}

export const dailyTextId = (day = dayKey()) => `daily-${day}`;
export { startOfDay };
