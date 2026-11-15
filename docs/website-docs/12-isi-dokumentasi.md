# Isi section Dokumentasi

**Waktu:** 2026-11-14

**Apa yang diubah**
Tiga placeholder galeri diganti dua gambar asli dari Wildan, dan ditambah satu tautan bukti kerja.

| Item | File / tujuan | Isi |
| --- | --- | --- |
| Gambar 1 | `public/dokumentasi/rapat-kelompok.webp` (1588x1037, 97 KB) | Tangkapan layar rapat daring kelompok |
| Gambar 2 | `public/dokumentasi/dashboard-ringkasan.png` (1827x942, 121 KB) | Tab Ringkasan dashboard dengan dataset final |
| Tautan | Google Spreadsheet data hasil cleaning | Tombol "Lihat data hasil cleaning", dibuka di tab baru |

Intro section diganti: "Rapat kelompok, tampilan dashboard, dan data hasil pembersihan."

**File**
- Baru: dua gambar di `public/dokumentasi/`
- Diubah: `src/data/konten.js` (`teksDokumentasi.intro`, `teksDokumentasi.tautan`, `dokumentasi`), `src/components/Dokumentasi.jsx` (render tombol tautan di bawah galeri)

**Alasan dan keputusan**
- PRD bagian 3 menyebut Dokumentasi berisi galeri "dan link terkait", jadi tautan spreadsheet masuk ke sini. Tombol memakai gaya yang sama dengan tombol dashboard di Hasil (`btn-kedua`, ikon keluar).
- Tautan dashboard tidak diulang di Dokumentasi supaya tidak ada tombol dobel (catatan 09).
- Ukuran gambar sudah kecil, jadi tidak dikompres ulang. Gambar tetap `loading="lazy"`.
- Foto anggota tampil di gambar rapat. Ini menjawab pertanyaan terbuka PRD ("foto anggota boleh ditampilkan?") sesuai bahan yang diberikan Wildan.

**Cara cek**
```bash
npm run build
```
Build sukses. Di 1280x800 kedua gambar termuat (lebar asli 1588 dan 1827 px), tombol tautan `target="_blank"`, tidak ada teks "[Placeholder]" di galeri, tidak ada scroll horizontal.

**Belum dikerjakan**
- Spreadsheet harus bisa dibuka publik ("Siapa saja yang memiliki link"), kalau tidak penilai akan melihat halaman minta akses. Belum dicek.
- Foto proses kerja lain dari Tegar (scraping, cleaning, coding) belum ada.
