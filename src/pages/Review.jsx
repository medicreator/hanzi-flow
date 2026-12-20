import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ListChecks, Play, Volume2, X } from 'lucide-react';
import PinyinText from '../components/PinyinText.jsx';
import StudyList from '../components/StudyList.jsx';
import { Chip } from '../components/ui.jsx';
import { speak, speechAvailable } from '../lib/speech.js';
import { buildQueue, GRADE_LABELS, nextCard, previewIntervals } from '../lib/srs.js';
import { newLimitToday, useStore, useToday } from '../lib/store.jsx';

const GRADE_STYLE = {
  1: 'bg-cinnabar-600/90 hover:bg-cinnabar-500',
  2: 'bg-amber-600/80 hover:bg-amber-500',
  3: 'bg-emerald-600/80 hover:bg-emerald-500',
  4: 'bg-sky-600/80 hover:bg-sky-500',
};

export default function Review({ onClose }) {
  const { state, reviewCard, updateSettings } = useStore();
  const today = useToday();
  const s = state.settings;
  const [stage, setStage] = useState('list'); // liste d'étude d'abord, puis les cartes au « go »
  const [flipped, setFlipped] = useState(false);
  const [session, setSession] = useState({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const [tick, setTick] = useState(0);

  const plan = newLimitToday(state, today.newCards);
  const newLimitLeft = plan.left;
  const card = useMemo(() => nextCard(state.cards, { newLimitLeft }), [state.cards, newLimitLeft, tick]); // eslint-disable-line
  const queue = useMemo(() => buildQueue(state.cards, { newLimitLeft }), [state.cards, newLimitLeft, tick]); // eslint-disable-line
  const previews = useMemo(() => (card ? previewIntervals(card) : null), [card]);
  const sessionTotal = session[1] + session[2] + session[3] + session[4];

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 20000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { setFlipped(false); }, [card?.id, card?.reps]);
  useEffect(() => {
    if (flipped && s.autoplayAudio && card) speak(card.words?.[0]?.w || card.hanzi, s.speechRate);
  }, [flipped]); // eslint-disable-line

  const grade = (g) => {
    if (!card || !flipped) return;
    reviewCard(card.id, g);
    setSession((x) => ({ ...x, [g]: x[g] + 1 }));
    if (navigator.vibrate) navigator.vibrate(8);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (stage !== 'cards') return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped(true); }
      if (['1', '2', '3', '4'].includes(e.key)) grade(Number(e.key));
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const counts = { due: queue.reviewDue.length, fresh: queue.fresh.length, reprise: queue.learningDue.length + queue.ahead.length };
  const frontWord = card?.words?.find((w) => w.w !== card.hanzi);

  if (stage === 'list') {
    return (
      <div className="fixed inset-0 z-40 overflow-y-auto bg-ink-950">
        <div className="mx-auto max-w-md px-4 pt-safe pb-32 lg:max-w-5xl lg:pt-6">
          <div className="flex items-center justify-between py-2">
            <button onClick={onClose} className="rounded-full p-2 text-ink-300 hover:bg-ink-800" aria-label="Quitter"><X size={22} /></button>
            <h1 className="flex items-center gap-2 font-semibold"><ListChecks size={18} className="text-gold-400" /> Liste du jour</h1>
            <span className="w-10" />
          </div>
          <p className="mb-3 text-sm text-ink-300">
            {counts.due} révision{counts.due > 1 ? 's' : ''} due{counts.due > 1 ? 's' : ''} · {counts.fresh} nouveau{counts.fresh > 1 ? 'x' : ''}
            {plan.catchUpOn ? ' (rattrapage actif)' : ''}. Lis la liste, écris les ratés à la main, puis « Go ».
          </p>
          <StudyList cards={state.cards} logs={state.logs} newToday={queue.fresh} />
        </div>
        <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950 to-transparent pb-safe pt-6">
          <div className="mx-auto max-w-md px-4 lg:max-w-sm">
            <button onClick={() => setStage('cards')} className="btn-primary w-full py-4 text-base"><Play size={18} /> Go</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-ink-950">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pt-safe pb-safe lg:max-w-xl lg:py-6">
        <div className="flex items-center justify-between py-2">
          <button onClick={onClose} className="rounded-full p-2 text-ink-300 hover:bg-ink-800" aria-label="Quitter"><X size={22} /></button>
          <div className="flex gap-3 text-sm font-semibold tabular-nums">
            <span className="text-emerald-400" title="Révisions dues">{counts.due}</span>
            <span className="text-sky-400" title="Nouveaux">{counts.fresh}</span>
            <span className="text-cinnabar-400" title="Reprises">{counts.reprise}</span>
          </div>
          <button onClick={() => setStage('list')} className="rounded-full p-2 text-ink-300 hover:bg-ink-800" aria-label="Liste"><ListChecks size={20} /></button>
        </div>
        <div className="flex justify-center gap-2 pb-3">
          <Chip active={s.frontPinyin} onClick={() => updateSettings({ frontPinyin: !s.frontPinyin })}>Pinyin</Chip>
          <Chip active={s.frontMeaning} onClick={() => updateSettings({ frontMeaning: !s.frontMeaning })}>Traduction</Chip>
        </div>

        {!card ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center animate-rise">
            <CheckCircle2 size={64} className="text-gold-400" />
            <h2 className="mt-4 text-2xl font-bold">Séance terminée</h2>
            {sessionTotal > 0 && (
              <p className="mt-2 text-ink-300">
                <span className="text-emerald-400">{session[3] + session[4]} R</span> · <span className="text-amber-300">{session[2]} H</span> · <span className="text-cinnabar-400">{session[1]} X</span>
              </p>
            )}
            <p className="mt-1 text-sm text-ink-400">{today.reviews} réponses aujourd'hui · {today.newCards} nouveaux</p>
            {plan.success && <p className={`mt-2 text-sm ${plan.success.rate >= 0.7 ? 'text-emerald-400' : 'text-cinnabar-400'}`}>Réussite des révisions (7 j) : {Math.round(plan.success.rate * 100)} %{plan.success.rate < 0.7 ? ' : rattrapage suspendu' : ''}</p>}
            <button onClick={onClose} className="btn-primary mt-6 px-8">Retour</button>
          </div>
        ) : (
          <>
            <div className="flip relative flex-1" onClick={() => setFlipped(true)}>
              <div className={`flip-inner relative h-full min-h-[360px] ${flipped ? 'flipped' : ''}`}>
                <div className="flip-face absolute inset-0 card flex flex-col items-center justify-center p-6">
                  <CardTag card={card} />
                  <div className="font-han text-[clamp(4.5rem,26vw,8rem)] font-medium leading-none text-zinc-50">{card.hanzi}</div>
                  {frontWord && <div className="font-han mt-6 text-3xl text-ink-300">{frontWord.w}</div>}
                  <div className="mt-4 min-h-[3rem] text-center">
                    {s.frontPinyin && <PinyinText pinyin={card.pinyin} className="block text-2xl" />}
                    {s.frontMeaning && <div className="mt-1 text-lg text-ink-300">{card.meaning}</div>}
                  </div>
                  <p className="absolute bottom-4 text-xs text-ink-400">Touche pour retourner</p>
                </div>
                <div className="flip-face flip-back absolute inset-0 card flex flex-col items-center justify-center overflow-y-auto p-6">
                  <CardTag card={card} />
                  <div className="font-han text-[clamp(3.5rem,18vw,5.5rem)] font-medium leading-none">{card.hanzi}</div>
                  <PinyinText pinyin={card.pinyin} className="mt-4 block text-3xl font-medium" />
                  <div className="mt-2 text-center text-lg text-zinc-200">
                    {card.meaning || <span className="text-ink-400">(pas de traduction)</span>}
                    {card.meaningLang === 'en' && <span className="ml-1 rounded bg-ink-800 px-1 text-[10px] text-ink-400">EN</span>}
                  </div>
                  {card.words?.length > 0 && (
                    <ul className="mt-5 space-y-1.5 text-center">
                      {card.words.map((w) => (
                        <li key={w.w}>
                          <button onClick={(e) => { e.stopPropagation(); speak(w.w, s.speechRate); }} className="font-han text-2xl">{w.w}</button>
                          <PinyinText pinyin={w.p} className="ml-2 text-base" />
                        </li>
                      ))}
                    </ul>
                  )}
                  {card.comps?.length > 0 && <p className="mt-4 text-xs text-ink-400">Composants : <span className="font-han text-sm text-ink-300">{card.comps.join(' + ')}</span></p>}
                  {card.lapses > 2 && <p className="mt-3 rounded-full bg-cinnabar-500/15 px-3 py-1 text-xs text-cinnabar-400">{card.lapses} oublis : écris-le 3 × à la main</p>}
                </div>
              </div>
              {speechAvailable() && (
                <button onClick={(e) => { e.stopPropagation(); speak(flipped ? card.words?.[0]?.w || card.hanzi : card.hanzi, s.speechRate); }} className="absolute right-3 top-3 z-10 rounded-full bg-ink-800 p-3 text-gold-300 hover:bg-ink-700" aria-label="Écouter">
                  <Volume2 size={22} />
                </button>
              )}
            </div>

            <div className="pt-4">
              {flipped ? (
                <div className="grid grid-cols-4 gap-2 animate-rise">
                  {[1, 2, 3, 4].map((g) => (
                    <button key={g} onClick={() => grade(g)} className={`flex flex-col items-center rounded-2xl py-3 text-white transition active:scale-95 ${GRADE_STYLE[g]}`}>
                      <span className="text-[13px] font-semibold">{GRADE_LABELS[g]}</span>
                      <span className="text-[11px] opacity-80">{g === 1 ? 'reprise' : `${previews[g]} j`}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <button onClick={() => setFlipped(true)} className="btn-gold w-full py-4 text-base">Afficher la réponse</button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CardTag({ card }) {
  const label = card.state === 'new' ? 'Nouveau' : card.state === 'review' ? 'Révision' : 'Reprise';
  const color = card.state === 'new' ? 'text-sky-400' : card.state === 'review' ? 'text-emerald-400' : 'text-cinnabar-400';
  return (
    <div className="absolute left-4 top-4 flex gap-2 text-[11px] font-medium">
      <span className={color}>{label}</span>
      {card.rank && <span className="text-ink-400">#{card.rank}</span>}
      {card.hsk && <span className="text-ink-400">HSK {card.hsk}</span>}
    </div>
  );
}
