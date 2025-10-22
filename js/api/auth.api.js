// auth.api.js — placeholder auth (OAuth/Magic Link via Supabase) + local fallback
import { hasSupabaseConfig } from './supabase.client.js';

const SESSION_KEY = "dkv_session_v1";

export const auth = {
  async signInWithGoogle(){ if(!hasSupabaseConfig()) throw new Error("Supabase belum dikonfigurasi"); /* TODO: implement */ },
  async signInWithGithub(){ if(!hasSupabaseConfig()) throw new Error("Supabase belum dikonfigurasi"); /* TODO: implement */ },
  async sendMagicLink(email){ if(!hasSupabaseConfig()) throw new Error("Supabase belum dikonfigurasi"); /* TODO: implement */ },
  async signOut(){ localStorage.removeItem(SESSION_KEY); },
  getSession(){ try{ return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }catch{ return null; } },
  // Dev helper: fake login untuk preview v1.0
  fakeLogin(email="demo@school.sch.id"){ const s={user:{email, name:"Demo User"}}; localStorage.setItem(SESSION_KEY, JSON.stringify(s)); return s; }
};
