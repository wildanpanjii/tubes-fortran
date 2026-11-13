# Animasi interaktif dan ukuran responsif di semua layar

**Waktu:** 2026-11-12

**Apa yang diubah**
Menambah animasi interaktif dengan GSAP 3.15 (ScrollTrigger, SplitText, ScrambleText; semua plugin GSAP gratis sejak 3.13) dan merapikan ukuran untuk HP, HP landscape, tablet, laptop pendek, dan monitor besar.

Animasi (semua di `src/components/Animasi.jsx`, kecuali yang disebut lain):

| Bagian | Animasi |
| --- | --- |
| Hero | Judul naik per kata dari balik garis (SplitText mask), teks dan tombol menyusul, lencana pilar berputar masuk, jendela grafik masuk dari posisi miring 3D |
| Hero, kursor | Grid latar menebal di sekitar kursor (sorot), jendela grafik miring mengikuti kursor |
| Hero, scroll | Jendela grafik naik lebih lambat dan merebah (parallax) |
| Navbar (`Navbar.jsx`) | Bar progres baca tiga warna; garis penanda bergeser ke menu section yang sedang dibaca; ikon hamburger berubah jadi silang; menu HP terbuka dengan efek tirai |
| Logo | Tiga batang bergoyang seperti equalizer saat disorot |
| Kepala section | Lencana memantul masuk, judul naik per kata |
| Tentang | Garis alur kerja terisi mengikuti scroll, nomor langkah menyala satu per satu |
| Hasil | Grafik dibuka seperti tirai (clip-path), gambar zoom pelan saat scroll, jendela miring + kilau mengikuti kursor |
| Paper | Jendela PDF membesar saat masuk layar |
| Dokumentasi (`Dokumentasi.jsx`) | Foto berjatuhan acak ke tempatnya; lightbox terbang dari thumbnail dan kembali ke thumbnail saat ditutup (klik luar, tombol, atau Esc) |
| Tim | Baris masuk dari kiri, nama diacak lalu terbaca (ScrambleText) |
| Tombol | Efek magnet mengikuti kursor |

Ukuran responsif (`src/app/globals.css`):
- Hero memenuhi layar pertama di laptop/desktop (`100svh`); ukuran judul ikut lebar dan tinggi layar supaya pas di 1366x768.
- HP landscape (tinggi di bawah 500 px): navbar dan jarak antarsection dirapatkan.
- Monitor 1920 px ke atas: ukuran dasar huruf naik 112,5%, 2400 px ke atas 125%, lebar konten ikut membesar.
- HP di bawah 420 px: tombol hero selebar layar.
- Tinggi PDF `clamp(420px, 78svh, 920px)`, lightbox memakai `svh`, safe area untuk HP berponi.

**File**
- Baru: `src/components/Animasi.jsx`
- Diubah: `Navbar.jsx`, `Hero.jsx`, `KepalaSection.jsx`, `Tentang.jsx`, `Hasil.jsx`, `Dokumentasi.jsx`, `Tim.jsx`, `src/app/page.jsx`, `src/app/layout.jsx`, `src/app/globals.css`
- Dependensi baru: `gsap`, `@gsap/react`

**Alasan dan keputusan**
- Semua animasi di satu file dan menempel lewat atribut `data-*`, jadi komponen section tetap komponen server dan isi tetap diatur dari `konten.js`.
- Aksesibilitas: dengan `prefers-reduced-motion: reduce` semua animasi mati dan konten langsung tampil; garis alur kerja tampil penuh. Efek kursor (miring, magnet, sorot) hanya di perangkat dengan mouse. Bar progres tetap jalan karena memberi informasi.
- Supaya hero tidak berkedip sebelum animasi, `layout.jsx` menyembunyikan isi hero sebelum JS jalan; kalau JS gagal, isi tetap muncul setelah 3 detik.
- Baris Tim masuk dari kiri, bukan kanan: geseran ke kanan sempat membuat halaman melebar 8 sampai 24 px di HP.
- `onSplit` SplitText mengembalikan tween kata saja, bukan timeline; kalau timeline yang dikembalikan, animasi lain ikut terbatalkan saat font selesai dimuat (lencana sempat hilang).

**Cara cek**
```bash
npm run dev
```
Sudah dicek lewat Chrome headless di 320x568, 390x844, 844x390, 768x1024, 1024x768, 1366x768, 1920x1080, dan 2560x1440: tidak ada scroll horizontal, tidak ada error JS, semua elemen tampil setelah di-scroll. Juga dicek dengan reduced motion, menu hamburger, dan lightbox (buka, Esc, fokus kembali ke thumbnail).

**Cadangan**
Kode sebelum animasi: `D:\Frontend-Tubes28-Fortran\cadangan\sebelum-animasi.tar` (di luar repo).

**Belum dikerjakan**
- Belum dicek di Safari dan Firefox, juga belum di HP sungguhan.
- Dark mode (P2).
