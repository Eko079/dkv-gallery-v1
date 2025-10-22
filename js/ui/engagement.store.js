// engagement.store.js — localStorage store untuk like, save, comment
const LIKE_KEY = 'dkv_likes_v1';      // { [id]: true }
const SAVE_KEY = 'dkv_saves_v1';      // { [id]: true }
const CMT_KEY  = 'dkv_comments_v1';   // { [id]: [ "komentar", ... ] }

function read(key, fallback){ try{ return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }catch{ return fallback; } }
function write(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

export const likes = {
  has(id){ const m = read(LIKE_KEY, {}); return !!m[id]; },
  toggle(id){ const m = read(LIKE_KEY, {}); m[id] = !m[id]; if(!m[id]) delete m[id]; write(LIKE_KEY, m); return !!m[id]; },
  count(id){ const m = read(LIKE_KEY, {}); return Object.prototype.hasOwnProperty.call(m,id) ? 1 : 0; } // per-user local like
};

export const saves = {
  has(id){ const m = read(SAVE_KEY, {}); return !!m[id]; },
  toggle(id){ const m = read(SAVE_KEY, {}); m[id] = !m[id]; if(!m[id]) delete m[id]; write(SAVE_KEY, m); return !!m[id]; }
};

export const comments = {
  list(id){ const m = read(CMT_KEY, {}); return m[id] || []; },
  add(id, text){ const m = read(CMT_KEY, {}); m[id] = m[id] || []; m[id].push(text); write(CMT_KEY, m); },
  count(id){ const m = read(CMT_KEY, {}); return (m[id] || []).length; }
};
