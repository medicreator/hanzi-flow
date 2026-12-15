import { splitSyllables, toneOf, TONE_CLASS } from '../lib/pinyin.js';

// Pinyin coloré par ton : 1 rouge, 2 or, 3 vert, 4 bleu, neutre gris.
export default function PinyinText({ pinyin, className = '', colored = true }) {
  const syl = splitSyllables(pinyin);
  return (
    <span className={className}>
      {syl.map((s, i) => (
        <span key={i} className={colored ? TONE_CLASS[toneOf(s)] : ''}>
          {s}
          {i < syl.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
