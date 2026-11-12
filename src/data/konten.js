/* Semua isi website ada di file ini. Ganti teks [Placeholder] dan [Nama] dengan bahan asli
   dari tiap divisi (PRD bagian 6). Gambar ditaruh di public/, lalu tulis path-nya di sini
   diawali "/", mis. "/charts/tren-bulanan.png". */

export const proyek = {
  nama: 'Tren Hoaks',
  kelompok: 'Kelompok DSIS',
  acara: 'FORTRAN 2026',
  kampus: 'S1 Informatika Telkom University',
  judul: 'Visualisasi Tren Hoaks di Indonesia',
  deskripsi:
    '[Placeholder] Deskripsi proyek 2 sampai 3 kalimat. Apa yang dianalisis, dari data apa, dan apa yang ingin diketahui pembaca.',
}

export const tentang = {
  latarBelakang: '[Placeholder] Latar belakang dari tim penulis mini paper.',
  tujuan: '[Placeholder] Tujuan proyek.',
  alurKerja: ['Pengumpulan data', 'Pembersihan data', 'Analisis dan visualisasi', 'Penulisan mini paper'],
}

export const hasil = {
  judul: 'Apa yang terlihat dari data hoaks',
  intro: '[Placeholder] Satu kalimat pengantar: data apa yang dipakai dan rentang waktunya.',
  // Grafik pertama juga tampil di jendela hero, jadi taruh grafik paling penting di urutan pertama.
  grafik: [
    { src: '/placeholder.svg', alt: '[Ganti] Deskripsi grafik 1', caption: '[Placeholder] Caption grafik 1.' },
    { src: '/placeholder.svg', alt: '[Ganti] Deskripsi grafik 2', caption: '[Placeholder] Caption grafik 2.' },
    { src: '/placeholder.svg', alt: '[Ganti] Deskripsi grafik 3', caption: '[Placeholder] Caption grafik 3.' },
  ],
  insight: ['[Placeholder] Insight 1.', '[Placeholder] Insight 2.', '[Placeholder] Insight 3.'],
  // P2: isi URL dashboard Streamlit kalau sudah di-deploy; kosong = tombol tidak tampil.
  linkDashboard: '',
}

// Nama file final: NID_NAMA_NO KELOMPOK_TUBES.pdf, taruh di public/paper/.
export const paper = {
  judul: 'Baca laporan lengkapnya',
  intro: '[Placeholder] Satu kalimat tentang isi mini paper.',
  file: '/paper/NID_NAMA_NO KELOMPOK_TUBES.pdf',
}

export const teksDokumentasi = {
  judul: 'Jejak pengerjaan proyek',
  intro: '[Placeholder] Satu kalimat tentang apa saja yang didokumentasikan.',
}

export const dokumentasi = [
  { src: '/placeholder.svg', alt: '[Ganti] Screenshot dashboard', caption: '[Placeholder] Screenshot dashboard' },
  { src: '/placeholder.svg', alt: '[Ganti] Foto kerja tim', caption: '[Placeholder] Foto kerja tim' },
  { src: '/placeholder.svg', alt: '[Ganti] Proses pembersihan data', caption: '[Placeholder] Proses pembersihan data' },
]

export const tim = [
  { nama: '[Nama]', divisi: 'Ketua Kelompok' },
  { nama: 'Fatih', divisi: 'Penulis Mini Paper' },
  { nama: 'Rayyan', divisi: 'Penulis Mini Paper' },
  { nama: 'Ezzar', divisi: 'Penulis Mini Paper' },
  { nama: 'Nabila', divisi: 'Data Cleaner' },
  { nama: 'Tiara', divisi: 'Data Cleaner' },
  { nama: '[Nama]', divisi: 'Insight & Data Analyst' },
  { nama: 'Nadya', divisi: 'Dashboard Developer' },
  { nama: 'Tegar', divisi: 'Dokumentasi' },
  { nama: 'Wir', divisi: 'Website Developer' },
]

export const menu = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#hasil', label: 'Hasil Analisis' },
  { href: '#paper', label: 'Mini Paper' },
  { href: '#dokumentasi', label: 'Dokumentasi' },
  { href: '#tim', label: 'Tim' },
]
