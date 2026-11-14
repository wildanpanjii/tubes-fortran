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
  intro: 'Dataset berisi 23.586 artikel: 12.139 berita valid dan 11.447 artikel hoaks.',
  // Grafik pertama juga tampil di jendela hero, jadi taruh grafik paling penting di urutan pertama.
  grafik: [
    {
      src: '/charts/komposisi-dataset.png',
      alt: 'Diagram batang komposisi dataset: 12.139 berita valid (51,5%) dan 11.447 hoaks (48,5%)',
      caption: 'Komposisi dataset: berita valid 12.139 artikel (51,5%), hoaks 11.447 artikel (48,5%).',
    },
    {
      src: '/charts/jenis-hoaks.png',
      alt: 'Diagram batang jenis hoaks: Salah/Hoaks 7.387, Penipuan 1.021, Lainnya 966, Keliru 931, Klarifikasi 931, Menyesatkan 114, Belum Terbukti 67, Satire/Parodi 30',
      caption: 'Jenis hoaks menurut label pemeriksa fakta. Salah/Hoaks 7.387, Penipuan 1.021, Lainnya 966, Keliru 931, Klarifikasi 931, Menyesatkan 114, Belum Terbukti 67, Satire/Parodi 30.',
    },
    {
      src: '/charts/kata-teratas.png',
      alt: 'Dua diagram batang 15 kata teratas. Hoaks: akun, video, facebook, beredar, dibagikan. Berita valid: anak, pemerintah, kesehatan, harga, masyarakat',
      caption: '15 kata teratas pada hoaks dan berita valid. Kata yang dominan di hoaks tapi tidak di berita valid: akun, bantuan, beredar, dibagikan, diklaim, facebook, foto, gratis, media, menampilkan, prabowo, presiden, sosial, unggahan, video.',
    },
  ],
  // Dari tim analyst (Salsabila).
  insight: [
    'Sebagian besar artikel hoaks (64,5%) berlabel Salah/Hoaks, sedangkan label spesifik yang paling banyak adalah Penipuan (8,9%). Ini menunjukkan hoaks tidak hanya menyesatkan informasi, tetapi juga sering dipakai sebagai modus penipuan.',
    'Kata seperti video, foto, dan unggahan dominan di hoaks tapi tidak di berita valid, menunjukkan hoaks banyak beredar dalam bentuk konten visual di media sosial. Muncul juga kata bantuan dan gratis, yang mengarah ke iming-iming bantuan atau hadiah palsu, serta prabowo dan presiden, yang menunjukkan tokoh politik sering dicatut dalam hoaks.',
    'Facebook disebut dalam 28,7% artikel hoaks, jauh di atas platform lain seperti TikTok (4,9%) dan WhatsApp (4,6%).',
  ],
  // URL dashboard Streamlit (dibuka di tab baru); kosong = tombol tidak tampil.
  linkDashboard: 'https://dashboard-tren-penyebaran-berita-hoaks-di-indonesia.streamlit.app/',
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

// Wajib tampil (CLAUDE.md). Isi dari catatan Nadya; tim tetap boleh mengedit kalimatnya.
export const keterbatasan = {
  judul: 'Keterbatasan data',
  intro: 'Hal yang perlu diingat saat membaca hasil analisis dan dashboard.',
  poin: [
    'Tanggal pada semua artikel hoaks kosong. Karena itu grafik tren waktu hanya mewakili berita valid, bukan tren penyebaran hoaks.',
    'Semua artikel hoaks berasal dari satu situs (TurnBackHoax), sedangkan berita valid diambil dari situs lain. Perbedaan kata antara keduanya bisa sebagian dipengaruhi gaya penulisan tiap sumber.',
    'Teks berita valid kemungkinan terpotong di sekitar 100 kata, jadi panjang teks hoaks dan berita valid tidak dibandingkan.',
  ],
}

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
