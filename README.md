# 汉字 Flow — PWA mandarin (flashcards SRS, lecture graduée, progression)

PWA mobile-first, installable, qui fonctionne hors ligne. Les données sont stockées en local (localStorage) et peuvent être synchronisées avec Supabase si besoin.

## Stack
- **Vite + React 18** (pas besoin de SSR, donc pas de Next.js : build statique, déploiement Vercel immédiat)
- **Tailwind CSS 3**, **lucide-react**, **Recharts** (chargé uniquement sur l'onglet Stats)
- **pinyin-pro** (pinyin automatique hors ligne, chargé à la demande)
- **Supabase** (optionnel) : auth par lien magique + synchro multi-appareils, RLS stricte
- PWA : `manifest.webmanifest`, `sw.js` maison (shell en cache, polices en cache), icônes 192/512/maskable/apple

## Architecture

```
hanzi-flow/
├── index.html                 # meta PWA/iOS, polices Inter + Noto Sans SC
├── vercel.json                # build Vite, en-têtes SW/manifest, fallback SPA
├── supabase/schema.sql        # tables + RLS + vue mastered_chars
├── public/
│   ├── manifest.webmanifest
│   ├── sw.js                  # service worker (network-first navigation, cache-first assets)
│   └── icons/                 # 192, 512, maskable, apple-touch, favicon.svg
└── src/
    ├── main.jsx               # montage React + enregistrement SW (prod)
    ├── App.jsx                # onglets + nav inférieure + mode révision plein écran
    ├── index.css              # thème sombre, flip 3D, safe-areas iOS
    ├── data/
    │   ├── chars.js           # 2000 caractères Jun Da : pinyin, sens (FR rangs 1-600, EN ensuite), 3 mots, composants — GÉNÉRÉ
    │   ├── progress.js        # ton avancement au 15.12.2026 (120 caractères, intervalles, historique R/H/X)
    │   ├── hsk.js             # packs HSK 1-2 (mots), import optionnel
    │   └── texts.js           # 2 textes gradués (HSK 1, HSK 2) + glossaire + questions
    ├── lib/
    │   ├── srs.js             # SM-2 / style Anki, 4 boutons, file de révision
    │   ├── store.jsx          # état global, persistance locale, actions, synchro
    │   ├── sync.js            # mapping SQL, pull/merge/push incrémental
    │   ├── supabase.js        # client (null si variables absentes → mode local)
    │   ├── segment.js         # segmentation par plus long appariement
    │   ├── pinyin.js          # couleurs de tons, pinyin auto
    │   ├── speech.js          # speechSynthesis zh-CN
    │   └── dates.js           # jours locaux, streak, formats
    ├── components/            # BottomNav, Heatmap, PinyinText, ui (Sheet, Toggle…)
    └── pages/                 # Dashboard, Review, Deck, Reader, Stats, Settings
```

### Flux de données
1. `store.jsx` contient l'état complet (cartes, journaux, jours, textes, réglages). Chaque modification est écrite dans le localStorage.
2. Chaque action note les identifiants modifiés (« dirty »). Quand on est connecté, un push incrémental part 2 s après la dernière modification.
3. À la connexion, l'app télécharge tout depuis Supabase, fusionne les données (le `updatedAt` le plus récent gagne, et les cartes identiques sont dédoublonnées par caractère), puis renvoie tout.
4. L'export et l'import JSON utilisent la même fusion.

### Répétition espacée (règles du suivi, en place depuis le 23.11.2026)
| | Raté (X) | Hésité (H) | Réussi (R) | Facile |
|---|---|---|---|---|
| Nouvelle | reprise en fin de séance → 1 j | 1 j | 3 j | 5 j |
| Révision | reprise en fin de séance → 1 j | ×1,2 (min 1 j) | ×2,5 (min 3 j) | ×3,5 (min 4 j) |

La granularité est le jour : une carte devient due à minuit. Elle est **maîtrisée** à partir d'un intervalle de 21 jours.

**Nouvelles par jour** : Q = 12, dans l'ordre de fréquence Jun Da. Le plan démarre le 23.11.2026 avec une cible de 12 × jours écoulés. **Rattrapage** : si la réussite des révisions sur 7 jours atteint au moins 70 % et qu'il y a du retard, la limite monte jusqu'à 2 × Q. En dessous de 70 %, elle reste à Q.

**Séance** : la liste du jour s'affiche d'abord. Elle contient tous les caractères introduits plus les nouveaux, groupés par composant commun, avec leur état R/H/X/due/NEW et un onglet « Hésités / ratés ». On lance les cartes avec « Go ». Le recto montre le caractère et un mot qui le contient, sans pinyin. Le verso montre le pinyin, le sens, 3 mots fréquents avec leur pinyin et les composants.

### Régénérer le deck
`npm run chars` reconstruit `src/data/chars.js` à partir du paquet `hanzi` (fréquence Jun Da, CC-CEDICT, cjk-decomp) et de `scripts/fr-glosses.txt` (sens français, une ligne `字=sens`). Pour traduire au-delà du rang 600, il suffit d'ajouter des lignes à ce fichier.

## Lancer en local
```bash
npm install
npm run dev          # http://localhost:5173
```

## Déployer sur Vercel
1. Pousser le dossier sur GitHub.
2. Sur vercel.com : New Project → importer le dépôt. Vercel détecte Vite, rien à régler.
3. (Optionnel) Ajouter les variables d'environnement `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`, puis redéployer.

En ligne de commande : `npx vercel --prod`.

## Activer Supabase (optionnel)
1. Créer un projet sur supabase.com.
2. Ouvrir SQL Editor, coller `supabase/schema.sql` et cliquer sur Run.
3. Dans Authentication → URL Configuration, mettre l'URL Vercel dans **Site URL** et dans **Redirect URLs**.
4. Dans Project Settings → API, copier l'URL et la clé `anon` dans Vercel.
5. Dans l'app, aller dans Réglages → Synchronisation, entrer son e-mail et ouvrir le lien reçu **sur le même appareil**.

## Installer sur le téléphone
- **iPhone** (Safari) : Partager → « Sur l'écran d'accueil »
- **Android** (Chrome) : ⋮ → « Installer l'application »

## Importer du vocabulaire
Aller dans Cartes, puis toucher l'icône d'import. Formats acceptés :
- un mot par ligne : `caractères|pinyin|sens|hsk`. Les séparateurs tab, `;` et `,` fonctionnent aussi. Le pinyin est facultatif : s'il manque, il est rempli automatiquement.
- un fichier JSON `[{ "hanzi": "", "pinyin": "", "meaning": "", "hsk": 3 }]`

## Limites connues
- Sens français pour les rangs 1-600 seulement. Au-delà, le sens anglais de CC-CEDICT s'affiche avec l'étiquette EN.
- Les groupes de composants sont calculés automatiquement. Ils sont proches de tes groupes, mais pas identiques à ton ordre de référence.
- La voix dépend des voix chinoises installées sur l'appareil. iOS fournit Tingting ; sur Android, installer « Chinois (Chine) » dans les paramètres de synthèse vocale.
- Sans dictionnaire complet embarqué (CC-CEDICT pèse environ 10 Mo), un mot inconnu d'un texte personnel n'a que son pinyin automatique. Le sens se saisit avant l'ajout au deck.
- Le localStorage est limité à environ 5 Mo, ce qui suffit pour plusieurs milliers de cartes. Le journal est plafonné aux 5000 dernières révisions en local.
