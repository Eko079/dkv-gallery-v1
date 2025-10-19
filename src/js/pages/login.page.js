// login.page.js — will integrate Supabase later; provide a fake login for now
import { auth } from '../api/auth.api.js';

const email = document.getElementById('email');
document.getElementById('loginGoogle').addEventListener('click', async()=>{
  try{ await auth.signInWithGoogle(); }catch(e){ alert('Konfigurasi Supabase belum diisi.'); }
});
document.getElementById('loginGithub').addEventListener('click', async()=>{
  try{ await auth.signInWithGithub(); }catch(e){ alert('Konfigurasi Supabase belum diisi.'); }
});
document.getElementById('sendMagic').addEventListener('click', async()=>{
  const v = email.value.trim(); if(!v) return alert('Isi email.');
  try{ await auth.sendMagicLink(v); }catch(e){ alert('Konfigurasi Supabase belum diisi.'); }
});

// dev helper
document.getElementById('fakeLogin').addEventListener('click', ()=>{
  auth.fakeLogin();
  alert('Login dummy berhasil'); window.location.href = "/src/pages/profil.html";
});
