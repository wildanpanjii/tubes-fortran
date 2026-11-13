# Rombak gaya mengikuti palet Stellate

**Waktu:** 2026-11-12

**Apa yang diubah**
Tampilan dirombak total dengan acuan warna dari website Stellate (screenshot dari Wildan). Isi tetap dari `src/data/konten.js`; hanya tampilan dan beberapa teks kepala section yang berubah.

1. **Palet** (di `:root`, `src/app/globals.css`):
   - Tinta `#1F2A44` untuk judul dan footer, teks kedua `#525E73`.
   - Latar abu `#F6F7FA` dengan grid tipis di hero, garis `#E6E9EF`.
   - Tombol utama koral `#C8431F`, tombol kedua abu `#E8EAEF` (pasangan "Schedule a demo" dan "Get started for free" di Stellate).
   - Tiga warna pilar seperti baris Security, Metrics, Caching di Stellate: biru `#3565CF` = Hasil Analisis, magenta `#C2185B` = Mini Paper, koral = Dokumentasi. Warna yang sama dipakai di logo, baris pilar hero, dan kepala tiap section.
2. **Huruf** Public Sans diganti Plus Jakarta Sans (`src/app/layout.jsx`).
3. **Hero**: teks di kiri, "jendela" bergaya mock dashboard di kanan berisi grafik pertama dari `hasil.grafik`.
4. **Kepala section** Hasil, Paper, Dokumentasi: lencana ikon berwarna, nama pilar, judul, satu kalimat pengantar, rata tengah (gaya halaman produk Stellate). Komponen baru `KepalaSection.jsx`.
5. **Tentang**: dua kolom, alur kerja jadi langkah bernomor bersambung garis.
6. **Hasil**: grafik dalam bingkai jendela, 2 kolom; kalau jumlah grafik ganjil, grafik pertama selebar penuh.
7. **Tim**: daftar per divisi (`<dl>`), bukan kartu satu per orang.
8. Ikon garis SVG dan logo tiga batang di `Ikon.jsx`; placeholder gambar diganti batang samar bertuliskan "Gambar menyusul".

**File**
- Baru: `src/components/Ikon.jsx`, `src/components/KepalaSection.jsx`
- Diubah: semua komponen section, `src/app/globals.css`, `src/app/layout.jsx`, `src/data/konten.js` (tambah `hasil.judul`, `hasil.intro`, `paper.judul`, `paper.intro`, `teksDokumentasi`), `public/placeholder.svg`

**Alasan dan keputusan**
- Koral asli Stellate (`#F2643D`) hanya 3,2:1 dengan teks putih, jadi tidak lolos untuk teks tombol. Versi terang dipakai untuk hiasan saja; tombol memakai `#C8431F` (4,9:1). Semua teks lain di atas 4,5:1.
- Rekomendasi `ui-ux-pro-max` (palet hijau "Organic Biophilic") tidak dipakai karena bertentangan dengan acuan Stellate; yang dipakai hanya checklist aksesibilitas dan gerak minim.
- Skill `taste` tidak terpasang di mesin; dipakai `frontend-design` sebagai gantinya.
- Gerak hanya satu: jendela hero muncul pelan saat dimuat, mati kalau `prefers-reduced-motion`.
- Target sentuh minimal 44 px untuk tombol, menu, dan tombol tutup lightbox.

**Cara cek**
```bash
npm run dev
```
Cek di lebar 360 px dan 1440 px: tidak ada scroll horizontal (sudah dicek lewat Chrome headless, `scrollWidth` sama dengan lebar layar).

**Cadangan**
Kode sebelum rombak: `D:\Frontend-Tubes28-Fortran\cadangan\sebelum-rombak-stellate.tar` (di luar repo).

**Belum dikerjakan**
- Dark mode (P2).
- Konten asli dari tiap divisi.
