import { createClient } from '@supabase/supabase-js';

// Projet Supabase « hanzi-flow ». La clé publishable est publique par conception :
// la sécurité repose sur la RLS (chaque utilisateur ne voit que ses lignes).
// Les variables d'environnement Vite, si présentes, ont la priorité.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://pifnqxsfziawxkdydasp.supabase.co';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable__pdwdGiJA1CvZPEKY7N-qg_RhaD_ncP';

export const supabase = url && key ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
export const supabaseEnabled = !!supabase;
