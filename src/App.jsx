import { lazy, Suspense, useMemo, useState } from 'react';
import BottomNav from './components/BottomNav.jsx';
import SideNav from './components/SideNav.jsx';
import Welcome from './components/Welcome.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Deck from './pages/Deck.jsx';
import Reader from './pages/Reader.jsx';
import Review from './pages/Review.jsx';
import Settings from './pages/Settings.jsx';
const Stats = lazy(() => import('./pages/Stats.jsx')); // Recharts chargé à la demande
import { newLimitToday, useStore, useToday } from './lib/store.jsx';
import { buildQueue } from './lib/srs.js';

export default function App() {
  const [tab, setTab] = useState('home');
  const [reviewing, setReviewing] = useState(false);
  const [readerInit, setReaderInit] = useState(null);
  const { state } = useStore();
  const today = useToday();

  const due = useMemo(() => {
    const q = buildQueue(state.cards, { newLimitLeft: newLimitToday(state, today.newCards).left });
    return q.learningDue.length + q.reviewDue.length + q.fresh.length;
  }, [state, today.newCards]);

  if (state.meta?.needsOnboarding) return <Welcome />;
  if (reviewing) return <Review onClose={() => setReviewing(false)} />;

  const go = (t) => { if (t !== 'read') setReaderInit(null); setTab(t); window.scrollTo({ top: 0 }); };
  return (
    <div className="min-h-full lg:pl-60">
      <SideNav tab={tab} onChange={go} badge={due} onReview={() => setReviewing(true)} />
      <main className="mx-auto max-w-md px-4 pb-28 lg:max-w-5xl lg:px-10 lg:pb-12">
        {tab === 'home' && <Dashboard due={due} onReview={() => setReviewing(true)} onRead={() => { setReaderInit(`daily-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`); go('read'); }} />}
        {tab === 'deck' && <Deck due={due} onReview={() => setReviewing(true)} />}
        {tab === 'read' && <Reader key={readerInit || 'lib'} initialId={readerInit} />}
        {tab === 'stats' && <Suspense fallback={<p className="pt-safe text-ink-400">Chargement…</p>}><Stats /></Suspense>}
        {tab === 'settings' && <Settings />}
      </main>
      <BottomNav tab={tab} onChange={go} badge={due} />
    </div>
  );
}
