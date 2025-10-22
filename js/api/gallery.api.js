// gallery.api.js — CRUD metadata karya (localStorage fallback)
const KEY = "dkv_gallery_items_v1";

export const gallery = {
  list(){
    const raw = localStorage.getItem(KEY);
    if(!raw) {
      const seed = [
        {id:uid(), kind:'image', title:'Poster Open House', kat:'Poster', url:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop', createdAt:Date.now()-100000},
        {id:uid(), kind:'figma', title:'UI App Kelas', kat:'UI/UX', url:'https://www.figma.com/file/EXAMPLE?node-id=0%3A1', createdAt:Date.now()-50000},
        {id:uid(), kind:'image', title:'Ilustrasi Karakter', kat:'Ilustrasi', url:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop', createdAt:Date.now()-30000},
      ];
      localStorage.setItem(KEY, JSON.stringify(seed));
      return seed;
    }
    try{ return JSON.parse(raw); }catch{ return []; }
  },
  add(item){
    const items = gallery.list();
    items.unshift({ ...item, id: uid(), createdAt: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(items));
    return items[0];
  },
  get(id){
    return gallery.list().find(x => x.id === id) || null;
  },
  remove(id){
    const items = gallery.list().filter(x => x.id !== id);
    localStorage.setItem(KEY, JSON.stringify(items));
  }
};

function uid(){ return Math.random().toString(36).slice(2) + Date.now().toString(36); }
