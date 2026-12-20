import { useMemo, useState } from 'react';
import { Chip } from './ui.jsx';
import { groupByComponent, lastResults } from '../lib/groups.js';
import { speak } from '../lib/speech.js';

const STATE_STYLE = {
  R: 'text-emerald-400', H: 'text-amber-300', X: 'text-cinnabar-400', due: 'text-sky-400', NEW: 'text-gold-300',
};
const LETTER = { 1: 'X', 2: 'H', 3: 'R', 4: 'R' };

// Liste d'étude : tous les caractères introduits + les nouveaux du jour, groupés par composant,
// puis la liste des hésités / ratés (dernier résultat H ou X).
export default function StudyList({ cards, logs, newToday = [], now = Date.now() }) {
  const [view, setView] = useState('all');
  const last = useMemo(() => lastResults(logs), [logs]);
  const newIds = new Set(newToday.map((c) => c.id));

  const rows = useMemo(() => {
    const introduced = cards.filter((c) => !c.deleted && c.rank && c.state !== 'new');
    return [...introduced, ...newToday];
  }, [cards, newToday]);

  const stateOf = (c) => {
    if (newIds.has(c.id)) return 'NEW';
    const lr = last.get(c.id);
    const letter = lr ? LETTER[lr.grade] : null;
    if (c.due <= now) return letter && letter !== 'R' ? letter : 'due';
    return letter || 'R';
  };

  const weak = rows.filter((c) => !newIds.has(c.id) && ['H', 'X'].includes(LETTER[last.get(c.id)?.grade]));
  const groups = useMemo(() => groupByComponent(view === 'weak' ? weak : rows), [rows, weak.length, view]); // eslint-disable-line

  return (
    <div>
      <div className="mb-3 flex gap-2">
        <Chip active={view === 'all'} onClick={() => setView('all')}>Liste complète ({rows.length})</Chip>
        <Chip active={view === 'weak'} onClick={() => setView('weak')}>Hésités / ratés ({weak.length})</Chip>
      </div>
      <div className="space-y-2 lg:columns-2 lg:gap-3 lg:space-y-0">
        {groups.map((g) => (
          <div key={g.key} className="card mb-2 overflow-hidden lg:mb-3 lg:break-inside-avoid">
            {g.items.length > 1 && <div className="font-han border-b border-ink-800 bg-ink-850 px-3 py-1 text-xs text-ink-400">{g.key}</div>}
            <ul className="divide-y divide-ink-800">
              {g.items.map((c) => {
                const st = stateOf(c);
                return (
                  <li key={c.id} className="flex items-start gap-3 px-3 py-2">
                    <button onClick={() => speak(c.hanzi)} className="font-han w-10 shrink-0 text-3xl leading-tight">{c.hanzi}</button>
                    <div className="min-w-0 flex-1 text-sm">
                      <div className="flex items-baseline gap-2">
                        <span className="shrink-0 whitespace-nowrap font-medium text-zinc-100">{c.pinyin}</span>
                        <span className="truncate text-ink-300">{c.meaning}</span>
                      </div>
                      <div className="font-han text-[13px] text-ink-300">
                        {c.words?.map((w) => `${w.w} ${w.p.replace(/ /g, '')}`).join(' · ')}
                      </div>
                      {view === 'weak' && c.comps?.length > 0 && <div className="text-xs text-ink-400">Repère : <span className="font-han">{c.comps.join(' + ')}</span></div>}
                    </div>
                    <span className={`shrink-0 text-xs font-bold ${STATE_STYLE[st]}`}>{st}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {groups.length === 0 && <p className="card p-6 text-center text-sm text-ink-400">Rien ici.</p>}
      </div>
      <p className="mt-3 text-xs text-ink-400">Groupes calculés automatiquement par composant partagé. État : R réussi · H hésité · X raté · due · NEW. Touche un caractère pour l'entendre.</p>
    </div>
  );
}
