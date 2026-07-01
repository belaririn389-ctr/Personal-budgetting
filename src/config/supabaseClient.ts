import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Kredensial Supabase tidak ditemukan. Pastikan file .env.local sudah disetel.');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');
