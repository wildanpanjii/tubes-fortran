# Grafik dan insight Hasil Analisis

**Waktu:** 2026-11-13

**Apa yang diubah**
Placeholder di section Hasil Analisis diganti bahan dari tim analyst (Salsabila):

| Urutan | File | Isi |
| --- | --- | --- |
| Grafik 1 (juga di jendela hero) | `public/charts/komposisi-dataset.png` | Berita valid 12.139 (51,5%) vs hoaks 11.447 (48,5%) |
| Grafik 2 | `public/charts/jenis-hoaks.png` | Jenis hoaks menurut label pemeriksa fakta |
| Grafik 3 | `public/charts/kata-teratas.png` | 15 kata teratas hoaks vs berita valid |

- Intro Hasil: total 23.586 artikel (jumlah dua angka di grafik 1).
- Tiga poin insight (jenis, kata kunci, platform) dipasang sesuai teks dari tim, tanpa diubah.
- Caption grafik 2 dan 3 ditulis ulang dari keluaran pandas dan list Python jadi kalimat biasa. Angkanya tetap sama.

**File**
- Baru: tiga PNG di `public/charts/`
- Diubah: `src/data/konten.js` (`hasil.intro`, `hasil.grafik`, `hasil.insight`)

**Alasan dan keputusan**
- Jumlah label di grafik 2 dicek: totalnya 11.447, cocok dengan jumlah hoaks di grafik 1.
- Nama file dibuat deskriptif, tidak memakai nama `grafik-tren.png` dan `grafik-proporsi.png` dari CLAUDE.md, karena isi grafiknya memang bukan tren.

**Cara cek**
```bash
npm run build
```
Build sukses. Ketiga gambar termuat di browser (1024 px), tanpa scroll horizontal.

**Belum dikerjakan**
- Resolusi grafik di bawah target 1200 px: komposisi 683 px, jenis 884 px, kata 1284 px. Grafik 1 tampil sekitar 990 px lebarnya, jadi sedikit buram. Minta ekspor ulang dengan `dpi=200`.
- Folder Drive tim berisi `grafik5_tren_hoaks.png` (tren hoaks per bulan Feb 2024 sampai Apr 2026) dan `hoaks_tahunan1.png`, dari data hoaks yang sudah bertanggal. Ini bertentangan dengan keterbatasan nomor 1 di catatan 06. Belum dipasang sampai tim memutuskan data mana yang dipakai.

**Keputusan sementara (2026-11-13)**
Tim belum menjawab, jadi Wildan memilih opsi paling aman: situs tetap memakai versi data lama (sama dengan dashboard Nadya). Keterbatasan nomor 1 tetap, grafik tren hoaks tidak dipasang. Alasan: konsisten dengan dashboard yang sudah live, dan dokumen data bertanggal masih punya angka yang belum cocok (puncak "6,7 kali rata-rata 92,5", padahal grafiknya menunjukkan rata-rata 417 per bulan). Data bertanggal: tanggal di-scrape ulang dari TurnBackHoax, 11.287 dari 11.447 hoaks (98,6%). Kalau tim memilih data ini, ubah keterbatasan nomor 1, tambah grafik tren, dan cek judul.
