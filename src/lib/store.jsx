import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CHARS } from '../data/chars.js';
import { PLAN, PROGRESS } from '../data/progress.js';
import { addDays, DAY_MS, dayKey, parseDay } from './dates.js';
import { maturity, newCardFields, schedule, startOfDay, successRate } from './srs.js';
import { isHan } from './pinyin.js';
import { supabase } from './supabase.js';
import { mergeStates, pullRemote, pushDirty } from './sync.js';

const STORAGE_KEY = 'hanzi-flow:v2';

export const DEFAULT_SETTINGS = {
  dailyReviews: 20,
  dailyTexts: 1,
  newPerDay: 12, // Q : nouveaux caractères / jour (plan depuis le 23.11)
  catchUp: true, // rattrapage jusqu'à 2 × Q si réussite des révisions ≥ 70 % et retard sur le plan
  planStart: PLAN.start,
  frontPinyin: false, // pinyin visible avant de retourner la carte
  frontMeaning: false, // traduction visible avant de retourner la carte
  autoplayAudio: false,
  speechRate: 0.85,
  readerPinyin: false, // pinyin au-dessus des caractères en lecture
  goalChars: 1500,
  goalDate: '2027-04-30',
};

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

export function makeCard({ hanzi, pinyin = '', meaning = '', hsk = null, source = 'manual', rank = null, words = [], comps = [], meaningLang = 'fr' }, now = Date.now()) {
  return { id: uid(), hanzi: hanzi.trim(), pinyin: pinyin.trim(), meaning: meaning.trim(), meaningLang, hsk, rank, words, comps, source, createdAt: now, updatedAt: now, deleted: false, suspended: false, ...newCardFields() };
}

// Deck initial : 2000 caractères Jun Da.
// mode 'suivi' : les 120 caractères déjà introduits par Thibault reprennent l'état et l'historique du suivi.
// mode 'fresh' : tout est neuf, le plan démarre aujourd'hui.
export function initialState(mode = 'fresh') {
  const now = Date.now();
  const prog = new Map(mode === 'suivi' ? PROGRESS.map((p) => [p.hanzi, p]) : []);
  const logs = [];
  const days = {};
  const cards = CHARS.map((c, i) => {
    const card = makeCard({ ...c, source: 'junda' }, now + i);
    const p = prog.get(c.hanzi);
    if (!p) return card;
    card.pinyin = p.pinyin;
    const evTs = (e) => parseDay(e.day).getTime() + 19 * 3600000 + e.pass * 300000;
    let state = 'new';
    for (const e of p.events) {
      const key = e.day;
      const d = (days[key] ||= { reviews: 0, newCards: 0, textsRead: [] });
      d.reviews += 1;
      if (state === 'new') d.newCards += 1;
      logs.push({ id: uid(), cardId: card.id, ts: evTs(e), grade: e.grade, prevState: e.pass > 0 ? 'relearning' : state, interval: null });
      state = 'review';
    }
    const first = p.events[0];
    const last = p.events[p.events.length - 1];
    Object.assign(card, {
      state: 'review',
      interval: p.interval,
      due: parseDay(p.next).getTime(),
      reps: p.events.length,
      lapses: p.events.filter((e, k) => e.grade === 1 && k > 0 && e.pass === 0).length,
      lastReview: evTs(last),
      createdAt: evTs(first),
      updatedAt: now,
      source: 'suivi-chat',
    });
    return card;
  });
  logs.sort((a, b) => a.ts - b.ts);
  return {
    version: 2,
    cards,
    logs,
    days,
    customTexts: [],
    readTexts: {},
    settings: { ...DEFAULT_SETTINGS, planStart: mode === 'suivi' ? PLAN.start : dayKey(addDays(new Date(), -1)) },
    meta: { createdAt: now, settingsUpdatedAt: 0, lastSyncAt: null, mode },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...initialState('fresh'), meta: { createdAt: Date.now(), settingsUpdatedAt: 0, lastSyncAt: null, mode: 'fresh', needsOnboarding: true } };
    const s = JSON.parse(raw);
    return { ...initialState(), ...s, settings: { ...DEFAULT_SETTINGS, ...s.settings } };
  } catch {
    return initialState();
  }
}

// Nouvelles autorisées aujourd'hui : Q, + rattrapage (plafond 2 × Q) si réussite ≥ 70 % et retard sur le plan.
export function newLimitToday(state, todayNew = 0) {
  const s = state.settings;
  const introduced = state.cards.filter((c) => !c.deleted && c.rank && c.state !== 'new').length;
  const target = Math.max(0, Math.floor((startOfDay() - parseDay(s.planStart).getTime()) / DAY_MS)) * s.newPerDay;
  const behind = Math.max(0, target - introduced);
  const sr = successRate(state.logs, 7);
  const catchUpOn = s.catchUp && sr && sr.rate >= 0.7 && behind > 0;
  const limit = catchUpOn ? Math.min(2 * s.newPerDay, s.newPerDay + behind) : s.newPerDay;
  return { limit, left: Math.max(0, limit - todayNew), introduced, target, behind, success: sr, catchUpOn };
}

export function masteryCounts(cards) {
  const counts = { new: 0, learning: 0, mastered: 0 };
  const chars = new Set();
  const seenChars = new Set();
  for (const c of cards) {
    if (c.deleted) continue;
    const m = maturity(c);
    counts[m] += 1;
    for (const ch of c.hanzi) {
      if (!isHan(ch)) continue;
      if (m === 'mastered') chars.add(ch);
      if (m !== 'new') seenChars.add(ch);
    }
  }
  return { ...counts, masteredChars: chars.size, seenChars: seenChars.size };
}

const emptyDirty = () => ({ all: false, cards: new Set(), days: new Set(), logs: new Set(), texts: new Set(), reads: new Set(), settings: false });

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [session, setSession] = useState(null);
  const [syncStatus, setSyncStatus] = useState(supabase ? 'signed-out' : 'local');
  const [syncError, setSyncError] = useState(null);
  const dirty = useRef(emptyDirty());
  const stateRef = useRef(state);
  stateRef.current = state;

  // Persistance locale (debounce léger)
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { console.warn('localStorage plein ?', e); }
    }, 250);
    return () => clearTimeout(t);
  }, [state]);

  const mark = useCallback((kind, ids) => {
    const d = dirty.current;
    if (kind === 'settings') d.settings = true;
    else for (const id of [].concat(ids)) d[kind].add(id);
  }, []);

  // ---------- Supabase : auth + sync ----------
  const runFullSync = useCallback(async (userId) => {
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const remote = await pullRemote();
      const merged = mergeStates(stateRef.current, remote);
      merged.meta = { ...merged.meta, lastSyncAt: Date.now() };
      setState(merged);
      stateRef.current = merged;
      await pushDirty(merged, { ...emptyDirty(), all: true }, userId);
      dirty.current = emptyDirty();
      setSyncStatus('idle');
    } catch (e) {
      console.error(e);
      setSyncError(e.message || String(e));
      setSyncStatus('error');
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  const userId = session?.user?.id;
  useEffect(() => {
    if (userId) runFullSync(userId);
    else if (supabase) setSyncStatus('signed-out');
  }, [userId, runFullSync]);

  // Push incrémental, 2 s après la dernière modification
  useEffect(() => {
    if (!userId) return;
    const d = dirty.current;
    const has = d.settings || d.cards.size || d.days.size || d.logs.size || d.texts.size || d.reads.size;
    if (!has) return;
    const t = setTimeout(async () => {
      const batch = dirty.current;
      dirty.current = emptyDirty();
      setSyncStatus('syncing');
      try {
        await pushDirty(stateRef.current, batch, userId);
        setState((s) => ({ ...s, meta: { ...s.meta, lastSyncAt: Date.now() } }));
        setSyncStatus('idle');
      } catch (e) {
        // on remet les éléments en file pour le prochain essai
        for (const k of ['cards', 'days', 'logs', 'texts', 'reads']) for (const id of batch[k]) dirty.current[k].add(id);
        dirty.current.settings ||= batch.settings;
        setSyncError(e.message || String(e));
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
      }
    }, 2000);
    return () => clearTimeout(t);
  }, [state, userId]);

  // ---------- actions ----------
  const snapshotDay = (s, key) => {
    const mc = masteryCounts(s.cards);
    const d = s.days[key] || { reviews: 0, newCards: 0, textsRead: [] };
    return { ...s, days: { ...s.days, [key]: { ...d, masteredWords: mc.mastered, masteredChars: mc.masteredChars } } };
  };

  const reviewCard = useCallback((cardId, grade) => {
    const now = Date.now();
    const key = dayKey();
    const logId = uid();
    setState((s) => {
      const card = s.cards.find((c) => c.id === cardId);
      if (!card) return s;
      const updated = { ...schedule(card, grade, now), updatedAt: now };
      const d = s.days[key] || { reviews: 0, newCards: 0, textsRead: [] };
      const next = {
        ...s,
        cards: s.cards.map((c) => (c.id === cardId ? updated : c)),
        logs: [...s.logs, { id: logId, cardId, ts: now, grade, prevState: card.state, interval: updated.interval }].slice(-5000),
        days: { ...s.days, [key]: { ...d, reviews: d.reviews + 1, newCards: d.newCards + (card.state === 'new' ? 1 : 0) } },
      };
      return snapshotDay(next, key);
    });
    mark('cards', cardId);
    mark('logs', logId);
    mark('days', key);
  }, [mark]);

  const addCards = useCallback((list, source = 'manual') => {
    const s = stateRef.current;
    const existing = new Map(s.cards.map((c) => [c.hanzi, c]));
    const now = Date.now();
    const toAdd = [];
    const revived = [];
    let skipped = 0;
    for (const w of list) {
      const h = (w.hanzi || '').trim();
      if (!h) continue;
      const ex = existing.get(h);
      if (ex && !ex.deleted) { skipped += 1; continue; }
      if (ex && ex.deleted) { revived.push({ ...ex, ...w, hanzi: h, deleted: false, updatedAt: now }); existing.set(h, { deleted: false }); continue; }
      const card = makeCard({ ...w, source }, now + toAdd.length);
      toAdd.push(card);
      existing.set(h, card);
    }
    const revivedIds = new Map(revived.map((c) => [c.id, c]));
    setState((st) => ({ ...st, cards: [...st.cards.map((c) => revivedIds.get(c.id) || c), ...toAdd] }));
    mark('cards', [...toAdd.map((c) => c.id), ...revived.map((c) => c.id)]);
    return { added: toAdd.length + revived.length, skipped };
  }, [mark]);

  const updateCard = useCallback((id, patch) => {
    setState((s) => ({ ...s, cards: s.cards.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: Date.now() } : c)) }));
    mark('cards', id);
  }, [mark]);

  const deleteCard = useCallback((id) => updateCard(id, { deleted: true }), [updateCard]);

  const resetCard = useCallback((id) => updateCard(id, { ...newCardFields() }), [updateCard]);

  const markTextRead = useCallback((textId) => {
    const key = dayKey();
    const now = Date.now();
    setState((s) => {
      const d = s.days[key] || { reviews: 0, newCards: 0, textsRead: [] };
      if (d.textsRead.includes(textId)) return s;
      return {
        ...s,
        readTexts: { ...s.readTexts, [textId]: s.readTexts[textId] || now },
        days: { ...s.days, [key]: { ...d, textsRead: [...d.textsRead, textId] } },
      };
    });
    mark('days', key);
    mark('reads', textId);
  }, [mark]);

  const saveCustomText = useCallback((text) => {
    const now = Date.now();
    const t = { glossary: {}, questions: [], ...text, id: text.id || uid(), custom: true, createdAt: text.createdAt || now, updatedAt: now };
    setState((s) => ({ ...s, customTexts: [...s.customTexts.filter((x) => x.id !== t.id), t] }));
    mark('texts', t.id);
    return t.id;
  }, [mark]);

  const deleteCustomText = useCallback((id) => {
    setState((s) => ({ ...s, customTexts: s.customTexts.map((t) => (t.id === id ? { ...t, deleted: true, updatedAt: Date.now() } : t)) }));
    mark('texts', id);
  }, [mark]);

  // Lecture du jour : conservée localement (régénérable)
  const saveDaily = useCallback((daily) => {
    setState((s) => {
      const keep = Object.fromEntries(Object.entries(s.daily || {}).sort().slice(-13));
      return { ...s, daily: { ...keep, [daily.day]: daily } };
    });
  }, []);

  const updateSettings = useCallback((patch) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch }, meta: { ...s.meta, settingsUpdatedAt: Date.now() } }));
    mark('settings');
  }, [mark]);

  const exportState = useCallback(() => JSON.stringify({ app: 'hanzi-flow', exportedAt: new Date().toISOString(), ...stateRef.current }, null, 2), []);

  const importState = useCallback((json, mode = 'merge') => {
    const incoming = typeof json === 'string' ? JSON.parse(json) : json;
    if (!Array.isArray(incoming.cards)) throw new Error('Fichier invalide : champ "cards" manquant.');
    const next = mode === 'replace'
      ? { ...initialState('fresh'), ...incoming, settings: { ...DEFAULT_SETTINGS, ...incoming.settings } }
      : mergeStates(stateRef.current, { ...incoming, settingsUpdatedAt: incoming.meta?.settingsUpdatedAt });
    setState(next);
    dirty.current.all = true;
    mark('settings');
    return next.cards.filter((c) => !c.deleted).length;
  }, [mark]);

  // Nouveau départ (mode 'fresh') ou reprise du suivi de Thibault (mode 'suivi')
  const resetAll = useCallback((mode = 'fresh') => {
    dirty.current = emptyDirty();
    setState(initialState(mode));
  }, []);

  // Connexion e-mail + mot de passe : fonctionne dans l'app installée sur iPhone
  // (un lien magique s'ouvrirait dans Safari, dont le stockage est séparé de l'app).
  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase non configuré');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signUp = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase non configuré');
    const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + window.location.pathname } });
    if (error) throw error;
    return { needsConfirmation: !data.session };
  }, []);

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut();
    setSession(null);
  }, []);

  const value = useMemo(() => ({
    state, session, syncStatus, syncError,
    reviewCard, addCards, updateCard, deleteCard, resetCard, markTextRead, saveCustomText, deleteCustomText, saveDaily,
    updateSettings, exportState, importState, resetAll, signIn, signUp, signOut,
    syncNow: () => userId && runFullSync(userId),
  }), [state, session, syncStatus, syncError, reviewCard, addCards, updateCard, deleteCard, resetCard, markTextRead, saveCustomText, deleteCustomText, saveDaily, updateSettings, exportState, importState, resetAll, signIn, signUp, signOut, userId, runFullSync]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore hors StoreProvider');
  return ctx;
}

// Statistiques du jour, partagées par plusieurs écrans
export function useToday() {
  const { state } = useStore();
  const key = dayKey();
  const d = state.days[key] || { reviews: 0, newCards: 0, textsRead: [] };
  return { key, ...d, textsRead: d.textsRead || [] };
}
