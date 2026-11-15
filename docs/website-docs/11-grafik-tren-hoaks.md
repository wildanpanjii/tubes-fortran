# Grafik tren hoaks

**Waktu:** 2026-11-14

**Apa yang diubah**
Grafik tren hoaks per bulan dipasang sebagai grafik 1 di Hasil Analisis, sehingga juga tampil di jendela hero. Sekarang ada 4 grafik.

| Urutan | File | Isi |
| --- | --- | --- |
| 1 (juga di hero) | `public/charts/tren-hoaks.png` | Tren jumlah artikel hoaks per bulan, Februari 2024 sampai April 2026 |
| 2 | `komposisi-dataset.png` | Valid vs hoaks |
| 3 | `jenis-hoaks.png` | Jenis hoaks |
| 4 | `kata-teratas.png` | 15 kata teratas |

- Sumber file: `grafik5_tren_hoaks.png` dari folder Drive tim, diunduh atas izin Wildan. Ukurannya 3600x1500 px (dpi 300), 201 KB. Judul di grafik "Feb 2024 – Apr 2026", sesuai versi yang ditetapkan tim (bukan versi 2016 sampai 2026).
- Caption memakai angka yang sudah dikonfirmasi tim: 11.251 artikel bertanggal, puncak September 2024 (617), rata-rata 417 per bulan.
- Intro Hasil ditambah kalimat periode tren.
- Tata letak grid grafik: grafik pertama selalu selebar penuh, dan grafik terakhir yang tersisa sendirian juga selebar penuh. Dengan 4 grafik, tren dan 15 kata teratas (keduanya lebar) tampil penuh, sedangkan dua grafik batang berdampingan. Aturan lama 3 kolom untuk tepat 3 grafik di layar 1500 px ke atas dihapus karena tidak terpakai lagi.

**File**
- Baru: `public/charts/tren-hoaks.png`
- Diubah: `src/data/konten.js` (`hasil.intro`, `hasil.grafik`), `src/app/globals.css` (grid grafik)

**Cara cek**
```bash
npm run build
```
Build sukses. Dicek di browser:

| Layar | Hasil |
| --- | --- |
| 1366x768 | Hero tepat 768 px, jendela hero "Grafik 1 dari 4" berisi tren |
| 1920x1080 | Hero tepat 1080 px (kelebihan 55 px di catatan 10 hilang karena grafik tren lebih pendek) |
| 1366x768, Hasil | Tren 1242 px, dua grafik batang 607 px berdampingan, 15 kata 1242 px |
| 360x740 | Semua grafik 328 px, tidak ada scroll horizontal |

**Belum dikerjakan**
- Insight tentang tren belum ada; menunggu kalimat dari tim.
- Di HP, teks di dalam grafik tren kecil karena grafiknya lebar (rasio 2,4:1). Grafik di Hasil belum bisa diperbesar (lightbox hanya di Dokumentasi).
- Kalau pembuat dataset mengirim SVG, cukup simpan sebagai `tren-hoaks.svg` dan ganti `src` di `konten.js`.
