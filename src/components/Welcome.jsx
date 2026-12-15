import { useRef, useState } from 'react';
import { History, Sparkles, Upload } from 'lucide-react';
import { useStore } from '../lib/store.jsx';

// Premier lancement : nouveau départ, reprise du suivi de Thibault, ou import d'une sauvegarde.
export default function Welcome() {
  const { resetAll, importState } = useStore();
  const fileRef = useRef(null);
  const [err, setErr] = useState('');

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try { importState(await f.text(), 'replace'); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col justify-center px-5 pt-safe pb-safe">
      <div className="font-han mb-2 text-6xl font-bold text-cinnabar-500">汉字</div>
      <h1 className="text-3xl font-bold">Bienvenue</h1>
      <p className="mt-2 text-ink-300">2000 caractères dans l'ordre de fréquence (Jun Da), 12 nouveaux par jour par défaut, répétition espacée et liste d'étude groupée par composant.</p>
      <div className="mt-8 space-y-3">
        <button onClick={() => resetAll('fresh')} className="card flex w-full items-start gap-3 p-4 text-left hover:border-gold-500">
          <Sparkles className="mt-0.5 shrink-0 text-gold-400" size={22} />
          <span><span className="block font-semibold">Commencer depuis zéro</span><span className="text-sm text-ink-400">Deck neuf, le plan démarre aujourd'hui.</span></span>
        </button>
        <button onClick={() => resetAll('suivi')} className="card flex w-full items-start gap-3 p-4 text-left hover:border-gold-500">
          <History className="mt-0.5 shrink-0 text-sky-400" size={22} />
          <span><span className="block font-semibold">Reprendre le suivi de Thibault</span><span className="text-sm text-ink-400">120 caractères et historique au 15.12.2026.</span></span>
        </button>
        <button onClick={() => fileRef.current?.click()} className="card flex w-full items-start gap-3 p-4 text-left hover:border-gold-500">
          <Upload className="mt-0.5 shrink-0 text-ink-300" size={22} />
          <span><span className="block font-semibold">Importer une sauvegarde</span><span className="text-sm text-ink-400">Fichier JSON exporté depuis Réglages.</span></span>
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onFile} />
        {err && <p className="text-sm text-cinnabar-400">{err}</p>}
      </div>
      <p className="mt-8 text-xs text-ink-400">Les données restent sur cet appareil. Installe l'app sur l'écran d'accueil avant de commencer (iPhone : Safari → Partager → Sur l'écran d'accueil).</p>
    </div>
  );
}
