# Hapus tombol dobel di navbar

**Waktu:** 2026-11-14

**Apa yang diubah**
Tombol "Baca Mini Paper" di navbar dihapus. Menu "Mini Paper" tepat di sebelahnya menuju tempat yang sama (`#paper`), jadi dua tombol untuk satu tujuan hanya membingungkan. Navbar sekarang berisi logo dan lima menu: Tentang, Hasil Analisis, Mini Paper, Dokumentasi, Tim.

**File**
- Diubah: `src/components/Navbar.jsx` (tautan `.nav-cta`), `src/app/globals.css` (gaya `.nav-cta` desktop dan HP)

**Alasan dan keputusan**
- Permintaan Wildan: rombak UI supaya nyaman, dan buang tombol yang tumpang tindih dengan tombol lain.
- Hasil audit tombol di seluruh halaman:

  | Tombol | Keputusan | Alasan |
  | --- | --- | --- |
  | "Baca Mini Paper" di navbar | Dihapus | Sama dengan menu "Mini Paper" |
  | "Unduh PDF" dan "Buka di tab baru" di Mini Paper | Tetap | Fungsinya beda; cadangan wajib kalau PDF tertanam gagal di HP (PRD F-03) |
  | "Buka dashboard interaktif" di Hasil | Tetap | Satu-satunya jalan ke dashboard |
  | Logo navbar ke `#home` | Tetap | Pola umum, tidak ada menu Home lain |
  | Tombol dan ubin di hero | Sudah dihapus | Catatan 08 |

- Warna sempat dicoba dalam tiga pilihan palet (Biru kalem, Kertas hangat, Hijau teduh) lewat CSS sementara di browser. Wildan memilih warna tetap seperti sekarang, jadi tidak ada perubahan palet.

**Cara cek**
```bash
npm run build
```
Build sukses. Dicek di 1280x800 (navbar lima menu, tanpa tombol) dan 360x740 (menu hamburger terbuka berisi lima link, tanpa scroll horizontal).

**Cadangan**
Kode sebelum perubahan ini: `D:\Frontend-Tubes28-Fortran\cadangan\sebelum-rombak-nyaman.tar` (di luar repo).
