// Génère src/data/chars.js : 2000 caractères dans l'ordre de fréquence Jun Da.
// Usage : npm i -D hanzi && node scripts/build-chars.cjs  (le fichier généré est versionné)
const fs = require('fs');
const path = require('path');
const hanzi = require('hanzi');
hanzi.start();

const N = 2000;
const FR = Object.fromEntries(
  fs.readFileSync(path.join(__dirname, 'fr-glosses.txt'), 'utf8').trim().split('\n').map((l) => {
    const i = l.indexOf('=');
    return [l.slice(0, i), l.slice(i + 1).trim()];
  })
);

const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
function mark(syl) {
  const m = syl.match(/^([a-zü:]+?)([1-5])?$/i);
  if (!m) return syl;
  let [, s, t] = m;
  s = s.replace(/u:|v/g, 'ü');
  t = Number(t || 5);
  if (t === 5) return s;
  const lower = s.toLowerCase();
  let idx = lower.search(/[ae]/);
  if (idx < 0) idx = lower.indexOf('ou');
  if (idx < 0) {
    const vs = [...lower].map((c, i) => ('aeiouü'.includes(c) ? i : -1)).filter((i) => i >= 0);
    idx = vs[vs.length - 1];
  }
  if (idx == null || idx < 0) return s;
  const ch = lower[idx];
  return s.slice(0, idx) + MARKS[ch][t - 1] + s.slice(idx + 1);
}
const toMarks = (p) => p.trim().split(/\s+/).map(mark).join(' ');
const HAN = /\p{Script=Han}/u;
const BLOCK = new Set(['他妈的', '妈的']); // mots grossiers exclus

const rows = [];
for (let r = 1; r <= N; r++) {
  const c = hanzi.getCharacterInFrequencyListByPosition(r);
  const ch = c.character;
  const readings = [...new Set(c.pinyin.split('/').map((x) => toMarks(x)))];
  const en = c.meaning.split('/').slice(0, 3).join(' ; ');
  const ex = hanzi.getExamples(ch) || [];
  const words = [];
  const seen = new Set();
  for (const tier of ex) {
    for (const w of tier || []) {
      const s = w.simplified;
      if (!s || s.length < 2 || s.length > 4 || !s.includes(ch) || seen.has(s) || BLOCK.has(s)) continue;
      seen.add(s);
      words.push(`${s} ${toMarks(w.pinyin)}`);
      if (words.length >= 3) break;
    }
    if (words.length >= 3) break;
  }
  // lecture principale = celle qui apparaît le plus dans les mots fréquents
  const all = words.join(' ');
  readings.sort((a, b) => all.split(b).length - all.split(a).length);
  const d = hanzi.decompose(ch);
  const comps = [...new Set((d.components1 || []).filter((x) => HAN.test(x) && x !== ch && x !== 'No glyph available'))].join('');
  rows.push([r, ch, readings.join(' / '), FR[ch] || '', FR[ch] ? '' : en, comps, words.join(';')].map(String).map((x) => x.replace(/\|/g, '/')).join('|'));
}

const out = `// Généré par scripts/build-chars.cjs — ne pas éditer à la main.
// Rang | caractère | pinyin | sens FR | sens EN (si pas de FR) | composants | mots fréquents (mot pinyin;…)
// Sources : fréquence Jun Da (Modern Chinese Character Frequency List), mots et définitions CC-CEDICT, décomposition cjk-decomp — via le paquet npm « hanzi ».
const RAW = \`
${rows.join('\n')}
\`;

export const CHARS = RAW.trim().split('\\n').map((l) => {
  const [rank, hanzi, pinyin, fr, en, comps, words] = l.split('|');
  return {
    rank: Number(rank), hanzi, pinyin, meaning: fr || en, meaningLang: fr ? 'fr' : 'en', comps: Array.from(comps),
    words: words ? words.split(';').map((w) => { const i = w.indexOf(' '); return { w: w.slice(0, i), p: w.slice(i + 1) }; }) : [],
  };
});
`;
fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'chars.js'), out);
console.log('OK', rows.length, 'caractères ;', rows.filter((r) => r.split('|')[3]).length, 'sens FR');
