// Dates locales au format YYYY-MM-DD (pas d'UTC : la journée suit le fuseau du téléphone).
export const DAY_MS = 86400000;

export function dayKey(d = new Date()) {
  const x = new Date(d);
  const y = x.getFullYear();
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseDay(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, n) {
  const x = new Date(date);
  x.setDate(x.getDate() + n);
  return x;
}

// Streak : jours consécutifs actifs jusqu'à aujourd'hui (ou hier si rien encore aujourd'hui).
export function computeStreak(days, isActive) {
  let cursor = new Date();
  if (!isActive(days[dayKey(cursor)])) cursor = addDays(cursor, -1);
  let streak = 0;
  while (isActive(days[dayKey(cursor)])) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function bestStreak(days, isActive) {
  const keys = Object.keys(days).filter((k) => isActive(days[k])).sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) {
    const d = parseDay(k);
    run = prev && Math.round((d - prev) / DAY_MS) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function formatInterval(days) {
  if (days < 1 / 24) return `${Math.max(1, Math.round(days * 1440))} min`;
  if (days < 1) return `${Math.round(days * 24)} h`;
  if (days < 30) return `${Math.round(days)} j`;
  if (days < 365) return `${(days / 30).toFixed(1).replace('.0', '')} mois`;
  return `${(days / 365).toFixed(1).replace('.0', '')} an`;
}
