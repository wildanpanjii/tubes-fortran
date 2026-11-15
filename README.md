# tubes-fortran

Website hasil proyek Visualisasi Tren Penyebaran Berita Hoaks di Indonesia, Kelompok 28, FORTRAN 2026.
Next.js (App Router, JSX) dengan static export: hasil build berupa HTML statis, tanpa backend dan database.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Struktur

```
src/
├── app/
│   ├── layout.jsx      # <html>, huruf, metadata
│   ├── page.jsx        # urutan section
│   └── globals.css     # semua gaya; warna di :root
├── components/         # satu file per section (Navbar, Hero, Tentang, Hasil, Paper, Dokumentasi, Tim, Footer)
│                       # Animasi.jsx = semua animasi GSAP, menempel lewat atribut data-*
├── data/konten.js      # SEMUA teks, daftar gambar, tim, dan path paper
└── aset.js             # helper path file public/ (basePath + encode spasi)
public/
├── charts/             # grafik PNG/SVG
├── dokumentasi/        # screenshot dan foto kerja
└── paper/              # NID_NAMA_NO KELOMPOK_TUBES.pdf
docs/
├── PRD_Website_Hoaks.md
└── website-docs/       # catatan per perubahan, bernomor
```

## Mengganti konten

Hampir semua perubahan isi cukup di `src/data/konten.js`. Cari `[Placeholder]`, `[Nama]`, dan `[Ganti]`.

- Gambar: taruh file di `public/charts/` atau `public/dokumentasi/`, lalu tulis path-nya di `konten.js`, mis. `/charts/tren-bulanan.png`.
- Paper: taruh PDF di `public/paper/`. Path di `konten.js` boleh pakai spasi; helper `aset()` yang meng-encode.
- Tombol dashboard Streamlit: isi `hasil.linkDashboard`. Kosong berarti tombol tidak tampil.

Setelah semua placeholder diganti, `public/placeholder.svg` boleh dihapus.

## Build dan deploy

```bash
npm run build      # hasil di folder out/
npm start          # cek hasil build di lokal
```

- Netlify atau Vercel: build command `npm run build`, publish directory `out`.
- GitHub Pages (alamat `wildanpanjii.github.io/tubes-fortran`): build dengan `BASE_PATH=/tubes-fortran npm run build`, lalu unggah isi `out/`.
