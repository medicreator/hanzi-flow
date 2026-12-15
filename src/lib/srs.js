// Répétition espacée — règles de Thibault (suivi du Projet, en place depuis le 23.11.2026),
// avec un 4e bouton « Facile ». Granularité : le jour (une carte due l'est dès minuit).
//
// Nouvelle carte : Raté → reprise en fin de séance puis 1 j · Hésité → 1 j · Réussi → 3 j · Facile → 5 j
// Révision       : Raté → reprise en fin de séance puis 1 j · Hésité → ×1,2 (min 1 j)
//                  Réussi → ×2,5 (min 3 j) · Facile → ×3,5 (min 4 j)
// Reprise (même séance) : Raté → encore en fin de séance · sinon → 1 j
// « Maîtrisée » = intervalle ≥ 21 jours.

import { DAY_MS } from './dates.js';

export const GRADES = { AGAIN: 1, HARD: 2, GOOD: 3, EASY: 4 };
export const GRADE_LABELS = { 1: 'Raté', 2: 'Hésité', 3: 'Réussi', 4: 'Facile' };
export const GRADE_LETTER = { 1: 'X', 2: 'H', 3: 'R', 4: 'R' };

export const SRS_CONFIG = {
  repriseDelayMin: 3, // la carte ratée revient en fin de séance
  newIntervals: { 2: 1, 3: 3, 4: 5 },
  factors: { 2: 1.2, 3: 2.5, 4: 3.5 },
  minIntervals: { 2: 1, 3: 3, 4: 4 },
  maxInterval: 3650,
  matureThreshold: 21,
};

export function startOfDay(ts = Date.now()) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
const dueIn = (now, days) => {
  const d = new Date(startOfDay(now));
  d.setDate(d.getDate() + days);
  return d.getTime();
};

export function newCardFields() {
  return { state: 'new', due: 0, interval: 0, ease: 2.5, reps: 0, lapses: 0, step: 0, lastReview: null };
}

export function schedule(card, grade, now = Date.now()) {
  const c = SRS_CONFIG;
  const next = { ...card, reps: card.reps + 1, lastReview: now };

  if (grade === GRADES.AGAIN) {
    if (card.state === 'review') next.lapses = card.lapses + 1;
    next.state = 'relearning';
    next.interval = 1;
    next.due = now + c.repriseDelayMin * 60000;
    return next;
  }
  next.state = 'review';
  let days;
  if (card.state === 'new') days = c.newIntervals[grade];
  else if (card.state === 'relearning' || card.state === 'learning') days = 1;
  else days = Math.max(c.minIntervals[grade], Math.round(Math.max(1, card.interval) * c.factors[grade]));
  days = Math.min(c.maxInterval, days);
  next.interval = days;
  next.due = dueIn(now, days);
  return next;
}

export function previewIntervals(card, now = Date.now()) {
  const out = {};
  for (const g of [1, 2, 3, 4]) {
    const n = schedule(card, g, now);
    out[g] = g === 1 ? null : n.interval;
  }
  return out;
}

export function maturity(card) {
  if (card.state === 'new') return 'new';
  if (card.state === 'review' && card.interval >= SRS_CONFIG.matureThreshold) return 'mastered';
  return 'learning';
}

const byRank = (a, b) => (a.rank ?? 1e6) - (b.rank ?? 1e6) || (a.hsk ?? 9) - (b.hsk ?? 9) || a.createdAt - b.createdAt;

// File : révisions dues (les plus en retard d'abord) → nouvelles (ordre de fréquence) → reprises.
export function buildQueue(cards, { newLimitLeft, now = Date.now(), learnAheadMin = 30 }) {
  const active = cards.filter((c) => !c.deleted && !c.suspended);
  const reviewDue = active.filter((c) => c.state === 'review' && c.due <= now).sort((a, b) => a.due - b.due || byRank(a, b));
  const learningDue = active.filter((c) => c.state !== 'review' && c.state !== 'new' && c.due <= now).sort((a, b) => a.due - b.due);
  const fresh = active.filter((c) => c.state === 'new').sort(byRank).slice(0, Math.max(0, newLimitLeft));
  const ahead = active
    .filter((c) => c.state !== 'review' && c.state !== 'new' && c.due > now && c.due <= now + learnAheadMin * 60000)
    .sort((a, b) => a.due - b.due);
  return { reviewDue, fresh, learningDue, ahead };
}

// Les reprises passent en fin de séance : d'abord toutes les dues et nouvelles.
export function nextCard(cards, opts) {
  const q = buildQueue(cards, opts);
  return q.reviewDue[0] || q.fresh[0] || q.learningDue[0] || q.ahead[0] || null;
}

// Taux de réussite des révisions (1er passage de la journée, cartes déjà vues), sur N jours.
export function successRate(logs, days = 7, now = Date.now()) {
  const since = startOfDay(now) - (days - 1) * DAY_MS;
  const seen = new Set();
  let ok = 0, total = 0;
  for (const l of logs) {
    if (l.ts < since || l.prevState !== 'review') continue;
    const k = `${l.cardId}:${startOfDay(l.ts)}`;
    if (seen.has(k)) continue;
    seen.add(k);
    total += 1;
    if (l.grade >= 3) ok += 1;
  }
  return total ? { rate: ok / total, ok, total } : null;
}
