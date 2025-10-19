// dom.js — helpers
export const $ = (s, el=document) => el.querySelector(s);
export const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
export function el(tag, attrs={}, children=[]) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => {
    if(k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v);
    else if(k === "class") e.className = v;
    else e.setAttribute(k, v);
  });
  children.forEach(c => e.append(c));
  return e;
}
export function escapeHtml(str) {
  return String(str).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
