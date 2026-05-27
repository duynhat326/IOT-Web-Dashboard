// ============================================================
// GreenSmart — Supabase Client
// Kết nối Supabase hoặc fallback sang mock mode
// ============================================================
// Hướng dẫn: Tạo file .env tại root project với nội dung:
//   VITE_SUPABASE_URL=https://your-project.supabase.co
//   VITE_SUPABASE_ANON_KEY=your-anon-key
// Nếu không có .env, app sẽ chạy ở mock mode với dữ liệu giả lập.
// ============================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;

if (
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'your_supabase_project_url' &&
  supabaseAnonKey !== 'your_supabase_anon_key'
) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export const isSupabaseConfigured = (): boolean => supabase !== null;

export default supabase;
