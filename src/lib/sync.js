// Synchronisation localStorage <-> Supabase.
// Stratégie : localStorage = source de vérité hors ligne. À la connexion : pull complet,
// fusion (dernier updatedAt gagne, dédoublonnage par caractère), puis push complet.
// Ensuite : push incrémental des éléments modifiés ("dirty"), avec debounce.
import { supabase } from './supabase.js';

const chunk = (arr, n = 500) => {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
};
const iso = (ms) => (ms ? new Date(ms).toISOString() : null);
const ms = (s) => (s ? new Date(s).getTime() : null);

// ---------- mapping local <-> lignes SQL ----------
const cardToRow = (c, user_id) => ({
  id: c.id, user_id, hanzi: c.hanzi, pinyin: c.pinyin, meaning: c.meaning, meaning_lang: c.meaningLang ?? 'fr', hsk: c.hsk ?? null,
  rank: c.rank ?? null, words: c.words ?? [], comps: c.comps ?? [],
  source: c.source ?? null, state: c.state, due: iso(c.due || 0), interval_days: c.interval, ease: c.ease,
  reps: c.reps, lapses: c.lapses, step: c.step, last_review: iso(c.lastReview), suspended: !!c.suspended,
  deleted: !!c.deleted, created_at: iso(c.createdAt), updated_at: iso(c.updatedAt),
});
const rowToCard = (r) => ({
  id: r.id, hanzi: r.hanzi, pinyin: r.pinyin ?? '', meaning: r.meaning ?? '', meaningLang: r.meaning_lang ?? 'fr', hsk: r.hsk, source: r.source,
  rank: r.rank, words: r.words ?? [], comps: r.comps ?? [],
  state: r.state, due: ms(r.due) ?? 0, interval: r.interval_days ?? 0, ease: r.ease ?? 2.5, reps: r.reps ?? 0,
  lapses: r.lapses ?? 0, step: r.step ?? 0, lastReview: ms(r.last_review), suspended: r.suspended, deleted: r.deleted,
  createdAt: ms(r.created_at), updatedAt: ms(r.updated_at),
});
const dayToRow = (day, d, user_id) => ({
  user_id, day, reviews: d.reviews || 0, new_cards: d.newCards || 0, texts_read: d.textsRead || [],
  mastered_words: d.masteredWords ?? null, mastered_chars: d.masteredChars ?? null, updated_at: new Date().toISOString(),
});
const logToRow = (l, user_id) => ({
  id: l.id, user_id, card_id: l.cardId, reviewed_at: iso(l.ts), grade: l.grade, prev_state: l.prevState, interval_days: l.interval,
});
const textToRow = (t, user_id) => ({
  id: t.id, user_id, title: t.title, subtitle: t.subtitle ?? null, level: t.level ?? null, content: t.content,
  translation: t.translation ?? null, glossary: t.glossary ?? {}, questions: t.questions ?? [], deleted: !!t.deleted,
  created_at: iso(t.createdAt), updated_at: iso(t.updatedAt),
});
const rowToText = (r) => ({
  id: r.id, title: r.title, subtitle: r.subtitle, level: r.level, content: r.content, translation: r.translation,
  glossary: r.glossary || {}, questions: r.questions || [], deleted: r.deleted, createdAt: ms(r.created_at), updatedAt: ms(r.updated_at), custom: true,
});

// ---------- pull ----------
async function selectAll(table) {
  const rows = [];
  let from = 0;
  const size = 1000;
  for (;;) {
    const { data, error } = await supabase.from(table).select('*').range(from, from + size - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < size) break;
    from += size;
  }
  return rows;
}

export async function pullRemote() {
  const [cards, days, logs, texts, reads, settings] = await Promise.all([
    selectAll('cards'), selectAll('daily_activity'), selectAll('review_logs'),
    selectAll('texts'), selectAll('text_reads'), supabase.from('user_settings').select('*').maybeSingle(),
  ]);
  if (settings.error) throw settings.error;
  return {
    cards: cards.map(rowToCard),
    days: Object.fromEntries(days.map((r) => [r.day, {
      reviews: r.reviews, newCards: r.new_cards, textsRead: r.texts_read || [],
      masteredWords: r.mastered_words ?? undefined, masteredChars: r.mastered_chars ?? undefined,
    }])),
    logs: logs.map((r) => ({ id: r.id, cardId: r.card_id, ts: ms(r.reviewed_at), grade: r.grade, prevState: r.prev_state, interval: r.interval_days })),
    customTexts: texts.map(rowToText),
    readTexts: Object.fromEntries(reads.map((r) => [r.text_id, ms(r.read_at)])),
    settings: settings.data?.settings ?? null,
    settingsUpdatedAt: ms(settings.data?.updated_at),
  };
}

// ---------- fusion (aussi utilisée pour l'import JSON) ----------
export function mergeStates(local, remote) {
  const idRemap = new Map();
  const byHanzi = new Map();
  for (const c of remote.cards || []) byHanzi.set(c.hanzi, c);
  for (const c of local.cards || []) {
    const r = byHanzi.get(c.hanzi);
    if (!r) { byHanzi.set(c.hanzi, c); continue; }
    if (r.id !== c.id) idRemap.set(c.id, r.id);
    const winner = (c.updatedAt || 0) > (r.updatedAt || 0) ? c : r;
    byHanzi.set(c.hanzi, { ...winner, id: r.id });
  }
  const cards = [...byHanzi.values()];
  const cardIds = new Set(cards.map((c) => c.id));

  const days = { ...(remote.days || {}) };
  for (const [k, d] of Object.entries(local.days || {})) {
    const r = days[k];
    days[k] = r ? {
      reviews: Math.max(r.reviews || 0, d.reviews || 0),
      newCards: Math.max(r.newCards || 0, d.newCards || 0),
      textsRead: [...new Set([...(r.textsRead || []), ...(d.textsRead || [])])],
      masteredWords: Math.max(r.masteredWords ?? 0, d.masteredWords ?? 0) || undefined,
      masteredChars: Math.max(r.masteredChars ?? 0, d.masteredChars ?? 0) || undefined,
    } : d;
  }

  const logsMap = new Map();
  for (const l of [...(remote.logs || []), ...(local.logs || [])]) {
    const cardId = idRemap.get(l.cardId) || l.cardId;
    if (cardIds.has(cardId)) logsMap.set(l.id, { ...l, cardId });
  }
  const logs = [...logsMap.values()].sort((a, b) => a.ts - b.ts).slice(-5000);

  const textsMap = new Map();
  for (const t of [...(remote.customTexts || []), ...(local.customTexts || [])]) {
    const prev = textsMap.get(t.id);
    if (!prev || (t.updatedAt || 0) > (prev.updatedAt || 0)) textsMap.set(t.id, t);
  }

  const readTexts = { ...(remote.readTexts || {}) };
  for (const [k, v] of Object.entries(local.readTexts || {})) readTexts[k] = readTexts[k] ? Math.min(readTexts[k], v) : v;

  const remoteSettingsNewer = remote.settings && (remote.settingsUpdatedAt || 0) > (local.meta?.settingsUpdatedAt || 0);
  return {
    ...local,
    cards, days, logs, readTexts,
    customTexts: [...textsMap.values()],
    settings: remoteSettingsNewer ? { ...local.settings, ...remote.settings } : local.settings,
    meta: { ...local.meta, settingsUpdatedAt: remoteSettingsNewer ? remote.settingsUpdatedAt : local.meta?.settingsUpdatedAt },
  };
}

// ---------- push ----------
async function upsert(table, rows, onConflict) {
  for (const part of chunk(rows)) {
    const { error } = await supabase.from(table).upsert(part, { onConflict });
    if (error) throw error;
  }
}

// dirty = { all?: bool, cards: Set, days: Set, logs: Set, texts: Set, reads: Set, settings: bool }
export async function pushDirty(state, dirty, userId) {
  const pick = (arr, set) => (dirty.all ? arr : arr.filter((x) => set.has(x.id)));
  const cards = pick(state.cards, dirty.cards);
  if (cards.length) await upsert('cards', cards.map((c) => cardToRow(c, userId)), 'id');

  const dayKeys = dirty.all ? Object.keys(state.days) : [...dirty.days];
  if (dayKeys.length) await upsert('daily_activity', dayKeys.filter((k) => state.days[k]).map((k) => dayToRow(k, state.days[k], userId)), 'user_id,day');

  const logs = pick(state.logs, dirty.logs);
  if (logs.length) await upsert('review_logs', logs.map((l) => logToRow(l, userId)), 'id');

  const texts = pick(state.customTexts, dirty.texts);
  if (texts.length) await upsert('texts', texts.map((t) => textToRow(t, userId)), 'id');

  const readKeys = dirty.all ? Object.keys(state.readTexts) : [...dirty.reads];
  if (readKeys.length) await upsert('text_reads', readKeys.map((k) => ({ user_id: userId, text_id: k, read_at: iso(state.readTexts[k]) })), 'user_id,text_id');

  if (dirty.all || dirty.settings) {
    await upsert('user_settings', [{ user_id: userId, settings: state.settings, updated_at: iso(state.meta?.settingsUpdatedAt || Date.now()) }], 'user_id');
  }
}
