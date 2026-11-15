# Mini paper, daftar Tim, dan teks final

**Waktu:** 2026-11-14

**Apa yang diubah**
1. **Mini paper** dipasang: `public/paper/Jurnal-Visualisasi-Tren-Penyebaran-Berita-Hoaks-FORTRAN.pdf` (9 halaman, 790 KB), dari file "Jurnal - Visualisasi Tren Penyebaran Berita Hoaks di Indonesia (FORTRAN).pdf" kiriman Wildan. Nama file dibuat tanpa spasi dan kurung supaya URL-nya bersih.
2. **Tim**: daftar diganti nama lengkap dari tim, 11 orang di 7 divisi. Baris "Ketua Kelompok" dihapus karena tidak ada di daftar.
3. **Teks dari paper** menggantikan semua placeholder:

   | Bagian | Sumber di paper |
   | --- | --- |
   | Deskripsi hero | Abstrak |
   | Latar belakang | Pendahuluan, Latar Belakang (diringkas, nomor rujukan dibuang) |
   | Tujuan | Pendahuluan, Tujuan (lima poin digabung satu kalimat) |
   | Alur kerja (5 langkah) | Gambar 1, Diagram Alur Metodologi |
   | Insight tren (poin pertama) | Hasil, Tren bulanan |
   | Intro Mini Paper | Ditulis singkat |

**File**
- Baru: PDF di `public/paper/`
- Diubah: `src/data/konten.js` (`proyek.deskripsi`, `tentang`, `hasil.insight`, `paper`, `tim`)

**Alasan dan keputusan**
- Teks diambil dari kalimat paper yang ditulis tim sendiri, supaya sesuai aturan panitia soal AI. Tim tetap perlu membaca ulang ringkasannya.
- Rentang tanggal ditulis "sampai", bukan tanda pisah.
- Tidak ada lagi teks "[Placeholder]" atau "[Nama]" yang tampil di halaman.

**Cara cek**
```bash
npm run build
```
Build sukses. PDF tersaji `200 application/pdf`. Di 1366x768 hero tetap pas satu layar (deskripsi berakhir di 642 px), Tentang menampilkan 5 langkah alur, Mini Paper memuat PDF di iframe dan tombol unduh mengarah ke file yang sama. Tim dicek di 1280 px dan 360 px tanpa scroll horizontal.

**Catatan untuk tim paper**
- Lampiran paper mencantumkan URL website `https://kelompok28-fortran.vercel.app/`, jadi nama project di Vercel harus `kelompok28-fortran`.
- Daftar penulis paper memuat "Cattleya Rahmi Mauludin", yang tidak ada di daftar Tim website.
- Kalau paper direvisi, cukup timpa PDF dengan nama file yang sama.
