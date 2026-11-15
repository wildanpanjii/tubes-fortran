# Gambar diam saat di-scroll, dan paper revisi 1

**Waktu:** 2026-11-14

**Apa yang diubah**
1. **Animasi gambar yang terikat scroll dihapus** atas permintaan Wildan, karena grafik jadi sulit dibaca:

   | Animasi | Efek sebelumnya |
   | --- | --- |
   | Gambar grafik di Hasil, zoom 115% ke 100% mengikuti scroll | Tepi grafik (sumbu, label) terpotong selama di-scroll |
   | Jendela grafik di hero, naik dan merebah (`rotateX`) mengikuti scroll | Grafik miring dan terdistorsi |
   | Jendela PDF paper, membesar 86% ke 100% mengikuti scroll | Dokumen berubah ukuran saat dibaca |

   Yang dipertahankan: animasi masuk sekali saat elemen pertama kali terlihat (tirai grafik, foto dokumentasi jatuh, judul per kata), garis alur kerja Tentang (bukan gambar), serta efek miring dan kilau saat kursor di atas grafik (hanya perangkat dengan mouse).
2. **PDF di website diganti paper revisi 1** (`paper.pdf` kiriman Wildan, 808.853 byte), dengan nama file website yang sama.

**File**
- Diubah: `src/components/Animasi.jsx` (tiga animasi `scrub` dihapus), `src/app/globals.css` (`transform-origin` di `.paper-jendela` tidak terpakai lagi), `public/paper/Jurnal-Visualisasi-Tren-Penyebaran-Berita-Hoaks-FORTRAN.pdf`

**Cara cek**
```bash
npm run build
```
Build sukses. Di 1366x768, `transform` gambar grafik, wadah jendela hero, dan jendela PDF bernilai `none` sebelum dan sesudah di-scroll.

**Isi revisi paper 1**
Yang berubah dari versi pertama hanya tiga typo: "pemgrograman", "oerbedaan", "sementara iu". Poin wajib (jumlah halaman, Gambar 2, angka 3.2 dan 3.3, nama file, pustaka ganda, penulis tambahan) belum dikerjakan. Daftar lengkapnya ada di pesan untuk tim paper.

**Belum dikerjakan**
- Efek miring saat kursor di atas grafik masih ada. Kalau juga dirasa mengganggu, hapus blok `[data-miring]` di `Animasi.jsx`.
