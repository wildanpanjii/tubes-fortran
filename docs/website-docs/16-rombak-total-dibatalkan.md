# Rombak total dibatalkan, kembali ke tampilan biru

**Waktu:** 2026-11-15

**Apa yang terjadi**
Pada 14 sampai 15 November dicoba dua arah tampilan baru:
1. Gaya "lembar laporan": huruf IBM Plex, kertas abu dingin, kisi rel kiri + isi, temuan berpasangan dengan grafik.
2. Halaman contoh tiga konsep interaktif (Cap & Stabilo, Pesan Berantai, Milimeter Blok) dengan palet biru-teal-krem dari Wildan.

Wildan meminta kembali ke tampilan sebelum rombak, dengan syarat:
- Data yang sudah lengkap tetap dipakai.
- Grafik tetap diam saat di-scroll (catatan 14).

**Apa yang diubah**
Seluruh folder kerja dipulihkan dari branch cadangan `cadangan/sebelum-rombak-editorial` (commit `c9ad1fb`). Cadangan itu sudah memuat:
- tampilan biru (catatan 04),
- semua data final (catatan 07 sampai 13),
- gambar diam saat di-scroll (catatan 14),
- nama Kelompok 28 dan logo XXVIII (catatan 15).

Sebelum pemulihan, beberapa file sempat hilang atau kembali ke versi lama (`layout.jsx`, `Footer`, `Hasil`, `Paper`, `Tentang`, `Tim` terhapus; `konten.js` kembali ke "Kelompok DSIS"). Kemungkinan akibat `/rewind`. Semuanya sudah dipulihkan.

**Dihapus**
- `src/components/Bagian.jsx` (komponen rombak)
- `docs/konsep/` (halaman contoh konsep)
- konfigurasi pratinjau `konsep` di `D:\Frontend-Tubes28-Fortran\.claude\launch.json`
- catatan lama 16 tentang gaya "lembar laporan"

**Cara cek**
```bash
npm run build
```
- Hash ke-50 file sama persis dengan cadangan.
- Build sukses.
- Di 1366x768: navbar "XXVIII Kelompok 28", 4 grafik (tren, komposisi, jenis, kata), 7 divisi tim, 5 poin keterbatasan, PDF paper, tanpa "[Placeholder]" atau "DSIS".
- `transform` gambar grafik tetap `none` sebelum dan sesudah di-scroll.
- Tidak ada scroll horizontal.

**Cadangan**
Kode gaya "lembar laporan" tidak disimpan di repo. Kalau suatu saat ingin dilihat lagi, ada di riwayat percakapan.
