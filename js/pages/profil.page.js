// profil.page.js — show user's items (local demo)
import { auth } from '../api/auth.api.js';
import { gallery } from '../api/gallery.api.js';
import { card } from '../ui/card.js';

const s = auth.getSession() || { user: { name: "Tamu", email:"-" } };
document.getElementById('name').textContent = s.user.name || 'Pengguna';
document.getElementById('email').textContent = s.user.email || '-';

const grid = document.getElementById('myGrid');
grid.innerHTML = gallery.list().slice(0,6).map(card).join(''); // demo: show some

document.getElementById('logout').addEventListener('click', async()=>{
  await auth.signOut(); alert('Keluar.'); window.location.href="/src/pages/index.html";
});
