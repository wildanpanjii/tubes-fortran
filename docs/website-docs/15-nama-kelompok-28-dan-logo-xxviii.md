# Nama "Kelompok 28" dan logo XXVIII

**Waktu:** 2026-11-14

**Apa yang diubah**
- Nama di navbar dan footer: "Tren Hoaks" jadi "Kelompok 28" (`proyek.nama`).
- Logo: tiga batang biru diganti teks angka Romawi **XXVIII** (28) di ubin membulat Blue 100, teks Primary. Di footer ubinnya putih transparan dengan teks putih.

**File**
- Diubah: `src/data/konten.js` (`proyek.nama`), `src/components/Ikon.jsx` (`Logo` jadi `<span class="logo">`), `src/app/globals.css` (gaya `.logo`, `.brand-footer .logo`; animasi "equalizer" batang logo lama dihapus)

**Alasan dan keputusan**
- Logo dibuat dari teks, bukan SVG, supaya lebarnya mengikuti enam huruf XXVIII. Tingginya tetap 30 px seperti logo lama, jadi tata letak navbar tidak bergeser.
- `aria-hidden` di logo, karena pembaca layar sudah membaca "Kelompok 28" di sebelahnya.
- Prop `ukuran` di `Logo` dihapus karena tidak ada pemanggil yang memakainya.

**Cara cek**
```bash
npm run build
```
Build sukses. Di 1280x800 dan 360x740 navbar dan footer menampilkan "XXVIII | Kelompok 28", logo 30 px, tanpa scroll horizontal.

**Belum diubah**
- Judul tab browser masih "Tren Hoaks | FORTRAN 2026" (`metadata.title` di `layout.jsx`).
- `proyek.kelompok` masih "Kelompok DSIS", tampil di label hero ("Proyek Kelompok DSIS, FORTRAN 2026") dan footer.
