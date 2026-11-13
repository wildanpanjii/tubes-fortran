# PRD: Website Hasil Proyek Visualisasi Tren Hoaks (FORTRAN 2026)

Terakhir diperbarui: 12 November 2026
Penanggung jawab: Website Developer (Wir)

---

## 1. Ringkasan dan tujuan

Website frontend-only sebagai pengganti event pameran, menampilkan hasil kerja kelompok DSIS: deskripsi proyek, mini paper, hasil analisis hoaks, dan dokumentasi. Deadline pengumpulan **Sabtu, 14 November 2026 pukul 23.59**.

**Tujuan:** pengunjung (penilai dan publik) bisa memahami proyek dan membaca hasilnya dalam satu halaman yang rapi, tanpa login atau install apa pun.

| Perubahan dari panitia | Dampak ke website |
| --- | --- |
| Deadline mundur dari 12 ke 14 Nov 2026, pukul 23.59 | Ada waktu tambahan, tapi isi website bergantung ke hasil divisi lain |
| Event pameran diganti website sederhana | Website jadi bukti utama pelaksanaan, bukan pelengkap |
| Frontend only, tanpa backend dan database | Tidak ada server, form, atau login. Data grafik harus statis (PNG, atau JSON/CSV yang dibaca di browser) |
| Isi wajib: deskripsi di home, mini paper, dokumentasi hasil kerja | Tiga section ini prioritas utama (P0) |
| Tampilan rapi, mudah dibaca, informatif, hanya untuk melihat hasil | Fokus ke keterbacaan, bukan fitur rumit |
| Opsi tambahan diperbolehkan | Boleh tambah grafik interaktif atau dashboard, selama tidak mengganggu kewajiban utama |
| PPT presentasi tidak diperlukan | Tidak ada slide yang perlu ditampilkan di website |
| Mini paper 4–6 halaman tetap dikumpulkan, format file NID_NAMA_NO KELOMPOK_TUBES | Website menyediakan paper yang bisa dilihat dan diunduh, sebagai tambahan dari file yang dikumpulkan |
| AI boleh sebagai alat bantu, dilarang copy-paste | Semua teks di website ditulis atau diedit ulang oleh tim sendiri |

---

## 2. Scope

| Kategori | Item |
| --- | --- |
| **Wajib (P0)** | Home dengan deskripsi proyek; mini paper (lihat dan unduh); dokumentasi hasil kerja; tampilan rapi dan responsif |
| **Seharusnya ada (P1)** | Section hasil analisis berisi grafik statis dan poin insight; section tim dan pembagian divisi; navigasi antar-section |
| **Opsional (P2)** | Grafik interaktif yang dibaca dari file JSON/CSV statis; tombol ke dashboard Streamlit yang di-deploy terpisah; dark mode; animasi halus saat scroll |
| **Di luar scope** | Backend, database, login, form kirim data, dashboard Streamlit yang di-host di website itu sendiri (butuh server Python, melanggar aturan frontend-only), upload PPT |

---

## 3. Flow pengguna dan struktur halaman

Satu halaman (single page) dengan navigasi anchor, supaya ringan dan gampang di-hosting. Urutan section mengikuti alur baca penilai:

1. Buka website, langsung melihat judul proyek dan deskripsi singkat (Home).
2. Baca latar belakang dan tujuan proyek (Tentang).
3. Lihat hasil analisis tren hoaks lewat grafik dan poin insight (Hasil Analisis).
4. Baca atau unduh mini paper (Mini Paper).
5. Lihat bukti pengerjaan berupa screenshot dan foto kerja (Dokumentasi).
6. Lihat siapa mengerjakan apa (Tim).

| Section | Anchor | Prioritas | Isi utama |
| --- | --- | --- | --- |
| Navbar | tetap di atas | P0 | Nama proyek dan link ke tiap section; jadi menu hamburger di layar kecil |
| Home | `#home` | P0 | Judul, deskripsi 2–3 kalimat, tombol ke Mini Paper dan Hasil Analisis |
| Tentang | `#tentang` | P1 | Latar belakang, tujuan, dan alur kerja singkat |
| Hasil Analisis | `#hasil` | P1 | 3–4 grafik statis dengan caption dan poin insight; opsional tombol ke dashboard |
| Mini Paper | `#paper` | P0 | Tampilan PDF tertanam dan tombol unduh |
| Dokumentasi | `#dokumentasi` | P0 | Galeri screenshot dashboard, foto kerja, dan link terkait |
| Tim | `#tim` | P1 | Daftar anggota dan divisinya |
| Footer | tetap di bawah | P0 | Nama kelompok, FORTRAN 2026, S1 Informatika Telkom University |

---

## 4. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| F-01 | Home menampilkan judul proyek, deskripsi singkat, dan dua tombol aksi (ke Mini Paper dan ke Hasil Analisis) | P0 |
| F-02 | Navbar tetap terlihat saat scroll, link menggulung halus ke section yang dituju, dan jadi menu hamburger di layar kecil | P0 |
| F-03 | Mini Paper menampilkan PDF di halaman lewat `<iframe>`/`<embed>`, dengan tombol unduh dan link buka di tab baru sebagai cadangan kalau tampilan tertanam gagal (misalnya di HP) | P0 |
| F-04 | Dokumentasi menampilkan galeri gambar dengan caption; klik gambar membuka tampilan besar (lightbox) | P0 |
| F-05 | Hasil Analisis menampilkan grafik statis (PNG/SVG) dengan caption dan poin insight di bawahnya | P1 |
| F-06 | Tim menampilkan nama anggota dan divisinya dalam bentuk kartu atau tabel | P1 |
| F-07 | Semua gambar punya teks alternatif (`alt`) dan ukuran file sudah dikompres | P1 |
| F-08 | Grafik interaktif yang membaca data dari file JSON/CSV statis (misalnya Plotly.js atau Chart.js) | P2 |
| F-09 | Tombol link keluar ke dashboard Streamlit yang di-deploy terpisah, dibuka di tab baru | P2 |
| F-10 | Pilihan tema gelap/terang | P2 |

Catatan F-08 dan F-09: tetap masuk kategori frontend only karena data sudah disiapkan sebagai file statis dan diolah di browser. Dashboard Streamlit sendiri butuh server, jadi cuma boleh ditaut, tidak ditanam.

---

## 5. Kebutuhan non-fungsional dan tech stack

> Catatan 12 Nov 2026: stack diganti dari HTML/CSS/JS murni ke Next.js dengan static export (`output: 'export'`). Hasil build tetap HTML statis tanpa server. Lihat `docs/website-docs/01-inisialisasi-nextjs.md`.

| Aspek | Ketentuan |
| --- | --- |
| Tech stack | HTML, CSS, dan JavaScript murni, tanpa build step dan tanpa framework. Library lewat CDN hanya untuk fitur P2 |
| Responsif | Rapi di 360 px (HP), 768 px (tablet), dan 1024 px ke atas (laptop) |
| Performa | Ukuran awal halaman di bawah 3 MB; gambar dikompres (WebP/PNG), `loading="lazy"`; PDF baru dimuat saat section Mini Paper terlihat |
| Aksesibilitas | Kontras teks cukup, urutan heading benar, `alt` di setiap gambar, bisa dinavigasi pakai keyboard |
| Browser | Chrome, Edge, Firefox, dan Safari versi terbaru |
| Bahasa | Indonesia |
| Hosting | GitHub Pages atau Netlify (gratis, URL publik) |
| Backend / database | Tidak ada. Tidak ada request ke server milik sendiri |

---

## 6. Konten yang dibutuhkan dari tiap divisi

Website cuma bisa selesai kalau bahan dari divisi lain datang tepat waktu. Kerangka dibangun duluan pakai placeholder, lalu diganti isi asli.

| Konten | PIC | Format | Dibutuhkan paling lambat |
| --- | --- | --- | --- |
| Daftar anggota dan divisi | Ketua kelompok | Teks | 12 Nov |
| Teks deskripsi proyek, latar belakang, tujuan | Penulis mini paper (Fatih, Rayyan, Ezzar) | Teks / `.md` | 13 Nov pagi |
| Grafik statis hasil analisis (3–4 buah) | Insight & Data Analyst (nama belum terisi) | PNG lebar minimal 1200 px, atau SVG | 13 Nov siang |
| Poin insight (3–5 poin) | Insight & Data Analyst | Teks | 13 Nov siang |
| Screenshot dashboard | Nadya (Dashboard Developer) | PNG | 13 Nov |
| Foto kerja dan bukti dokumentasi | Tegar (Dokumentasi) | JPG/PNG | 13 Nov |
| Link dashboard Streamlit (opsional) | Nadya | URL | 13 Nov |
| Data grafik interaktif (opsional) | Data Cleaner (Nabila, Tiara) atau Analyst | `.json` / `.csv` | 13 Nov |
| Mini paper final | Penulis mini paper | PDF, nama file NID_NAMA_NO KELOMPOK_TUBES | 13 Nov malam (versi final 14 Nov) |

---

## 7. Timeline, acceptance criteria, risiko

### Timeline

| Tanggal | Target |
| --- | --- |
| 12 Nov | Kerangka website jadi (semua section, navbar, responsif) dengan konten placeholder |
| 13 Nov | Konten asli masuk, tes tampilan di HP dan laptop, deploy percobaan |
| 14 Nov | Cek akhir, deploy final, link dan file dikumpulkan siang hari (batas 23.59) |

### Acceptance criteria

- [ ] Home menampilkan deskripsi proyek
- [ ] Mini paper bisa dilihat di halaman dan diunduh
- [ ] Dokumentasi hasil kerja tampil (screenshot dan foto)
- [ ] Tidak ada backend, database, atau form pengiriman data
- [ ] Tidak ada gambar atau link yang rusak
- [ ] Tampilan rapi di lebar 360 px dan di laptop
- [ ] Website bisa dibuka lewat URL publik
- [ ] Semua teks ditulis atau diedit ulang oleh tim, bukan salinan langsung dari AI

### Risiko

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Konten dari divisi lain telat | Website kosong di hari terakhir | Kerangka dibangun duluan pakai placeholder; tetapkan batas bahan 13 Nov |
| Slot Insight & Data Analyst belum ada orangnya | Grafik dan poin insight tidak ada | Cari orangnya sekarang, atau tim data cleaner merangkap |
| PDF tertanam tidak tampil di HP | Penilai tidak bisa baca paper | Sediakan tombol unduh dan link buka di tab baru |
| Gambar terlalu besar | Website lambat dibuka | Kompres gambar dan pakai lazy loading |
| Dashboard Streamlit tidak bisa ditanam | Fitur interaktif gagal | Cukup tampilkan grafik statis; dashboard hanya ditaut kalau di-deploy |

### Open questions

- Website dikumpulkan sebagai link atau file zip? Perlu konfirmasi ke panitia.
- Siapa yang mengisi dua slot Insight & Data Analyst?
- Dashboard Streamlit mau di-deploy ke Streamlit Community Cloud atau cukup screenshot?
- Foto anggota boleh ditampilkan di website, atau cukup nama dan divisi?
