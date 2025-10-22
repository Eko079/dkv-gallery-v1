// card.js — render card components + actions
import { escapeHtml } from '../utils/dom.js';
import { auth } from '../api/auth.api.js';
import { comments, likes, saves } from './engagement.store.js';

export function card(item, opts = { withActions: false }) {
  const media = item.kind === 'figma'
    ? `<iframe src="https://www.figma.com/embed?embed_host=site&url=${encodeURIComponent(item.url)}" allowfullscreen></iframe>`
    : `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.title)}" loading="lazy">`;

  const counts = {
    like: likes.count(item.id),
    save: saves.has(item.id) ? 1 : 0,
    comment: comments.count(item.id)
  };

  const actions = !opts.withActions ? '' : `
  <div class="card-actions">
    <div class="group">
      <button class="icon-btn likeBtn" data-id="${item.id}" aria-pressed="${likes.has(item.id)}">❤ ${counts.like}</button>
      <button class="icon-btn saveBtn" data-id="${item.id}" aria-pressed="${saves.has(item.id)}">★ ${saves.has(item.id) ? 'Tersimpan' : 'Simpan'}</button>
      <button class="icon-btn cmtBtn" data-id="${item.id}">💬 ${counts.comment}</button>
    </div>
    <a class="btn" href="/src/pages/karya.html?id=${item.id}">Detail →</a>
  </div>`;

  return `<article class="card" data-id="${item.id}">
    <a href="/src/pages/karya.html?id=${item.id}" aria-label="${escapeHtml(item.title)}">
      <div class="thumb">${media}</div>
    </a>
    <div style="padding:10px">
      <strong class="title">${escapeHtml(item.title)}</strong>
      <div class="meta">${escapeHtml(item.kat)}</div>
      ${actions}
    </div>
  </article>`;
}

export function bindCardActions(root=document){
  root.querySelectorAll('.likeBtn').forEach(b => {
    b.addEventListener('click', () => gate(() => {
      const id = b.dataset.id;
      const nowLiked = likes.toggle(id);
      b.setAttribute('aria-pressed', String(nowLiked));
      b.textContent = `❤ ${likes.count(id)}`;
    }));
  });

  root.querySelectorAll('.saveBtn').forEach(b => {
    b.addEventListener('click', () => gate(() => {
      const id = b.dataset.id;
      const nowSaved = saves.toggle(id);
      b.setAttribute('aria-pressed', String(nowSaved));
      b.textContent = nowSaved ? '★ Tersimpan' : '★ Simpan';
    }));
  });

  root.querySelectorAll('.cmtBtn').forEach(b => {
    b.addEventListener('click', () => gate(() => {
      const id = b.dataset.id;
      openCommentModal(id);
    }));
  });
}

// login gate
function gate(fn){
  const s = auth.getSession();
  if(!s){ alert('Harus masuk untuk melakukan aksi ini.'); window.location.href = '/src/pages/login.html'; return; }
  fn();
}

// simple comment modal (shared on index only)
function openCommentModal(id){
  const dlg = document.getElementById('commentModal');
  const list = document.getElementById('commentList');
  const input = document.getElementById('commentInput');
  const btnAdd = document.getElementById('commentAdd');

  renderComments();
  dlg.showModal();

  btnAdd.onclick = () => {
    const txt = input.value.trim();
    if(!txt) return;
    comments.add(id, txt);
    input.value = '';
    renderComments();
  };

  function renderComments(){
    const arr = comments.list(id);
    list.innerHTML = arr.map(t => `<div class="k-comment">${escapeHtml(t)}</div>`).join('') || '<div class="meta">Belum ada komentar.</div>';
  }
}
