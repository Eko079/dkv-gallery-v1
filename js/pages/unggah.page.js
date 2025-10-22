// unggah.page.js — preview figma/image and save to local gallery
import { gallery } from '../api/gallery.api.js';
import { storage } from '../api/storage.api.js';
import { isFigmaUrl } from '../utils/validate.js';

const mode = document.getElementById('mode');
const gF = document.getElementById('groupFigma');
const gI = document.getElementById('groupImage');
const figmaUrl = document.getElementById('figmaUrl');
const fileImg = document.getElementById('fileImg');
const preview = document.getElementById('preview');
const pTitle = document.getElementById('pTitle');
const pKat = document.getElementById('pKat');

mode.addEventListener('change', () => {
  const v = mode.value;
  gF.style.display = v==='figma' ? 'block' : 'none';
  gI.style.display = v==='image' ? 'block' : 'none';
  preview.innerHTML = placeholder();
});

document.getElementById('btnPreview').addEventListener('click', () => {
  const title = document.getElementById('title').value.trim() || 'Tanpa Judul';
  const kat = document.getElementById('kategori').value;
  pTitle.textContent = title; pKat.textContent = kat;
  if(mode.value==='figma'){
    const u = figmaUrl.value.trim();
    if(!u || !isFigmaUrl(u)){ return alert('Masukkan URL Figma yang valid'); }
    preview.innerHTML = `<iframe allowfullscreen src="https://www.figma.com/embed?embed_host=site&url=${encodeURIComponent(u)}"></iframe>`;
  } else {
    const f = fileImg.files?.[0];
    if(!f){ return alert('Pilih file gambar'); }
    const blob = URL.createObjectURL(f);
    preview.innerHTML = `<img src="${blob}" alt="preview"/>`;
  }
});

document.getElementById('btnSave').addEventListener('click', async () => {
  const title = document.getElementById('title').value.trim();
  const kat = document.getElementById('kategori').value;
  if(!title) return alert('Judul wajib.');

  if(mode.value==='figma'){
    const u = figmaUrl.value.trim();
    if(!u || !isFigmaUrl(u)) return alert('URL Figma tidak valid.');
    gallery.add({ kind:'figma', title, kat, url:u });
  } else {
    const f = fileImg.files?.[0];
    if(!f) return alert('Pilih file gambar.');
    const up = await storage.uploadLocal(f); // local preview (v1.0); ganti ke Supabase Storage nanti
    gallery.add({ kind:'image', title, kat, url: up.url });
  }
  alert('Tersimpan (lokal). Buka halaman Galeri untuk melihat hasilnya.');
  window.location.href = "/src/pages/galeri.html";
});

document.getElementById('btnReset').addEventListener('click', () => {
  document.getElementById('title').value = '';
  figmaUrl.value = ''; fileImg.value = '';
  preview.innerHTML = placeholder();
  pTitle.textContent = '—'; pKat.textContent = '—';
});

function placeholder(){
  return '<div style="position:absolute; inset:0; display:grid; place-items:center; color:var(--muted)">Preview akan tampil di sini</div>';
}
