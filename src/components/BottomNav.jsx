import { BarChart3, BookOpen, Home, Layers, Settings } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'deck', label: 'Cartes', icon: Layers },
  { id: 'read', label: 'Lecture', icon: BookOpen },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'settings', label: 'Réglages', icon: Settings },
];

export default function BottomNav({ tab, onChange, badge }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-ink-800 bg-ink-950/90 backdrop-blur-xl pb-safe">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button key={id} onClick={() => onChange(id)} className="relative flex flex-col items-center gap-1 pt-2.5 pb-1 text-[11px]" aria-current={active ? 'page' : undefined}>
              <span className={`flex h-8 w-14 items-center justify-center rounded-full transition ${active ? 'bg-cinnabar-500/15 text-cinnabar-400' : 'text-ink-400'}`}>
                <Icon size={21} strokeWidth={active ? 2.4 : 2} />
              </span>
              <span className={active ? 'text-zinc-100 font-medium' : 'text-ink-400'}>{label}</span>
              {id === 'deck' && badge > 0 && (
                <span className="absolute top-1.5 right-1/2 translate-x-6 rounded-full bg-gold-400 px-1.5 text-[10px] font-bold text-ink-950">{badge > 99 ? '99+' : badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
