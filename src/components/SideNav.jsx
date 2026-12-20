import { BarChart3, BookOpen, Home, Layers, Settings } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'deck', label: 'Cartes', icon: Layers },
  { id: 'read', label: 'Lecture', icon: BookOpen },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'settings', label: 'Réglages', icon: Settings },
];

// Navigation latérale, écrans ≥ 1024 px (la barre du bas est masquée)
export default function SideNav({ tab, onChange, badge, onReview }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-ink-800 bg-ink-950 px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="font-han flex h-10 w-10 items-center justify-center rounded-xl bg-cinnabar-500 text-xl font-bold text-gold-300">汉</div>
        <span className="text-lg font-bold">汉字 Flow</span>
      </div>
      <nav className="space-y-1">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button key={id} onClick={() => onChange(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-cinnabar-500/15 text-cinnabar-400' : 'text-ink-300 hover:bg-ink-850 hover:text-zinc-100'}`}>
              <Icon size={19} />
              <span className="flex-1 text-left">{label}</span>
              {id === 'deck' && badge > 0 && <span className="rounded-full bg-gold-400 px-1.5 text-[11px] font-bold text-ink-950">{badge}</span>}
            </button>
          );
        })}
      </nav>
      <button onClick={onReview} disabled={!badge} className="btn-primary mt-6 w-full py-3"><Layers size={18} /> Réviser</button>
      <div className="mt-auto px-2 text-xs leading-relaxed text-ink-400">
        Clavier en révision : <kbd className="rounded bg-ink-800 px-1">Espace</kbd> retourner · <kbd className="rounded bg-ink-800 px-1">1</kbd>–<kbd className="rounded bg-ink-800 px-1">4</kbd> noter · <kbd className="rounded bg-ink-800 px-1">Échap</kbd> quitter
      </div>
    </aside>
  );
}
