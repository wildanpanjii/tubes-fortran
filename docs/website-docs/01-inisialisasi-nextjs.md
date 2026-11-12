# Inisialisasi proyek Next.js

**Waktu:** 2026-11-12

**Apa yang diubah**
1. Memasang Next.js 16.4, React 19.3, dan React DOM 19.3 (`npm install next react react-dom`), tanpa template `create-next-app` supaya tidak ada file bawaan yang tidak dipakai (ESLint, TypeScript, contoh halaman).
2. Mengganti `.gitignore` template Ada dengan aturan untuk Node/Next (`node_modules/`, `.next/`, `out/`).
3. Membuat kerangka semua section dari PRD bagian 3 dengan konten placeholder.

**File baru**
- `package.json`, `package-lock.json`, `next.config.mjs`, `jsconfig.json`
- `src/app/layout.jsx`, `src/app/page.jsx`, `src/app/globals.css`
- `src/components/`: `Navbar`, `Hero`, `Tentang`, `Hasil`, `Paper`, `Dokumentasi`, `Tim`, `Footer`
- `src/data/konten.js` (semua isi website), `src/aset.js` (helper path file)
- `public/placeholder.svg`, folder `public/charts/`, `public/dokumentasi/`, `public/paper/`
- `docs/PRD_Website_Hoaks.md`

**Alasan dan keputusan**
- `output: 'export'` di `next.config.mjs`: hasil build berupa HTML statis di `out/`, jadi tetap frontend only sesuai aturan panitia (PRD bagian 1 dan 5).
- Semua teks, gambar, tim, dan path paper dikumpulkan di `src/data/konten.js` supaya tim cukup mengubah satu file.
- `BASE_PATH` lewat variabel lingkungan supaya build yang sama bisa ke Netlify/Vercel (tanpa base path) atau GitHub Pages (`/tubes-fortran`).
- Lightbox memakai `<dialog>` bawaan browser: Esc dan fokus keyboard sudah diurus browser.
- PDF baru dimuat saat section Mini Paper mendekati layar (IntersectionObserver), sesuai PRD bagian 5 performa.
- Huruf Public Sans lewat `next/font` (di-host sendiri saat build), sama seperti dasbor RIVORA.

**Cara cek**
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # harus selesai tanpa error, hasil di out/
```

**Belum dikerjakan**
- Konten asli dari tiap divisi (PRD bagian 6).
- Fitur P2: grafik interaktif, dark mode, animasi.
- Workflow deploy otomatis GitHub Pages.
- Belum dicek visual di lebar 360 px dan laptop.
