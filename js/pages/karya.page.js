// karya.page.js — show single item
import { gallery } from '../api/gallery.api.js';
import { escapeHtml } from '../utils/dom.js';

const params = new URLSearchParams(location.search);
const id = params.get('id');
const item = id ? gallery.get(id) : gallery.list()[0];

const title = document.getElementById('title');
const kat = document.getElementById('kat');
const desc = document.getElementById('desc');
const media = document.getElementById('media');

if(item){
  title.textContent = item.title;
  kat.textContent = item.kat;
  desc.textContent = item.desc || '';
  media.innerHTML = item.kind==='figma'
    ? `<iframe src="https://www.figma.com/embed?embed_host=site&url=${encodeURIComponent(item.url)}" allowfullscreen></iframe>`
    : `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.title)}">`;
}else{
  document.body.insertAdjacentHTML('beforeend','<div style="padding:16px;color:#fca5a5">Karya tidak ditemukan.</div>');
}
