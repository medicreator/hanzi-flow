-- =============================================================
-- 汉字 Flow — schéma Supabase (Postgres)
-- À coller dans Supabase > SQL Editor > New query > Run.
-- Chaque ligne appartient à un utilisateur (auth.users) ; RLS stricte.
-- =============================================================

-- ---------- Cartes (flashcards + état SRS) ----------
create table if not exists public.cards (
  id            uuid primary key,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  hanzi         text not null,
  pinyin        text default '',
  meaning       text default '',
  meaning_lang  text default 'fr',             -- 'fr' ou 'en' (sens CC-CEDICT en attendant la traduction)
  rank          integer,                      -- rang de fréquence Jun Da (null pour les mots importés)
  words         jsonb not null default '[]'::jsonb, -- [{ "w": "明白", "p": "míngbai" }]
  comps         text[] not null default '{}',  -- composants (regroupement de la liste d'étude)
  hsk           smallint,
  source        text,                       -- 'junda', 'suivi-chat', 'import', 'text:<id>', 'manual'
  state         text not null default 'new' check (state in ('new','learning','review','relearning')),
  due           timestamptz not null default to_timestamp(0),
  interval_days real not null default 0,
  ease          real not null default 2.5,
  reps          integer not null default 0,
  lapses        integer not null default 0,
  step          smallint not null default 0,
  last_review   timestamptz,
  suspended     boolean not null default false,
  deleted       boolean not null default false, -- suppression logique (synchro multi-appareils)
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists cards_user_due_idx   on public.cards (user_id, due) where not deleted;
create index if not exists cards_user_hanzi_idx on public.cards (user_id, hanzi);
create index if not exists cards_user_rank_idx  on public.cards (user_id, rank);

-- ---------- Journal des révisions ----------
create table if not exists public.review_logs (
  id            uuid primary key,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  card_id       uuid not null references public.cards(id) on delete cascade,
  reviewed_at   timestamptz not null default now(),
  grade         smallint not null check (grade between 1 and 4), -- 1 À revoir, 2 Difficile, 3 Bien, 4 Facile
  prev_state    text,
  interval_days real
);
create index if not exists review_logs_user_time_idx on public.review_logs (user_id, reviewed_at desc);

-- ---------- Activité quotidienne (streak, heatmap, courbe de maîtrise) ----------
create table if not exists public.daily_activity (
  user_id        uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day            date not null,               -- date locale de l'appareil
  reviews        integer not null default 0,
  new_cards      integer not null default 0,
  texts_read     text[] not null default '{}',
  mastered_words integer,                     -- instantané en fin d'activité
  mastered_chars integer,
  updated_at     timestamptz not null default now(),
  primary key (user_id, day)
);

-- ---------- Textes personnels (les textes d'exemple sont embarqués dans l'app) ----------
create table if not exists public.texts (
  id          uuid primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title       text not null,
  subtitle    text,
  level       text,
  content     text not null,
  translation text,
  glossary    jsonb not null default '{}'::jsonb,  -- { "最近": ["zuì jìn", "ces derniers temps"] }
  questions   jsonb not null default '[]'::jsonb,  -- [{ "q": "...", "a": "..." }]
  deleted     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------- Textes lus (text_id en texte : couvre les textes d'exemple "seed-*") ----------
create table if not exists public.text_reads (
  user_id  uuid not null default auth.uid() references auth.users(id) on delete cascade,
  text_id  text not null,
  read_at  timestamptz not null default now(),
  primary key (user_id, text_id)
);

-- ---------- Réglages ----------
create table if not exists public.user_settings (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  settings   jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
do $$
declare t text;
begin
  foreach t in array array['cards','review_logs','daily_activity','texts','text_reads','user_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

-- ---------- Vue pratique : caractères uniques maîtrisés (intervalle ≥ 21 j) ----------
create or replace view public.mastered_chars
with (security_invoker = true) as
select c.user_id, ch as hanzi
from public.cards c,
     lateral regexp_split_to_table(c.hanzi, '') as ch
where not c.deleted and c.state = 'review' and c.interval_days >= 21
  and ch ~ '[一-鿿]'
group by c.user_id, ch;

-- ---------- Droits d'accès explicites (API Data, rôle authenticated uniquement) ----------
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.cards, public.review_logs, public.daily_activity, public.texts, public.text_reads, public.user_settings to authenticated;
grant select on public.mastered_chars to authenticated;
revoke all on public.cards, public.review_logs, public.daily_activity, public.texts, public.text_reads, public.user_settings, public.mastered_chars from anon;
