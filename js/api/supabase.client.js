// supabase.client.js — inisialisasi supabase client
// Note: untuk frontend statis, kita pakai supabase-js dari CDN nanti (diintegrasikan saat implementasi auth/storage).
// Di v1.0 ini, kita sediakan fallback localStorage agar halaman bisa berfungsi tanpa credentials.
export function hasSupabaseConfig(){
  return window.CONFIG?.SUPABASE?.URL && window.CONFIG?.SUPABASE?.ANON_KEY;
}
