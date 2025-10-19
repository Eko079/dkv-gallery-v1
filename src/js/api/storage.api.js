// storage.api.js — placeholder storage (Supabase Storage) + local fallback
const BLOB_MAP = "dkv_blob_map_v1"; // {id: objectURL}

export const storage = {
  async uploadLocal(file){
    // local preview blob URL (not persistent across refresh)
    const url = URL.createObjectURL(file);
    const map = JSON.parse(localStorage.getItem(BLOB_MAP) || "{}");
    const id = Math.random().toString(36).slice(2);
    map[id] = url;
    localStorage.setItem(BLOB_MAP, JSON.stringify(map));
    return { id, url };
  }
};
