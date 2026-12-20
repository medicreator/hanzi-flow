import { BookOpen, Flame, Layers, Target, Trophy } from 'lucide-react';
import Heatmap from '../components/Heatmap.jsx';
import { ProgressBar } from '../components/ui.jsx';
import { bestStreak, computeStreak, DAY_MS, parseDay } from '../lib/dates.js';
import { masteryCounts, newLimitToday, useStore, useToday } from '../lib/store.jsx';

const isActive = (d) => d && ((d.reviews || 0) > 0 || (d.textsRead?.length || 0) > 0);

export default function Dashboard({ due, onReview, onRead }) {
  const { state } = useStore();
  const today = useToday();
  const s = state.settings;
  const streak = computeStreak(state.days, isActive);
  const best = bestStreak(state.days, isActive);
  const mc = masteryCounts(state.cards);
  const reviewsDone = today.reviews >= s.dailyReviews;
  const textsDone = today.textsRead.length >= s.dailyTexts;
  const goalDone = reviewsDone && textsDone;

  // Trajectoire vers l'objectif de caractères
  const plan = newLimitToday(state, today.newCards);
  const daysLeft = Math.max(1, Math.ceil((parseDay(s.goalDate) - Date.now()) / DAY_MS));
  const remaining = Math.max(0, s.goalChars - plan.introduced);
  const perDay = remaining / daysLeft;
  const onTrack = perDay <= s.newPerDay;
  const rate = plan.success ? Math.round(plan.success.rate * 100) : null;

  const hello = new Date().toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0">
      <header className="pt-safe lg:col-span-2 lg:pt-8">
        <p className="text-sm capitalize text-ink-400">{hello}</p>
        <h1 className="font-han text-3xl font-bold">你好！<span className="font-sans text-xl font-semibold text-ink-300"> On s'y met ?</span></h1>
      </header>

      {/* Streak */}
      <section className="card overflow-hidden p-4 lg:col-span-2 lg:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${isActive(state.days[today.key]) ? 'bg-gradient-to-br from-gold-400 to-cinnabar-500' : 'bg-ink-800'}`}>
              <Flame size={30} className={isActive(state.days[today.key]) ? 'text-white' : 'text-ink-400'} />
            </div>
            <div>
              <div className="text-4xl font-extrabold leading-none">{streak}</div>
              <div className="text-sm text-ink-400">{streak > 1 ? 'jours de suite' : 'jour de suite'}</div>
            </div>
          </div>
          <div className="text-right text-xs text-ink-400">
            <Trophy size={14} className="ml-auto mb-1 text-gold-400" />
            Record : <span className="font-semibold text-zinc-200">{best} j</span>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto scroll-hide"><Heatmap days={state.days} goal={s.dailyReviews} weeks={typeof window !== "undefined" && window.innerWidth >= 1024 ? 52 : 18} /></div>
      </section>

      {/* Objectif du jour */}
      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-semibold"><Target size={18} className="text-cinnabar-400" /> Objectif du jour</h2>
          {goalDone && <span className="rounded-full bg-gold-400/15 px-2 py-0.5 text-xs font-semibold text-gold-300">完成 ✓</span>}
        </div>
        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-sm"><span>Cartes révisées</span><span className="tabular-nums text-ink-300">{today.reviews} / {s.dailyReviews}</span></div>
            <ProgressBar value={today.reviews} max={s.dailyReviews} />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-sm"><span>Textes lus</span><span className="tabular-nums text-ink-300">{today.textsRead.length} / {s.dailyTexts}</span></div>
            <ProgressBar value={today.textsRead.length} max={s.dailyTexts} />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={onReview} className="btn-primary py-3"><Layers size={18} /> Réviser {due > 0 && <span className="rounded-full bg-white/20 px-1.5 text-xs">{due}</span>}</button>
          <button onClick={onRead} className="btn-ghost py-3"><BookOpen size={18} /> Lire</button>
        </div>
      </section>

      {/* Trajectoire */}
      <section className="card p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-semibold">Cap sur {s.goalChars} caractères</h2>
          <span className="text-xs text-ink-400">{daysLeft} j restants</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-han text-3xl font-bold text-gold-300">{plan.introduced}</span>
          <span className="text-sm text-ink-400">introduits · {mc.masteredChars} maîtrisés (≥ 21 j)</span>
        </div>
        <div className="mt-2"><ProgressBar value={plan.introduced} max={s.goalChars} color="bg-gold-500" /></div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-ink-850 p-2"><div className="text-ink-400">Plan ({s.newPerDay}/j)</div><div className="text-base font-semibold">{plan.target}</div></div>
          <div className="rounded-xl bg-ink-850 p-2"><div className="text-ink-400">Retard</div><div className={`text-base font-semibold ${plan.behind > 48 ? 'text-cinnabar-400' : ''}`}>{plan.behind}</div></div>
          <div className="rounded-xl bg-ink-850 p-2"><div className="text-ink-400">Réussite 7 j</div><div className={`text-base font-semibold ${rate == null ? '' : rate >= 70 ? 'text-emerald-400' : 'text-cinnabar-400'}`}>{rate == null ? '—' : `${rate} %`}</div></div>
        </div>
        <p className={`mt-3 text-sm ${onTrack ? 'text-emerald-400' : 'text-cinnabar-400'}`}>
          {remaining === 0
            ? 'Objectif atteint.'
            : onTrack
              ? `Il faut ${perDay.toFixed(1)} nouveaux/jour d'ici le ${parseDay(s.goalDate).toLocaleDateString('fr-CH')} : ton rythme de ${s.newPerDay}/jour suffit, à condition de le tenir tous les jours.`
              : `Il faut ${perDay.toFixed(1)} nouveaux/jour, ton réglage est à ${s.newPerDay}/jour : objectif hors d'atteinte à ce rythme.`}
        </p>
        <p className="mt-1 text-xs text-ink-400">
          Aujourd'hui : {plan.limit} nouveaux max {plan.catchUpOn ? '(rattrapage actif, plafond 2 × Q)' : rate != null && rate < 70 ? '(rattrapage suspendu : réussite < 70 %)' : ''}.
        </p>
      </section>
    </div>
  );
}
