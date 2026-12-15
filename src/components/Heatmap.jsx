import { addDays, dayKey } from '../lib/dates.js';

// Heatmap type GitHub : colonnes = semaines (lundi en haut), intensité = activité du jour.
export default function Heatmap({ days, weeks = 18, goal = 20 }) {
  const today = new Date();
  const dow = (today.getDay() + 6) % 7; // 0 = lundi
  const start = addDays(today, -(weeks - 1) * 7 - dow);
  const cols = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(start, w * 7 + d);
      const key = dayKey(date);
      const a = days[key];
      const score = a ? (a.reviews || 0) + (a.textsRead?.length || 0) * 10 : 0;
      const future = date > today;
      col.push({ key, score, future, date });
    }
    cols.push(col);
  }
  const level = (s) => (s === 0 ? 0 : s < goal * 0.5 ? 1 : s < goal ? 2 : s < goal * 2 ? 3 : 4);
  const COLORS = ['bg-ink-800', 'bg-cinnabar-600/40', 'bg-cinnabar-500/70', 'bg-cinnabar-400', 'bg-gold-400'];
  const months = cols.map((col, i) => {
    const first = col[0].date;
    const prev = i > 0 ? cols[i - 1][0].date : null;
    return !prev || prev.getMonth() !== first.getMonth() ? first.toLocaleDateString('fr-CH', { month: 'short' }).replace('.', '') : '';
  });

  return (
    <div>
      <div className="flex gap-[3px] pl-5 text-[9px] text-ink-400 mb-1">
        {months.map((m, i) => <div key={i} className="w-[13px] shrink-0 overflow-visible whitespace-nowrap">{m}</div>)}
      </div>
      <div className="flex gap-[3px]">
        <div className="flex flex-col gap-[3px] pr-1 text-[9px] text-ink-400 w-4">
          {['L', '', 'M', '', 'V', '', 'D'].map((l, i) => <div key={i} className="h-[13px] leading-[13px]">{l}</div>)}
        </div>
        {cols.map((col, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {col.map((c) => (
              <div key={c.key} title={`${c.key} : ${c.score}`} className={`h-[13px] w-[13px] rounded-[3px] ${c.future ? 'bg-transparent' : COLORS[level(c.score)]} ${c.key === dayKey(today) ? 'ring-1 ring-gold-300' : ''}`} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-ink-400">
        Moins {COLORS.map((c) => <span key={c} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />)} Plus
      </div>
    </div>
  );
}
