import { X } from 'lucide-react';

export function ProgressBar({ value, max, color = 'bg-cinnabar-500' }) {
  const pct = Math.min(100, max ? (value / max) * 100 : 0);
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-800">
      <div className={`h-full rounded-full ${pct >= 100 ? 'bg-gold-400' : color} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Toggle({ checked, onChange, label, small }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-2" role="switch" aria-checked={checked}>
      <span className={`relative inline-block rounded-full transition ${small ? 'h-5 w-9' : 'h-6 w-11'} ${checked ? 'bg-cinnabar-500' : 'bg-ink-700'}`}>
        <span className={`absolute top-0.5 left-0.5 rounded-full bg-white transition ${small ? 'h-4 w-4' : 'h-5 w-5'} ${checked ? (small ? 'translate-x-4' : 'translate-x-5') : ''}`} />
      </span>
      {label && <span className="text-sm text-zinc-200">{label}</span>}
    </button>
  );
}

export function Chip({ active, onClick, children }) {
  return (
    <button onClick={onClick} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${active ? 'border-gold-400 bg-gold-400/15 text-gold-300' : 'border-ink-700 text-ink-300'}`}>
      {children}
    </button>
  );
}

export function Sheet({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-6">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-md max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-ink-700 bg-ink-900 p-5 pb-safe animate-rise lg:max-w-lg lg:rounded-3xl lg:border lg:p-6">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-ink-600" />
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 text-ink-400 hover:bg-ink-800" aria-label="Fermer"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, right }) {
  return (
    <header className="pt-safe mb-4 flex items-end justify-between lg:mb-6 lg:pt-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-ink-400">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}

export function Stat({ label, value, sub, accent = 'text-zinc-100' }) {
  return (
    <div className="card p-3">
      <div className="label">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${accent}`}>{value}</div>
      {sub && <div className="text-xs text-ink-400">{sub}</div>}
    </div>
  );
}
