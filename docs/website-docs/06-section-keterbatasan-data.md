# Section Keterbatasan Data

**Waktu:** 2026-11-13

**Apa yang diubah**
Section baru `#keterbatasan` dipasang di antara Dokumentasi dan Tim. Isinya tiga keterbatasan data yang wajib ditampilkan (CLAUDE.md), diambil dari catatan Nadya saat membagikan link dashboard:

1. Tanggal semua artikel hoaks kosong, jadi grafik tren waktu hanya mewakili berita valid.
2. Semua hoaks dari TurnBackHoax, berita valid dari situs lain, jadi perbedaan kata bisa sebagian dipengaruhi sumber.
3. Teks berita valid kemungkinan terpotong sekitar 100 kata, jadi panjang teks tidak dibandingkan.

**File**
- Baru: `src/components/Keterbatasan.jsx`
- Diubah: `src/data/konten.js` (objek `keterbatasan`), `src/app/page.jsx` (urutan section), `src/app/globals.css` (gaya `.keterbatasan-daftar`)

**Alasan dan keputusan**
- Keputusan Wildan: tampilkan apa adanya. Yang wajib tetap ada, tapi tidak ada fitur tambahan. Karena itu section Dashboard dengan iframe **tidak** dibuat. Dashboard tetap bisa dibuka lewat tombol di section Hasil Analisis (catatan 05).
- Urutan section mengikuti CLAUDE.md (Dokumentasi, Keterbatasan Data, Tim).
- Panel dibuat bertumpuk (judul di atas, daftar di bawah), bukan terbelah seperti Tentang. Di versi terbelah, kata "Keterbatasan" lebih lebar dari kolom kiri dan meluber ke kolom kanan.
- Daftar memakai `<ol>` dan memakai ulang kelas `panel`, `aksen-garis`, `panel-intro`, serta animasi `data-muncul` yang sudah ada.
- Menu navbar tidak ditambah, supaya pil navbar tidak makin penuh. Section tetap terlihat saat halaman di-scroll.
- Kalimat ditulis ulang dari pesan Nadya. Tim tetap perlu membaca dan mengeditnya sesuai aturan anti copy-paste AI.

**Cara cek**
```bash
npm run build
```
Build sukses. Dicek di browser pada 1024x768 dan 360x740: tidak ada scroll horizontal, judul tidak meluber.

**Belum dikerjakan**
- Animasi muncul belum dicek secara visual karena pane browser tersembunyi saat pengecekan. Elemen dipaksa tampil lewat JS untuk cek layout.
- Belum dicek di Safari, Firefox, dan HP sungguhan.
