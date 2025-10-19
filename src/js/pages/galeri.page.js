// galeri.page.js — filter & search
import { gallery } from '../api/gallery.api.js';
import { card } from '../ui/card.js';

const grid = document.getElementById('grid');
const filter = document.getElementById('filter');
const q = document.getElementById('q');

function render(){
  const f = filter.value;
  const qq = (q.value||'').toLowerCase().trim();
  let items = gallery.list().sort((a,b)=>b.createdAt-a.createdAt);
  if(f) items = items.filter(d=>d.kat===f);
  if(qq) items = items.filter(d => (d.title+' '+d.kat).toLowerCase().includes(qq));
  grid.innerHTML = items.map(i => card(i, { withActions:false })).join(''); //Supaya kartu di Galeri tetap sederhana (tanpa aksi). Kalau mau ada aksi juga, ubah withActions:true.
}

filter?.addEventListener('change', render);
q?.addEventListener('input', render);
render();
