import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Anon Key is missing in environment variables.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ===== TEMPORARY DIAGNOSTIC — REMOVE AFTER DEBUGGING =====
(() => {
  const projectRef = supabaseUrl
    ? new URL(supabaseUrl).hostname.split('.')[0]
    : '(empty URL)';

  console.log('%c[SUPABASE DIAGNOSTIC]', 'color: #3b82f6; font-weight: bold;');
  console.log('  Supabase URL:', supabaseUrl || '(NOT SET)');
  console.log('  Project Ref:', projectRef);
  console.log('  Anon Key present:', supabaseAnonKey.length > 0 ? `Yes (${supabaseAnonKey.length} chars)` : 'NO — MISSING');
  console.log('  Client initialized:', !!supabase);
})();
// ===== END DIAGNOSTIC =====