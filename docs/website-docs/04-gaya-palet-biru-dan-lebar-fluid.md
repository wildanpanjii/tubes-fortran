# Gaya palet biru dan lebar konten fluid

**Waktu:** 2026-11-12

**Apa yang diubah**
Tampilan diganti mengikuti gambar referensi "Color Palette" biru dari Wildan. Animasi (catatan 03) dipertahankan.

1. **Palet** (`:root` di `src/app/globals.css`):

   | Nama | Hex | Dipakai untuk |
   | --- | --- | --- |
   | Blue 100 | `#EAF6FF` | latar hero, section Hasil/Dokumentasi, latar alur kerja, tab jendela |
   | Blue 200 | `#D7ECFF` | ubin Hasil Analisis, garis tombol kedua, ombak |
   | Blue 300 | `#B8D9F6` | ubin Mini Paper, ombak, garis alur kerja |
   | Blue 400 | `#8EC3E8` | ubin Dokumentasi, garis aksen di bawah judul |
   | Blue 500 | `#4F9ED6` | titik insight, logo, bar progres |
   | Primary | `#1D4ED8` | tombol utama, link, label section, langkah aktif |
   | Tinta | `#0F1B4C` | judul dan footer (navy dari teks "Color Palette") |

2. **Unsur dari referensi**: latar gradasi biru muda dengan ombak di dasar hero; panel putih sangat membulat; panel terbelah (judul + garis aksen di kiri, garis pemisah tegak, isi di kanan) untuk Tentang dan Tim; garis aksen biru di bawah judul; tiga pilar sebagai ubin swatch bergradasi Blue 200, 300, 400.
3. **Navbar** jadi pil putih mengambang; penanda menu aktif berupa latar pil Blue 100 yang bergeser.
4. **Footer** navy dengan sudut atas membulat.
5. **Lebar konten fluid** (permintaan susulan: "samping2nya belum penuh"): jarak tepi `clamp(16px, 4vw, 72px)`, batas lebar 105rem. Di layar 1850 px konten sekarang selebar sekitar 1700 px, bukan 1360 px.
6. **Grafik**: kalau tepat 3 grafik dan layar 1500 px ke atas, tampil satu baris 3 kolom. Galeri memakai `auto-fit` supaya foto mengisi baris.
7. **Laptop pendek** (lebar 960 px ke atas, tinggi 900 px ke bawah): judul hero dua baris, ubin pilar ringkas (ikon di samping label), jarak ikut tinggi layar, supaya hero dan ombak muat satu layar.

**File**
- Diubah: `src/app/globals.css` (ditulis ulang), `Hero.jsx` (ombak, garis aksen, ubin pilar), `Tentang.jsx` dan `Tim.jsx` (panel terbelah), `KepalaSection.jsx` (garis aksen), `Ikon.jsx` (logo biru, ukuran ubin `sedang`), `Navbar.jsx` (pil mengambang), `Animasi.jsx` (radius tirai grafik 28 px, garis aksen kepala memanjang masuk), `public/placeholder.svg`

**Alasan dan keputusan**
- Blue 500 dengan teks putih hanya 2,9:1 dan Blue 400 1,9:1, jadi keduanya tidak dipakai untuk teks atau tombol. Tombol memakai Primary (6,7:1). Ikon di ubin memakai navy (8:1 ke atas).
- Grid Stellate di latar hero dihapus; grid hanya muncul di bawah sorot kursor supaya animasinya tetap ada.

**Cara cek**
Sudah dicek lewat Chrome headless di 360x740, 390x844, 844x390, 768x1024, 1024x768, 1280x800, 1366x768, 1536x864, 1850x1000, 1920x1080, 2560x1440: tidak ada scroll horizontal, tidak ada error JS, hero tepat satu layar di semua ukuran laptop/desktop. Menu hamburger dan lightbox (buka, Esc, fokus kembali) jalan.

**Cadangan**
Kode sebelum perubahan ini: `D:\Frontend-Tubes28-Fortran\cadangan\sebelum-palet-biru.tar` (di luar repo).

**Belum dikerjakan**
- Belum dicek di Safari, Firefox, dan HP sungguhan.
