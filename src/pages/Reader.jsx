import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, ChevronDown, Eye, Plus, Trash2, Volume2 } from 'lucide-react';
import PinyinText from '../components/PinyinText.jsx';
import { Chip, PageHeader, Sheet } from '../components/ui.jsx';
import { HSK_PACKS } from '../data/hsk.js';
import { SEED_TEXTS } from '../data/texts.js';
import { autoPinyinSync, isHan, loadPinyinLib } from '../lib/pinyin.js';
import { buildDictionary, segment, uniqueHan } from '../lib/segment.js';
import { speak } from '../lib/speech.js';
import { maturity } from '../lib/srs.js';
import { useStore, useToday } from '../lib/store.jsx';

export default function Reader() {
  const { state, saveCustomText, deleteCustomText } = useStore();
  const [openId, setOpenId] = useState(null);
  const [adding, setAdding] = useState(false);
  const texts = useMemo(() => [...SEED_TEXTS, ...state.customTexts.filter((t) => !t.deleted)], [state.customTexts]);

  // caractères "connus" = présents dans une carte déjà étudiée (pas nouvelle)
  const knownChars = useMemo(() => {
    const s = new Set();
    for (const c of state.cards) if (!c.deleted && maturity(c) !== 'new') for (const ch of c.hanzi) if (isHan(ch)) s.add(ch);
    return s;
  }, [state.cards]);

  const open = texts.find((t) => t.id === openId);
  if (open) return <ReadingView text={open} onBack={() => setOpenId(null)} knownChars={knownChars} />;

  return (
    <div>
      <PageHeader title="Lecture" subtitle="Textes gradués" right={
        <button onClick={() => setAdding(true)} className="rounded-xl bg-cinnabar-500 p-2.5 text-white" aria-label="Nouveau texte"><Plus size={20} /></button>
      } />
      <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
        {texts.map((t) => {
          const chars = uniqueHan(t.content);
          const known = [...chars].filter((c) => knownChars.has(c)).length;
          const pct = chars.size ? Math.round((known / chars.size) * 100) : 0;
          const read = !!state.readTexts[t.id];
          return (
            <li key={t.id} className="card flex items-center gap-3 p-4">
              <button onClick={() => setOpenId(t.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <div className="font-han flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cinnabar-500/15 text-xl text-cinnabar-400">{Array.from(t.title)[0]}</div>
                <div className="min-w-0 flex-1">
                  <div className="font-han truncate text-lg font-medium">{t.title}</div>
                  <div className="truncate text-xs text-ink-400">{t.subtitle || ''} · {t.level || 'perso'} · {chars.size} caractères · {pct} % connus</div>
                </div>
              </button>
              {read ? <CheckCircle2 size={20} className="shrink-0 text-gold-400" /> : null}
              {t.custom && <button onClick={() => deleteCustomText(t.id)} className="p-1 text-ink-400" aria-label="Supprimer"><Trash2 size={16} /></button>}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-ink-400">« % connus » = caractères du texte présents dans des cartes déjà étudiées.</p>

      <Sheet open={adding} onClose={() => setAdding(false)} title="Ajouter un texte">
        <NewTextForm onSave={(t) => { saveCustomText(t); setAdding(false); }} />
      </Sheet>
    </div>
  );
}

function NewTextForm({ onSave }) {
  const [t, setT] = useState({ title: '', subtitle: '', level: '', content: '', translation: '' });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(t); }} className="space-y-3">
      <input className="input font-han" placeholder="标题 (titre)" value={t.title} onChange={(e) => setT({ ...t, title: e.target.value })} required />
      <input className="input" placeholder="Sous-titre / sens du titre" value={t.subtitle} onChange={(e) => setT({ ...t, subtitle: e.target.value })} />
      <input className="input" placeholder="Niveau (ex. HSK 3)" value={t.level} onChange={(e) => setT({ ...t, level: e.target.value })} />
      <textarea className="input font-han text-lg" rows={6} placeholder="Colle le texte chinois ici" value={t.content} onChange={(e) => setT({ ...t, content: e.target.value })} required />
      <textarea className="input" rows={3} placeholder="Traduction (facultatif)" value={t.translation} onChange={(e) => setT({ ...t, translation: e.target.value })} />
      <button className="btn-primary w-full">Enregistrer</button>
    </form>
  );
}

function ReadingView({ text, onBack, knownChars }) {
  const { state, addCards, markTextRead, updateSettings } = useStore();
  const today = useToday();
  const s = state.settings;
  const [libReady, setLibReady] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showTr, setShowTr] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => { loadPinyinLib().then(() => setLibReady(true)); }, []);

  const deckSet = useMemo(() => new Set(state.cards.filter((c) => !c.deleted).map((c) => c.hanzi)), [state.cards]);
  const tokens = useMemo(() => {
    const dict = buildDictionary({ glossary: text.glossary, cards: state.cards, packs: Object.values(HSK_PACKS).map((p) => p.words) });
    return segment(text.content, dict).map((tk) => (tk.han && !tk.pinyin && libReady ? { ...tk, pinyin: autoPinyinSync(tk.t) } : tk));
  }, [text, state.cards, libReady]);

  const readToday = today.textsRead.includes(text.id);
  const everRead = !!state.readTexts[text.id];

  return (
    <div className="pb-40 lg:mx-auto lg:max-w-3xl">
      <header className="pt-safe mb-4 flex items-center gap-2">
        <button onClick={onBack} className="rounded-full p-2 text-ink-300 hover:bg-ink-800" aria-label="Retour"><ArrowLeft size={22} /></button>
        <div className="min-w-0 flex-1">
          <h1 className="font-han truncate text-2xl font-bold">{text.title}</h1>
          <p className="text-xs text-ink-400">{text.subtitle} {text.level && `· ${text.level}`}</p>
        </div>
        <button onClick={() => speak(text.content, s.speechRate)} className="rounded-full bg-ink-800 p-2.5 text-gold-300" aria-label="Écouter le texte"><Volume2 size={20} /></button>
      </header>

      <div className="mb-3 flex gap-2">
        <Chip active={s.readerPinyin} onClick={() => updateSettings({ readerPinyin: !s.readerPinyin })}>Pinyin au-dessus</Chip>
        <Chip active={showTr} onClick={() => setShowTr(!showTr)}>Traduction</Chip>
      </div>

      <article className="card font-han p-5 text-[1.55rem] leading-[2.6rem] tracking-wide">
        {groupTokens(tokens).map((g, i) => {
          const tk = g.word;
          if (!tk) return <span key={i} className="text-ink-300">{g.trail}</span>;
          const inDeck = deckSet.has(tk.t);
          const allKnown = Array.from(tk.t).every((c) => knownChars.has(c));
          const cls = allKnown ? '' : inDeck ? 'decoration-sky-400/60' : 'decoration-gold-400/70';
          return (
            <span key={i} className="whitespace-nowrap">
              <button onClick={() => setSelected(tk)} className={`rounded px-[1px] transition hover:bg-ink-800 active:bg-cinnabar-500/20 ${allKnown ? '' : `underline decoration-dotted underline-offset-[6px] ${cls}`}`}>
                {s.readerPinyin ? <ruby>{tk.t}<rt className="font-sans text-ink-400">{tk.pinyin}</rt></ruby> : tk.t}
              </button>
              {g.trail && <span className="text-ink-300">{g.trail}</span>}
            </span>
          );
        })}
      </article>
      <p className="mt-2 text-xs text-ink-400">Pointillé or : pas dans ton deck · bleu : dans le deck, pas encore étudié. Touche un mot pour le détail.</p>

      {showTr && text.translation && <div className="card mt-3 p-4 text-sm leading-relaxed text-ink-300 animate-rise">{text.translation}</div>}

      {text.questions?.length > 0 && (
        <section className="mt-5">
          <h2 className="mb-2 font-semibold">Compréhension</h2>
          <ol className="space-y-2">
            {text.questions.map((qa, i) => (
              <li key={i} className="card p-3">
                <button onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))} className="flex w-full items-start justify-between gap-2 text-left">
                  <span className="font-han text-lg">{i + 1}. {qa.q}</span>
                  {revealed[i] ? <ChevronDown size={18} className="mt-1 rotate-180 text-ink-400" /> : <Eye size={18} className="mt-1 text-ink-400" />}
                </button>
                {revealed[i] && <p className="font-han mt-2 border-t border-ink-800 pt-2 text-base text-gold-300">{qa.a}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-[76px] z-20 mx-auto max-w-md px-4 lg:bottom-6 lg:left-60 lg:max-w-3xl">
        <button onClick={() => markTextRead(text.id)} disabled={readToday} className={`w-full py-3.5 text-base shadow-xl ${readToday ? 'btn-ghost' : 'btn-gold'}`}>
          <Check size={20} /> {readToday ? 'Lu aujourd\'hui' : everRead ? 'Relu : marquer comme lu' : 'Marquer comme lu'}
        </button>
      </div>

      <Sheet open={!!selected} onClose={() => setSelected(null)} title="Mot">
        {selected && <WordSheet token={selected} inDeck={deckSet.has(selected.t)} onAdd={(w) => addCards([w], `text:${text.id}`)} />}
      </Sheet>
    </div>
  );
}

// Colle la ponctuation au mot précédent : jamais de 「，」 en début de ligne.
function groupTokens(tokens) {
  const out = [];
  for (const tk of tokens) {
    if (!tk.han && out.length && out[out.length - 1].word && /^[\s，。、；：！？”’）》…,.;:!?)\]]/.test(tk.t)) out[out.length - 1].trail += tk.t;
    else if (!tk.han) out.push({ word: null, trail: tk.t });
    else out.push({ word: tk, trail: '' });
  }
  return out;
}

function WordSheet({ token, inDeck, onAdd }) {
  const [meaning, setMeaning] = useState(token.meaning || '');
  const [added, setAdded] = useState(false);
  const chars = Array.from(token.t);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="font-han text-6xl">{token.t}</div>
        <button onClick={() => speak(token.t)} className="rounded-full bg-ink-800 p-3 text-gold-300" aria-label="Écouter"><Volume2 size={20} /></button>
      </div>
      <PinyinText pinyin={token.pinyin} className="block text-2xl" />
      {token.meaning ? <p className="text-lg text-zinc-200">{token.meaning}</p> : (
        <input className="input" placeholder="Sens (absent du dictionnaire local, à compléter)" value={meaning} onChange={(e) => setMeaning(e.target.value)} />
      )}
      {chars.length > 1 && (
        <div className="flex gap-2">
          {chars.map((c, i) => <button key={i} onClick={() => speak(c)} className="font-han card px-3 py-1 text-2xl">{c}</button>)}
        </div>
      )}
      {inDeck || added ? (
        <div className="btn-ghost w-full"><Check size={18} /> Dans ton deck</div>
      ) : (
        <button onClick={() => { onAdd({ hanzi: token.t, pinyin: token.pinyin, meaning: token.meaning || meaning }); setAdded(true); }} className="btn-primary w-full py-3">
          <Plus size={18} /> Ajouter au deck
        </button>
      )}
    </div>
  );
}
