# Judul final dan Keterbatasan Data versi dataset final

**Waktu:** 2026-11-14

**Apa yang diubah**
Tim memutuskan memakai dataset final yang hoaksnya sudah bertanggal (menggantikan keputusan sementara di catatan 07). Dashboard Nadya sudah di-update ke angka yang sama (23.586 total, 11.447 hoaks, 12.139 valid; tren hoaks Februari 2024 sampai April 2026), dan sudah dicek langsung di dashboard live.

1. **Judul** di hero diganti jadi judul paper: "Visualisasi Tren Penyebaran Berita Hoaks di Indonesia Berbasis Dashboard Interaktif".
2. **Keterbatasan Data** diganti lima poin usulan tim:
   1. Tanggal hoaks diambil ulang dari TurnBackHoax, berhasil 98,6%; 160 tanpa tanggal dan 36 di luar periode tidak masuk grafik tren.
   2. Sekitar 70% berita valid tanpa tanggal, jadi tren hanya untuk hoaks.
   3. Teks berita valid dipotong maksimal 900 karakter.
   4. Dataset seimbang, proporsinya tidak mencerminkan kondisi nyata.
   5. Tren = hoaks yang diperiksa TurnBackHoax, bukan seluruh hoaks di Indonesia.
3. **Ukuran judul hero** diperkecil dan barisnya dilebarkan (`max-width` 13ch jadi 22ch), karena judul baru jauh lebih panjang.

**File**
- Diubah: `src/data/konten.js` (`proyek.judul`, `keterbatasan.poin`), `src/app/globals.css` (ukuran `.hero h1` umum dan laptop pendek)

**Alasan dan keputusan**
- Keterbatasan lama nomor 1 ("tanggal semua hoaks kosong") sudah bertentangan dengan dashboard yang baru, jadi wajib diganti.
- Rentang "Feb 2024–Apr 2026" ditulis "Februari 2024 sampai April 2026" dan "±50%" jadi "sekitar 50%", sesuai aturan teks situs tanpa tanda pisah.
- Angka dicek: 11.447 − 160 − 36 = 11.251 artikel di grafik tren. Dashboard menampilkan kelengkapan 98,3% (11.251 dari 11.447, hanya periode tren), sedangkan teks memakai 98,6% (11.287 dari 11.447, semua yang bertanggal). Keduanya benar.
- Poin bias sumber (keterbatasan lama nomor 2: semua hoaks dari TurnBackHoax, jadi perbedaan kata bisa dipengaruhi sumber) tidak ada di usulan tim. Belum ditambahkan sampai tim menjawab.
- Judul tab browser (`metadata.title` di `layout.jsx`) tetap "Tren Hoaks | FORTRAN 2026" karena judul lengkap terlalu panjang untuk tab.

**Cara cek**
```bash
npm run build
```
Build sukses. Judul hero diukur di browser:

| Layar | Ukuran huruf | Baris | Tinggi hero |
| --- | --- | --- | --- |
| 1366x768 | 41 px | 4 | 770 px (pas satu layar) |
| 1280x800 | 38 px | 4 | 800 px (pas satu layar) |
| 1920x1080 | 54 px | 3 | 1135 px |
| 768x1024 | 32 px | 3 | bertumpuk |
| 360x740 | 32 px | 5 | bertumpuk |

Tidak ada scroll horizontal di semua ukuran. Section Keterbatasan tampil lima poin.

**Belum dikerjakan**
- Grafik tren hoaks dan insight tren: menunggu file SVG/PNG versi "Feb 2024 – Apr 2026" dan kalimat insight dari tim.
- Di 1920x1080 hero 55 px lebih tinggi dari layar. Penyebabnya grafik komposisi di jendela hero (rasio 683x484, lebih tinggi dari placeholder 16:9), bukan judul. Akan berubah lagi kalau grafik tren jadi grafik 1.
