# DKV Gallery — v1.0 (Frontend Statis + Supabase-ready)
Tanggal rilis: 2025-10-19

## Apa ini?
Frontend statis responsif gaya art (HTML/CSS/JS), dengan fallback **localStorage**.
Siap dihubungkan ke **Supabase (Auth/DB/Storage)** nanti.

## Struktur penting
- public/ — aset: favicon, logo, background SVG
- src/assets/styles/ — base.css, layout.css, components.css
- src/js/ — modular (api/ui/pages/utils)
- src/pages/ — halaman HTML (index, galeri, karya, unggah, login, profil, pengaturan, 404)

## Jalankan lokal
Cukup buka `src/pages/index.html` di browser (rekomendasi pakai ekstensi Live Server).

## Konfigurasi Supabase (nanti)
Edit `src/js/app.config.js`:
```
window.CONFIG = {
  SUPABASE: {
    URL: "https://xxx.supabase.co",
    ANON_KEY: "ey..."
  }
};
```
Integrasi Auth/Storage/DB akan ditambahkan setelah kredensial siap.

## Deploy di Alibaba (Nginx)
- Salin seluruh folder ke server (misal `/var/www/dkv`).
- Konfigurasi Nginx root ke folder proyek, index ke `/src/pages/index.html`.
- Tambah SSL dengan Certbot.
