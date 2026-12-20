import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Chip, PageHeader, Stat } from '../components/ui.jsx';
import { addDays, dayKey, DAY_MS, parseDay } from '../lib/dates.js';
import { masteryCounts, useStore } from '../lib/store.jsx';

// Palette validée (validate_palette.js, mode sombre, surface #12121a)
const C = { gold: '#c4952c', blue: '#6b8afd', red: '#f05a4f', neutral: '#52526a', grid: '#2a2a3b', axis: '#8b8ba3' };
const axisProps = { stroke: C.axis, fontSize: 11, tickLine: false, axisLine: false };

function TipBox({ active, payload, label, fmt = (v) => v }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-ink-700 bg-ink-850 px-3 py-2 text-xs shadow-xl">
      <div className="mb-1 text-ink-400">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-zinc-100">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.payload.fill }} />
          {p.name} : <span className="font-semibold tabular-nums">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function Stats() {
  const { state } = useStore();
  const [range, setRange] = useState(60);
  const mc = masteryCounts(state.cards);

  // Courbe cumulée : instantanés quotidiens, report du dernier connu les jours sans activité
  const growth = useMemo(() => {
    const keys = Object.keys(state.days).sort();
    const first = keys.length ? parseDay(keys[0]) : new Date();
    const start = new Date(Math.max(first.getTime(), addDays(new Date(), -range + 1).getTime()));
    let lastC = 0;
    for (const k of keys) if (parseDay(k) < start && state.days[k].masteredChars != null) lastC = state.days[k].masteredChars;
    const intro = state.cards.filter((c) => !c.deleted && c.state !== 'new').map((c) => c.createdAt).sort((a, b) => a - b);
    const out = [];
    let j = 0;
    for (let d = new Date(start); d <= new Date(); d = addDays(d, 1)) {
      const day = state.days[dayKey(d)];
      if (day?.masteredChars != null) lastC = day.masteredChars;
      const end = addDays(d, 1).setHours(0, 0, 0, 0);
      while (j < intro.length && intro[j] < end) j += 1;
      out.push({ label: d.toLocaleDateString('fr-CH', { day: 'numeric', month: 'short' }), intro: j, chars: lastC });
    }
    return out;
  }, [state.days, state.cards, range]);

  const dist = [
    { name: 'En cours', value: mc.learning, fill: C.blue },
    { name: 'Maîtrisés', value: mc.mastered, fill: C.gold },
  ];

  // Régularité : 8 dernières semaines (lundi → dimanche)
  const weekly = useMemo(() => {
    const today = new Date();
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    return Array.from({ length: 8 }, (_, i) => {
      const start = addDays(monday, -(7 - i) * 7);
      let reviews = 0, active = 0;
      for (let d = 0; d < 7; d++) {
        const day = state.days[dayKey(addDays(start, d))];
        if (day && (day.reviews || day.textsRead?.length)) active += 1;
        reviews += day?.reviews || 0;
      }
      return { label: start.toLocaleDateString('fr-CH', { day: 'numeric', month: 'numeric' }), reviews, active };
    });
  }, [state.days]);

  // Prévision : révisions dues sur 7 jours
  const forecast = useMemo(() => {
    const end0 = new Date(); end0.setHours(23, 59, 59, 999);
    return Array.from({ length: 7 }, (_, i) => {
      const lo = i === 0 ? -Infinity : end0.getTime() + (i - 1) * DAY_MS;
      const hi = end0.getTime() + i * DAY_MS;
      const n = state.cards.filter((c) => !c.deleted && c.state !== 'new' && c.due > lo && c.due <= hi).length;
      return { label: i === 0 ? 'Auj.' : addDays(new Date(), i).toLocaleDateString('fr-CH', { weekday: 'short' }).replace('.', ''), due: n };
    });
  }, [state.cards]);

  // Rétention 30 j : réponses ≠ « À revoir » sur les cartes en révision
  const retention = useMemo(() => {
    const since = Date.now() - 30 * DAY_MS;
    const logs = state.logs.filter((l) => l.ts >= since && l.prevState === 'review');
    if (!logs.length) return null;
    return Math.round((logs.filter((l) => l.grade >= 3).length / logs.length) * 100);
  }, [state.logs]);

  const total30 = useMemo(() => {
    let n = 0;
    for (let i = 0; i < 30; i++) n += state.days[dayKey(addDays(new Date(), -i))]?.reviews || 0;
    return n;
  }, [state.days]);

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0">
      <div className="lg:col-span-2"><PageHeader title="Statistiques" subtitle="Ta progression" /></div>

      <div className="grid grid-cols-2 gap-3 lg:col-span-2 lg:grid-cols-4">
        <Stat label="Caractères maîtrisés" value={mc.masteredChars} sub={`${mc.seenChars} vus`} accent="text-gold-300" />
        <Stat label="Cartes en cours" value={mc.learning} sub={`${mc.mastered} maîtrisées · ${mc.new} à venir`} />
        <Stat label="Rétention 30 j" value={retention == null ? '—' : `${retention} %`} sub="Réussi + Facile, 1er passage · seuil 70 %" accent={retention != null && retention < 70 ? 'text-cinnabar-400' : 'text-emerald-400'} />
        <Stat label="Révisions 30 j" value={total30} sub={`${(total30 / 30).toFixed(1)} / jour`} />
      </div>

      <section className="card p-4">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="font-semibold">Caractères dans le temps</h2>
          <div className="flex shrink-0 gap-1 whitespace-nowrap">{[30, 60, 180].map((r) => <Chip key={r} active={range === r} onClick={() => setRange(r)}>{r} j</Chip>)}</div>
        </div>
        <div className="mb-2 flex gap-4 text-xs text-ink-300">
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded" style={{ background: C.blue }} />Introduits</span>
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded" style={{ background: C.gold }} />Maîtrisés (≥ 21 j)</span>
        </div>
        <div className="h-52">
          <ResponsiveContainer>
            <LineChart data={growth} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="label" {...axisProps} interval="preserveStartEnd" minTickGap={28} />
              <YAxis {...axisProps} allowDecimals={false} />
              <Tooltip content={<TipBox />} cursor={{ stroke: C.axis, strokeDasharray: '3 3' }} />
              <Line type="stepAfter" dataKey="intro" name="Introduits" stroke={C.blue} strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: '#12121a' }} />
              <Line type="stepAfter" dataKey="chars" name="Maîtrisés" stroke={C.gold} strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: '#12121a' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-1 text-xs text-ink-400">Maîtrisé = intervalle de révision ≥ 21 jours.</p>
      </section>

      <section className="card p-4">
        <h2 className="mb-2 font-semibold">Caractères introduits</h2>
        <div className="flex items-center gap-4">
          <div className="h-36 w-36 shrink-0">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={dist} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={2} stroke="#12121a" strokeWidth={2} startAngle={90} endAngle={-270}>
                  {dist.map((d) => <Cell key={d.name} fill={d.fill} />)}
                </Pie>
                <Tooltip content={<TipBox />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="flex-1 space-y-2 text-sm">
            {dist.map((d) => (
              <li key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.fill }} />{d.name}</span>
                <span className="font-semibold tabular-nums">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card p-4">
        <h2 className="mb-2 font-semibold">Régularité hebdomadaire</h2>
        <div className="h-44">
          <ResponsiveContainer>
            <BarChart data={weekly} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="label" {...axisProps} />
              <YAxis {...axisProps} allowDecimals={false} />
              <Tooltip content={<TipBox />} cursor={{ fill: '#ffffff08' }} />
              <Bar dataKey="reviews" name="Révisions" fill={C.red} radius={[4, 4, 0, 0]} maxBarSize={26} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-1 grid grid-cols-8 gap-1 text-center text-[10px] text-ink-400" style={{ paddingLeft: 42, paddingRight: 4 }}>
          {weekly.map((w) => <div key={w.label}><span className="font-semibold text-zinc-200">{w.active}</span>/7</div>)}
        </div>
        <p className="mt-1 text-xs text-ink-400">En dessous : jours actifs par semaine.</p>
      </section>

      <section className="card p-4">
        <h2 className="mb-2 font-semibold">Révisions à venir (7 j)</h2>
        <div className="h-36">
          <ResponsiveContainer>
            <BarChart data={forecast} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid stroke={C.grid} vertical={false} />
              <XAxis dataKey="label" {...axisProps} />
              <YAxis {...axisProps} allowDecimals={false} />
              <Tooltip content={<TipBox />} cursor={{ fill: '#ffffff08' }} />
              <Bar dataKey="due" name="Cartes dues" fill={C.blue} radius={[4, 4, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
