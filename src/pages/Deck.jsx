import { useMemo, useState } from 'react';
import { Download, Layers, Plus, RotateCcw, Search, Trash2, Volume2, Wand2 } from 'lucide-react';
import PinyinText from '../components/PinyinText.jsx';
import StudyList from '../components/StudyList.jsx';
import { Chip, PageHeader, Sheet } from '../components/ui.jsx';
import { HSK_PACKS } from '../data/hsk.js';
import { formatInterval, DAY_MS } from '../lib/dates.js';
import { autoPinyin } from '../lib/pinyin.js';
import { speak } from '../lib/speech.js';
import { maturity } from '../lib/srs.js';
import { useStore } from '../lib/store.jsx';

const FILTERS = [
  { id: 'seen', label: 'Introduites' },
  { id: 'all', label: 'Toutes' },
  { id: 'new', label: 'À venir' },
  { id: 'learning', label: 'En cours' },
  { id: 'mastered', label: 'Maîtrisées' },
];
const DOT = { new: 'bg-ink-400', learning: 'bg-[#6b8afd]', mastered: 'bg-[#c4952c]' };

// Parse une liste collée : une entrée par ligne, séparateurs tab ; | ou ,
// Colonnes : caractères, pinyin (facultatif), sens (facultatif), niveau HSK (facultatif)
export function parseVocabList(text) {
  const t = text.trim();
  if (!t) return [];
  if (t.startsWith('[') || t.startsWith('{')) {
    const data = JSON.parse(t);
    const arr = Array.isArray(data) ? data : data.cards || data.words || [];
    return arr.map((w) => ({ hanzi: w.hanzi || w.simplified || w.word || '', pinyin: w.pinyin || '', meaning: w.meaning || w.translation || w.fr || '', hsk: w.hsk ? Number(w.hsk) : null }));
  }
  return t.split(/\r?\n/).map((line) => {
    const sep = line.includes('\t') ? '\t' : line.includes('|') ? '|' : line.includes(';') ? ';' : ',';
    const [hanzi = '', pinyin = '', meaning = '', hsk = ''] = line.split(sep).map((x) => x.trim().replace(/^"|"$/g, ''));
    return { hanzi, pinyin, meaning, hsk: hsk ? Number(hsk) || null : null };
  }).filter((w) => w.hanzi);
}

export default function Deck({ due, onReview }) {
  const { state, addCards, updateCard, deleteCard, resetCard } = useStore();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('seen');
  const [view, setView] = useState('list');
  const [limit, setLimit] = useState(100);
  const [sheet, setSheet] = useState(null); // 'add' | 'import' | card
  const cards = useMemo(() => state.cards.filter((c) => !c.deleted), [state.cards]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return cards
      .filter((c) => filter === 'all' || (filter === 'seen' ? c.state !== 'new' : maturity(c) === filter))
      .filter((c) => !needle || c.hanzi.includes(needle) || c.pinyin.toLowerCase().includes(needle) || c.meaning.toLowerCase().includes(needle) ||
        c.pinyin.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().includes(needle))
      .sort((a, b) => (a.rank ?? 1e6) - (b.rank ?? 1e6) || b.updatedAt - a.updatedAt);
  }, [cards, q, filter]);

  const current = sheet && typeof sheet === 'object' ? state.cards.find((c) => c.id === sheet.id) : null;

  return (
    <div>
      <PageHeader title="Cartes" subtitle={`${cards.length} cartes dans le deck`} right={
        <div className="flex gap-2">
          <button onClick={() => setSheet('import')} className="rounded-xl bg-ink-800 p-2.5 text-ink-300" aria-label="Importer"><Download size={20} /></button>
          <button onClick={() => setSheet('add')} className="rounded-xl bg-cinnabar-500 p-2.5 text-white" aria-label="Ajouter"><Plus size={20} /></button>
        </div>
      } />

      <button onClick={onReview} disabled={!due} className="btn-primary mb-4 w-full py-3.5 text-base">
        <Layers size={20} /> {due ? `Réviser ${due} carte${due > 1 ? 's' : ''}` : 'Rien à réviser pour l\'instant'}
      </button>

      <div className="mb-4 grid grid-cols-2 rounded-xl bg-ink-850 p-1 text-sm">
        {[['list', 'Liste groupée'], ['cards', 'Toutes les cartes']].map(([id, label]) => (
          <button key={id} onClick={() => setView(id)} className={`rounded-lg py-2 font-medium ${view === id ? 'bg-ink-700 text-zinc-100' : 'text-ink-400'}`}>{label}</button>
        ))}
      </div>

      {view === 'list' ? <StudyList cards={state.cards} logs={state.logs} /> : <>
      <div className="relative mb-3">
        <Search size={16} className="absolute left-3 top-3 text-ink-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Caractère, pinyin (sans tons ok) ou sens" className="input pl-9" />
      </div>
      <div className="mb-3 flex gap-2 overflow-x-auto scroll-hide">
        {FILTERS.map((f) => <Chip key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</Chip>)}
      </div>

      <ul className="divide-y divide-ink-800 card">
        {list.slice(0, limit).map((c) => {
          const m = maturity(c);
          return (
            <li key={c.id}>
              <button onClick={() => setSheet(c)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left">
                <span className={`h-2 w-2 shrink-0 rounded-full ${DOT[m]}`} />
                <span className="w-9 shrink-0 text-right text-[10px] text-ink-400">{c.rank ? `#${c.rank}` : ''}</span>
                <span className="font-han w-16 shrink-0 truncate text-xl">{c.hanzi}</span>
                <span className="min-w-0 flex-1">
                  <PinyinText pinyin={c.pinyin} className="block truncate text-sm" />
                  <span className="block truncate text-xs text-ink-400">{c.meaning}{c.words?.[0] ? ` · ${c.words[0].w}` : ''}</span>
                </span>
                {c.state !== 'new' && <span className="text-[11px] text-ink-400">{c.due < Date.now() ? 'dû' : formatInterval((c.due - Date.now()) / DAY_MS)}</span>}
              </button>
            </li>
          );
        })}
        {list.length === 0 && <li className="p-6 text-center text-sm text-ink-400">Aucune carte.</li>}
      </ul>
      {list.length > limit && <button onClick={() => setLimit((l) => l + 200)} className="btn-ghost mt-3 w-full">Afficher plus ({list.length - limit})</button>}
      </>}

      <Sheet open={sheet === 'add'} onClose={() => setSheet(null)} title="Ajouter une carte">
        <AddForm onAdd={(w) => { const r = addCards([w]); return r; }} />
      </Sheet>
      <Sheet open={sheet === 'import'} onClose={() => setSheet(null)} title="Importer du vocabulaire">
        <ImportPanel cards={cards} addCards={addCards} />
      </Sheet>
      <Sheet open={!!current} onClose={() => setSheet(null)} title="Carte">
        {current && <CardDetail card={current} onSave={(p) => updateCard(current.id, p)} onReset={() => resetCard(current.id)} onDelete={() => { deleteCard(current.id); setSheet(null); }} />}
      </Sheet>
    </div>
  );
}

function AddForm({ onAdd, initial = {} }) {
  const [w, setW] = useState({ hanzi: '', pinyin: '', meaning: '', hsk: '', ...initial });
  const [msg, setMsg] = useState('');
  const fill = async () => {
    const p = await autoPinyin(w.hanzi.trim());
    setW((x) => ({ ...x, pinyin: p }));
  };
  const submit = (e) => {
    e.preventDefault();
    const r = onAdd({ ...w, hsk: w.hsk ? Number(w.hsk) : null });
    setMsg(r.added ? `« ${w.hanzi} » ajouté.` : `« ${w.hanzi} » est déjà dans le deck.`);
    if (r.added) setW({ hanzi: '', pinyin: '', meaning: '', hsk: '' });
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <input className="input font-han text-2xl" placeholder="汉字" value={w.hanzi} onChange={(e) => setW({ ...w, hanzi: e.target.value })} required />
      <div className="flex gap-2">
        <input className="input" placeholder="pinyin (nǐ hǎo)" value={w.pinyin} onChange={(e) => setW({ ...w, pinyin: e.target.value })} />
        <button type="button" onClick={fill} disabled={!w.hanzi} className="btn-ghost shrink-0" title="Pinyin automatique"><Wand2 size={16} /></button>
      </div>
      <input className="input" placeholder="Sens en français" value={w.meaning} onChange={(e) => setW({ ...w, meaning: e.target.value })} />
      <input className="input" placeholder="Niveau HSK (facultatif)" inputMode="numeric" value={w.hsk ?? ''} onChange={(e) => setW({ ...w, hsk: e.target.value })} />
      <button className="btn-primary w-full">Ajouter</button>
      {msg && <p className="text-center text-sm text-ink-300">{msg}</p>}
    </form>
  );
}

function ImportPanel({ cards, addCards }) {
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');
  const have = new Set(cards.map((c) => c.hanzi));

  const importList = async (list, source) => {
    const needPinyin = list.filter((w) => !w.pinyin);
    if (needPinyin.length) for (const w of needPinyin) w.pinyin = await autoPinyin(w.hanzi);
    const r = addCards(list, source);
    setMsg(`${r.added} ajoutée(s), ${r.skipped} déjà présente(s).`);
  };

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (f) setText(await f.text());
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="label mb-2">Packs intégrés</div>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(HSK_PACKS).map(([lvl, p]) => {
            const n = p.words.filter((w) => have.has(w.hanzi)).length;
            return (
              <button key={lvl} onClick={() => importList(p.words.map((w) => ({ ...w })), `hsk${lvl}`)} disabled={n === p.words.length} className="card p-3 text-left disabled:opacity-50">
                <div className="font-semibold">{p.label}</div>
                <div className="text-xs text-ink-400">{n}/{p.words.length} dans le deck</div>
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <div className="label mb-2">Liste personnalisée</div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} className="input font-han" placeholder={'一行一个词，例如：\n医生|yī shēng|médecin|1\n骨科;gǔ kē;orthopédie\n手术'} />
        <p className="mt-1 text-xs text-ink-400">Séparateurs : tab, | , ; ou virgule. Pinyin facultatif (rempli automatiquement). JSON accepté.</p>
        <div className="mt-2 flex gap-2">
          <label className="btn-ghost flex-1 cursor-pointer">Fichier .txt/.csv/.json<input type="file" accept=".txt,.csv,.tsv,.json" className="hidden" onChange={onFile} /></label>
          <button onClick={() => { try { importList(parseVocabList(text), 'import'); } catch (err) { setMsg(`Erreur : ${err.message}`); } }} disabled={!text.trim()} className="btn-primary flex-1">Importer</button>
        </div>
      </div>
      {msg && <p className="text-center text-sm text-gold-300">{msg}</p>}
    </div>
  );
}

function CardDetail({ card, onSave, onReset, onDelete }) {
  const [w, setW] = useState({ pinyin: card.pinyin, meaning: card.meaning });
  const m = maturity(card);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="font-han text-6xl">{card.hanzi}</div>
        <button onClick={() => speak(card.hanzi)} className="rounded-full bg-ink-800 p-3 text-gold-300"><Volume2 size={20} /></button>
      </div>
      <PinyinText pinyin={card.pinyin} className="block text-xl" />
      {card.words?.length > 0 && <div className="font-han text-base text-ink-300">{card.words.map((w) => `${w.w} ${w.p.replace(/ /g, '')}`).join(' · ')}</div>}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="card p-2"><div className="text-ink-400">Statut</div><div className="font-semibold">{{ new: 'Nouvelle', learning: 'En cours', mastered: 'Maîtrisée' }[m]}</div></div>
        <div className="card p-2"><div className="text-ink-400">Intervalle</div><div className="font-semibold">{card.state === 'new' ? '—' : `${card.interval} j`}</div></div>
        <div className="card p-2"><div className="text-ink-400">Oublis</div><div className="font-semibold">{card.lapses}</div></div>
      </div>
      <input className="input" value={w.pinyin} onChange={(e) => setW({ ...w, pinyin: e.target.value })} placeholder="pinyin" />
      <input className="input" value={w.meaning} onChange={(e) => setW({ ...w, meaning: e.target.value })} placeholder="sens" />
      <button onClick={() => onSave(w)} className="btn-primary w-full">Enregistrer</button>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={onReset} className="btn-ghost"><RotateCcw size={16} /> Réinitialiser</button>
        <button onClick={onDelete} className="btn-ghost text-cinnabar-400"><Trash2 size={16} /> Supprimer</button>
      </div>
    </div>
  );
}
