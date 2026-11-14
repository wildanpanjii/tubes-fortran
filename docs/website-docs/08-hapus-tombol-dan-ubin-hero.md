# Hapus tombol dan ubin pilar di hero

**Waktu:** 2026-11-14

**Apa yang diubah**
Semua tombol di bawah deskripsi hero dihapus atas permintaan Wildan:
- Dua tombol aksi: "Baca Mini Paper" dan "Lihat Hasil Analisis".
- Tiga ubin pilar: Hasil Analisis, Mini Paper, Dokumentasi.

Hero sekarang berisi label, judul, garis aksen, deskripsi, dan jendela grafik 1.

**File**
- Diubah: `src/components/Hero.jsx` (markup tombol, ubin pilar, data `pilar`, impor `Lencana`), `src/components/Animasi.jsx` (animasi `[data-hero-pilar] .lencana`), `src/app/globals.css` (gaya `.pilar`, `.lencana-sedang`, `.hero .actions`), `src/components/Ikon.jsx` (ukuran `sedang` tidak dipakai lagi)

**Alasan dan keputusan**
- Alasan dari Wildan: semua tujuan tombol sudah ada di navbar (menu Hasil Analisis, Mini Paper, Dokumentasi, dan tombol "Baca Mini Paper").
- Ini menyimpang dari PRD F-01 ("dua tombol aksi" di Home). PRD itu buatan tim sendiri, sedangkan aturan panitia hanya mewajibkan deskripsi proyek di home, jadi aman.
- Kelas `.btn` dan `.actions-tengah` tetap ada karena masih dipakai tombol dashboard di Hasil Analisis dan tombol di Mini Paper.

**Cara cek**
```bash
npm run build
```
Build sukses. Di browser (1024 px) hero tampil tanpa tombol, tanpa scroll horizontal. Satu-satunya error di console adalah 404 PDF paper, yang memang belum ada.

**Belum dikerjakan**
- Tinggi hero di laptop pendek belum disetel ulang. Hero sekarang lebih pendek, jadi ruang kosong di bawah deskripsi bisa terasa lebih lega.
