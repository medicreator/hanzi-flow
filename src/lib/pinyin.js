// Couleurs de tons (convention Pleco/Dummitt) et pinyin automatique.
const TONE_MARKS = {
  1: 'āēīōūǖĀĒĪŌŪǕ',
  2: 'áéíóúǘÁÉÍÓÚǗ',
  3: 'ǎěǐǒǔǚǍĚǏǑǓǙ',
  4: 'àèìòùǜÀÈÌÒÙǛ',
};

export const TONE_CLASS = {
  1: 'text-rose-400',
  2: 'text-amber-300',
  3: 'text-emerald-400',
  4: 'text-sky-400',
  5: 'text-ink-400',
};

export function toneOf(syllable) {
  const num = syllable.match(/([1-5])$/);
  if (num) return Number(num[1]);
  for (const t of [1, 2, 3, 4]) {
    for (const ch of syllable) if (TONE_MARKS[t].includes(ch)) return t;
  }
  return 5;
}

export function splitSyllables(pinyin = '') {
  return pinyin.trim().split(/\s+/).filter(Boolean);
}

export const HAN_RE = /\p{Script=Han}/u;
export const isHan = (s) => HAN_RE.test(s);

// pinyin-pro est chargé à la demande (≈ 300 ko) pour garder le premier rendu léger.
let lib = null;
export async function loadPinyinLib() {
  if (!lib) lib = await import('pinyin-pro');
  return lib;
}

export async function autoPinyin(hanzi) {
  const { pinyin } = await loadPinyinLib();
  return pinyin(hanzi, { toneType: 'symbol', type: 'string' });
}

export function autoPinyinSync(hanzi) {
  if (!lib) return '';
  return lib.pinyin(hanzi, { toneType: 'symbol', type: 'string' });
}
