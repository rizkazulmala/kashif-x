# KASHIF X — Arabic Language Discovery Experience

Aplikasi pembelajaran Bahasa Arab interaktif berbasis React, TypeScript, dan Vite.

## Menjalankan secara lokal
1. Install Node.js 20+.
2. Buka folder proyek di VS Code.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka URL yang diberikan Vite (biasanya http://localhost:5173).

## Build produksi
- `npm run build`
- `npm run preview`

## Upload ke GitHub
Buat repository baru, lalu dari terminal folder proyek:
```bash
git init
git add .
git commit -m "Initial KASHIF X application"
git branch -M main
git remote add origin https://github.com/USERNAME/kashif-x.git
git push -u origin main
```
Ganti USERNAME dengan username GitHub kamu. Jangan upload folder node_modules.

## Deploy ke Vercel
1. Login ke https://vercel.com dengan GitHub.
2. Pilih Add New → Project.
3. Import repository kashif-x.
4. Framework: Vite; Build command: `npm run build`; Output directory: `dist`.
5. Klik Deploy. Push berikutnya ke branch utama akan memicu deployment otomatis.

## Fitur
Home, Word Universe (knowledge graph), Word Lab (Sharaf), Sentence Studio (Nahwu), Reading Quest (Qira'ah), Dialogue Flow (Hiwar), My Discoveries, My Progress, audio pelafalan browser, pencarian, tema gelap, dan penyimpanan localStorage.

## Catatan
Versi ini adalah MVP frontend tanpa login/backend. Data koleksi dan progres tersimpan pada browser/perangkat yang dipakai dan belum tersinkronisasi antarperangkat. Materi contoh Arab perlu ditinjau guru sebelum dipakai sebagai materi ajar resmi.

