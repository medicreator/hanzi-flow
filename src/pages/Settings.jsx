import { useRef, useState } from 'react';
import { Cloud, CloudOff, Download, LogOut, RefreshCw, Smartphone, Upload, Volume2 } from 'lucide-react';
import { PageHeader, Toggle } from '../components/ui.jsx';
import { speak, speechAvailable } from '../lib/speech.js';
import { supabaseEnabled } from '../lib/supabase.js';
import { useStore } from '../lib/store.jsx';

function NumberRow({ label, value, onChange, min = 0, max = 500, step = 1, suffix }) {
  return (
    <label className="flex items-center justify-between gap-3 py-2">
      <span className="text-sm">{label}</span>
      <span className="flex items-center gap-2">
        <input type="number" inputMode="numeric" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || 0)))} className="input w-20 py-1.5 text-right" />
        {suffix && <span className="w-10 text-xs text-ink-400">{suffix}</span>}
      </span>
    </label>
  );
}

export default function Settings() {
  const { state, updateSettings, exportState, importState, resetAll, session, syncStatus, syncError, signIn, signUp, signOut, syncNow } = useStore();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const s = state.settings;
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const fileRef = useRef(null);
  const [importMode, setImportMode] = useState('merge');

  const download = () => {
    const blob = new Blob([exportState()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hanzi-flow-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const onImport = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const n = importState(await f.text(), importMode);
      setMsg(`Import réussi : ${n} cartes.`);
    } catch (err) {
      setMsg(`Erreur : ${err.message}`);
    }
    e.target.value = '';
  };

  const statusLabel = { local: 'Mode local (Supabase non configuré)', 'signed-out': 'Non connecté', idle: 'Synchronisé', syncing: 'Synchronisation…', error: 'Erreur de synchronisation', offline: 'Hors ligne, en attente' }[syncStatus];

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0">
      <div className="lg:col-span-2"><PageHeader title="Réglages" /></div>

      <section className="card p-4">
        <h2 className="mb-1 font-semibold">Objectifs</h2>
        <NumberRow label="Cartes à réviser / jour" value={s.dailyReviews} onChange={(v) => updateSettings({ dailyReviews: v })} min={1} suffix="cartes" />
        <NumberRow label="Textes à lire / jour" value={s.dailyTexts} onChange={(v) => updateSettings({ dailyTexts: v })} min={0} max={10} suffix="textes" />
        <NumberRow label="Nouvelles cartes / jour" value={s.newPerDay} onChange={(v) => updateSettings({ newPerDay: v })} min={0} max={100} suffix="cartes" />
        <NumberRow label="Objectif de caractères" value={s.goalChars} onChange={(v) => updateSettings({ goalChars: v })} min={100} max={5000} step={50} />
        <label className="flex items-center justify-between py-2">
          <span className="text-sm">Date cible</span>
          <input type="date" value={s.goalDate} onChange={(e) => updateSettings({ goalDate: e.target.value })} className="input w-40 py-1.5" />
        </label>
      </section>

      <section className="card space-y-3 p-4">
        <h2 className="font-semibold">Cartes & audio</h2>
        <Toggle checked={s.frontPinyin} onChange={(v) => updateSettings({ frontPinyin: v })} label="Pinyin visible au recto" />
        <Toggle checked={s.frontMeaning} onChange={(v) => updateSettings({ frontMeaning: v })} label="Traduction visible au recto" />
        <Toggle checked={s.autoplayAudio} onChange={(v) => updateSettings({ autoplayAudio: v })} label="Lecture audio automatique au verso" />
        <label className="flex items-center justify-between gap-3">
          <span className="text-sm">Vitesse de la voix ({s.speechRate.toFixed(2)})</span>
          <input type="range" min={0.5} max={1.2} step={0.05} value={s.speechRate} onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })} className="w-32 accent-cinnabar-500" />
        </label>
        <button onClick={() => speak('你好，我们开始学习吧。', s.speechRate)} disabled={!speechAvailable()} className="btn-ghost w-full"><Volume2 size={16} /> Tester la voix zh-CN</button>
        {!speechAvailable() && <p className="text-xs text-cinnabar-400">Synthèse vocale indisponible sur ce navigateur.</p>}
      </section>

      <section className="card space-y-3 p-4">
        <h2 className="flex items-center gap-2 font-semibold">{syncStatus === 'idle' ? <Cloud size={18} className="text-emerald-400" /> : <CloudOff size={18} className="text-ink-400" />} Synchronisation</h2>
        <p className="text-sm text-ink-300">{statusLabel}</p>
        {syncError && syncStatus === 'error' && <p className="break-words text-xs text-cinnabar-400">{syncError}</p>}
        {supabaseEnabled && !session && (
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e-mail" className="input" autoComplete="email" />
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="mot de passe (8 caractères min.)" className="input" autoComplete="current-password" />
            <div className="grid grid-cols-2 gap-2">
              <button disabled={busy || !email || password.length < 8} onClick={async () => { setBusy(true); try { await signIn(email, password); setMsg('Connecté : synchronisation en cours.'); } catch (err) { setMsg(err.message === 'Invalid login credentials' ? 'E-mail ou mot de passe incorrect (ou compte pas encore confirmé).' : err.message); } setBusy(false); }} className="btn-primary">Se connecter</button>
              <button disabled={busy || !email || password.length < 8} onClick={async () => { setBusy(true); try { const r = await signUp(email, password); setMsg(r.needsConfirmation ? 'Compte créé : clique le lien de confirmation reçu par e-mail, puis reviens ici et « Se connecter ».' : 'Compte créé et connecté.'); } catch (err) { setMsg(err.message); } setBusy(false); }} className="btn-ghost">Créer un compte</button>
            </div>
            <p className="text-xs text-ink-400">Même compte sur le téléphone et l'ordinateur : la progression se fusionne automatiquement.</p>
          </form>
        )}
        {session && (
          <div className="space-y-2">
            <p className="text-xs text-ink-400">Connecté : {session.user.email}{state.meta.lastSyncAt && ` · dernière synchro ${new Date(state.meta.lastSyncAt).toLocaleTimeString('fr-CH', { hour: '2-digit', minute: '2-digit' })}`}</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={syncNow} className="btn-ghost"><RefreshCw size={16} /> Synchroniser</button>
              <button onClick={signOut} className="btn-ghost"><LogOut size={16} /> Déconnexion</button>
            </div>
          </div>
        )}
        {!supabaseEnabled && <p className="text-xs text-ink-400">Ajoute VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans Vercel pour activer la synchro multi-appareils. Les données restent sur ce téléphone en attendant.</p>}
      </section>

      <section className="card space-y-3 p-4">
        <h2 className="font-semibold">Données</h2>
        <button onClick={download} className="btn-ghost w-full"><Download size={16} /> Exporter (JSON)</button>
        <div className="flex gap-2">
          <select value={importMode} onChange={(e) => setImportMode(e.target.value)} className="input w-36">
            <option value="merge">Fusionner</option>
            <option value="replace">Remplacer</option>
          </select>
          <button onClick={() => fileRef.current?.click()} className="btn-ghost flex-1"><Upload size={16} /> Importer (JSON)</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onImport} />
        </div>
        <button onClick={() => { if (window.confirm('Effacer toute la progression sur cet appareil et recommencer depuis zéro ? Exporte d\'abord si tu veux garder une copie.')) resetAll('fresh'); }} className="btn-ghost w-full text-cinnabar-400">Recommencer depuis zéro</button>
        {msg && <p className="text-center text-sm text-gold-300">{msg}</p>}
      </section>

      <section className="card p-4 text-sm text-ink-300">
        <h2 className="mb-2 flex items-center gap-2 font-semibold text-zinc-100"><Smartphone size={18} /> Installer sur le téléphone</h2>
        <p><b>iPhone (Safari)</b> : Partager → « Sur l'écran d'accueil ».</p>
        <p className="mt-1"><b>Android (Chrome)</b> : menu ⋮ → « Installer l'application ».</p>
      </section>
    </div>
  );
}
