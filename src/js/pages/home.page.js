// home.page.js — landing behaviors
import { gallery } from '../api/gallery.api.js';
import { card, bindCardActions } from '../ui/card.js';

// Render latest with actions
const grid = document.getElementById('latestGrid');
if (grid){
  const items = gallery.list().sort((a,b)=>b.createdAt-a.createdAt).slice(0,4);
  grid.innerHTML = items.map(i => card(i, { withActions:true })).join('');
  bindCardActions(grid);
}

// Ticker data (contoh)
const TOP_ITEMS = [
  {label:'✔ Terbuka untuk Semua', desc:'Siapa pun dapat melihat karya dan portofolio secara publik.'},
  {label:'✔ Kepemilikan Langsung', desc:'Setiap akun mengelola karya sendiri.'},
  {label:'✔ Akses yang Setara', desc:'Tanpa batasan perangkat—mobile friendly.'},
  {label:'✔ Berorientasi Portofolio', desc:'Fokus pada menampilkan karya terbaik Anda.'}
];
const BOTTOM_ITEMS = [
  {label:'Privasi', desc:'Anda mengontrol karya mana yang publik atau privat (fitur lanjut).'},
  {label:'Kurasi', desc:'Guru dapat menandai karya unggulan di beranda (opsional).'},
  {label:'Komentar Sehat', desc:'Rencanakan moderasi untuk menjaga interaksi positif.'},
  {label:'Performa', desc:'Halaman statis + CDN; gambar dioptimasi.'}
];

function buildTickerRow(elId, items){
  const row = document.getElementById(elId);
  if(!row) return;
  const track = row.querySelector('.ticker-track');
  const info = document.getElementById('tickerInfo');
  // gandakan konten agar loop seamless
  const unit = items.map(i => `<span class="ticker-item" data-text="${i.desc}">${i.label}</span>`).join(' · ');
  track.innerHTML = unit + unit;
  track.querySelectorAll('.ticker-item').forEach(it => {
    it.addEventListener('mouseenter', () => {
      info.textContent = it.dataset.text || '';
    });
    it.addEventListener('mouseleave', () => {
      info.textContent = '';
    });
  });
}

buildTickerRow('tickerTop', TOP_ITEMS);
buildTickerRow('tickerBottom', BOTTOM_ITEMS);
