// Regroupe les caractères par composant commun (consigne du 02.12) :
// pour chaque caractère, on choisit le composant partagé le plus spécifique
// (le moins de membres, au moins 2) ; un caractère qui est lui-même composant
// d'autres caractères devient la tête de son groupe (ex. 也 → 他 地 她).
// Traits isolés trop génériques pour former un groupe
const TRIVIAL = new Set(['一', '丨', '丿', '丶', '乀', '乙', '乚', '亅', '𠃌', '⺀', '丷']);

export function groupByComponent(cards) {
  const set = new Map(cards.map((c) => [c.hanzi, c]));
  const keysOf = (c) => [c.hanzi, ...(c.comps || []).filter((k) => !TRIVIAL.has(k))];
  const members = new Map();
  for (const c of cards) for (const k of keysOf(c)) {
    if (!members.has(k)) members.set(k, new Set());
    members.get(k).add(c.hanzi);
  }
  const assign = new Map();
  for (const c of cards) {
    const opts = keysOf(c)
      .map((k) => ({ k, n: members.get(k).size }))
      .filter((o) => o.n >= 2)
      .sort((a, b) => a.n - b.n || (set.has(b.k) ? 1 : 0) - (set.has(a.k) ? 1 : 0));
    assign.set(c.hanzi, opts[0]?.k ?? c.hanzi);
  }
  const groups = new Map();
  for (const c of cards) {
    const k = assign.get(c.hanzi);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(c);
  }
  const rank = (c) => c.rank ?? 1e6;
  const out = [...groups.entries()].map(([key, list]) => {
    list.sort((a, b) => (a.hanzi === key ? -1 : b.hanzi === key ? 1 : rank(a) - rank(b)));
    return { key, items: list, minRank: Math.min(...list.map(rank)) };
  });
  // groupes multiples d'abord (ordre de fréquence), puis les isolés
  out.sort((a, b) => (b.items.length > 1) - (a.items.length > 1) || a.minRank - b.minRank);
  return out;
}

// Dernier résultat de séance (1er passage du dernier jour travaillé) : R / H / X
export function lastResults(logs) {
  const byCard = new Map();
  for (const l of logs) {
    const day = new Date(l.ts).toDateString();
    const prev = byCard.get(l.cardId);
    if (!prev || prev.day !== day) byCard.set(l.cardId, { day, grade: l.grade, ts: l.ts });
  }
  return byCard;
}
