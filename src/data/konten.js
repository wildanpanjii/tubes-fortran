/* Semua isi website ada di file ini. Ganti teks [Placeholder] dan [Nama] dengan bahan asli
   dari tiap divisi (PRD bagian 6). Gambar ditaruh di public/, lalu tulis path-nya di sini
   diawali "/", mis. "/charts/tren-bulanan.png". */

export const proyek = {
  nama: 'Kelompok 28', // nama di navbar dan footer, di samping logo XXVIII
  kelompok: 'Kelompok 28',
  acara: 'FORTRAN 2026',
  kampus: 'S1 Informatika Telkom University',
  // Harus sama persis dengan judul paper (keputusan tim, 2026-11-14).
  judul: 'Visualisasi Tren Penyebaran Berita Hoaks di Indonesia Berbasis Dashboard Interaktif',
  deskripsi:
    'Proyek ini menganalisis tren bulanan, jenis hoaks, kata dominan, dan platform digital yang paling sering dikaitkan dengan hoaks, lalu menyajikannya dalam dashboard web interaktif. Data yang diolah berupa 23.586 artikel bersih dari dataset Deteksi Berita Hoaks Indo, dengan tanggal terbit hoaks diambil langsung dari TurnBackHoax.',
}

export const tentang = {
  // Teks Tentang diringkas dari mini paper (bab Pendahuluan dan Metodologi), tanpa nomor rujukan.
  latarBelakang: 'Penyebaran berita bohong (hoaks) di Indonesia masih menjadi persoalan serius yang terus berulang. Penelitian terdahulu umumnya hanya berfokus pada akurasi model klasifikasi teks tanpa mengkaji dinamika penyebarannya dari waktu ke waktu, sehingga belum tersedia gambaran tren penyebaran hoaks terkini secara visual yang mudah diakses masyarakat.',
  tujuan: 'Menganalisis tren bulanan artikel hoaks periode Februari 2024 sampai April 2026, mengidentifikasi jenis hoaks berdasarkan label pemeriksa fakta, membandingkan kata dominan pada hoaks dan berita valid, mengidentifikasi platform digital yang paling sering disebut, serta membangun dashboard interaktif yang terbuka untuk publik.',
  // Sama dengan Gambar 1 (Diagram Alur Metodologi) di mini paper.
  alurKerja: ['Pengumpulan dataset', 'Pembersihan data', 'Ekstraksi tanggal terbit', 'Analisis dan visualisasi', 'Pengembangan dashboard'],
}

export const hasil = {
  judul: 'Apa yang terlihat dari data hoaks',
  intro: 'Dataset berisi 23.586 artikel: 12.139 berita valid dan 11.447 artikel hoaks. Tren hoaks mencakup Februari 2024 sampai April 2026.',
  // Grafik pertama juga tampil di jendela hero, jadi taruh grafik paling penting di urutan pertama.
  grafik: [
    {
      src: '/charts/tren-hoaks.png',
      alt: 'Grafik garis jumlah artikel hoaks per bulan dari Februari 2024 sampai April 2026. Puncak 617 artikel pada September 2024, garis rata-rata 417 artikel per bulan, titik terendah sekitar 230 artikel pada awal 2026',
      caption: 'Tren jumlah artikel hoaks per bulan, Februari 2024 sampai April 2026 (11.251 artikel bertanggal). Puncak September 2024 dengan 617 artikel, rata-rata 417 artikel per bulan.',
    },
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
    'Rata-rata jumlah artikel hoaks sekitar 417 artikel per bulan, dengan puncak pada September 2024 sebanyak 617 artikel. Setelah itu jumlahnya cenderung menurun hingga kisaran 250 artikel pada April 2026, meskipun sempat naik lagi pada pertengahan 2025.',
    'Sebagian besar artikel hoaks (64,5%) berlabel Salah/Hoaks, sedangkan label spesifik yang paling banyak adalah Penipuan (8,9%). Ini menunjukkan hoaks tidak hanya menyesatkan informasi, tetapi juga sering dipakai sebagai modus penipuan.',
    'Kata seperti video, foto, dan unggahan dominan di hoaks tapi tidak di berita valid, menunjukkan hoaks banyak beredar dalam bentuk konten visual di media sosial. Muncul juga kata bantuan dan gratis, yang mengarah ke iming-iming bantuan atau hadiah palsu, serta prabowo dan presiden, yang menunjukkan tokoh politik sering dicatut dalam hoaks.',
    'Facebook disebut dalam 28,7% artikel hoaks, jauh di atas platform lain seperti TikTok (4,9%) dan WhatsApp (4,6%).',
  ],
  // URL dashboard Streamlit (dibuka di tab baru); kosong = tombol tidak tampil.
  linkDashboard: 'https://dashboard-tren-penyebaran-berita-hoaks-di-indonesia.streamlit.app/',
}

// PDF mini paper di public/paper/. Nama NID_NAMA_NO KELOMPOK_TUBES hanya untuk file yang dikumpulkan ke panitia.
export const paper = {
  judul: 'Baca laporan lengkapnya',
  intro: 'Metode, hasil, dan pembahasan lengkap proyek ini dalam format jurnal.',
  file: '/paper/Jurnal-Visualisasi-Tren-Penyebaran-Berita-Hoaks-FORTRAN.pdf',
}

export const teksDokumentasi = {
  judul: 'Jejak pengerjaan proyek',
  intro: 'Rapat kelompok, tampilan dashboard, dan data hasil pembersihan.',
  // Tautan bukti kerja di bawah galeri; dibuka di tab baru.
  tautan: [
    {
      label: 'Lihat data hasil cleaning',
      href: 'https://docs.google.com/spreadsheets/d/1QMQ5xNRGI_ioWppltLrhi6fUgrtSuRSZPkmDZmY9fnY/edit?gid=0#gid=0',
    },
  ],
}

export const dokumentasi = [
  {
    src: '/dokumentasi/rapat-kelompok.webp',
    alt: 'Tangkapan layar rapat daring Kelompok 28: tiga belas peserta dalam panggilan video, satu layar membagikan dokumen',
    caption: 'Rapat daring Kelompok 28.',
  },
  {
    src: '/dokumentasi/dashboard-ringkasan.png',
    alt: 'Tab Ringkasan dashboard: total 23.586 artikel, 11.447 hoaks, 12.139 berita valid, grafik proporsi label, sebaran jumlah kata, sumber artikel, dan jenis hoaks',
    caption: 'Tab Ringkasan dashboard interaktif dengan dataset final: proporsi label, sebaran jumlah kata, sumber artikel, dan jenis hoaks.',
  },
]

// Wajib tampil (CLAUDE.md). Isi dari usulan tim setelah dataset final (2026-11-14).
export const keterbatasan = {
  judul: 'Keterbatasan data',
  intro: 'Hal yang perlu diingat saat membaca hasil analisis dan dashboard.',
  poin: [
    'Tanggal hoaks diambil ulang dari halaman TurnBackHoax dan berhasil untuk 98,6% artikel. 160 artikel tanpa tanggal dan 36 artikel bertanggal di luar Februari 2024 sampai April 2026 tidak masuk grafik tren.',
    'Sekitar 70% berita valid tidak memiliki tanggal, sehingga tren hanya dianalisis untuk hoaks dan tidak dibandingkan dengan berita valid.',
    'Teks berita valid dipotong maksimal 900 karakter, sehingga perbandingan panjang teks hoaks vs berita valid tidak dapat disimpulkan.',
    'Dataset disusun seimbang (sekitar 50% hoaks, 50% valid), sehingga proporsinya tidak mencerminkan kondisi nyata.',
    'Tren menggambarkan jumlah hoaks yang diperiksa TurnBackHoax, bukan seluruh hoaks yang beredar di Indonesia.',
  ],
}

// Urutan divisi mengikuti daftar dari tim (2026-11-14). Tim.jsx mengelompokkan per divisi.
export const tim = [
  { nama: 'Naufal Rofif Jauhari', divisi: 'Data Collector' },
  { nama: 'Nabila Hanif Nurfitriya', divisi: 'Data Cleaner' },
  { nama: 'Tiara Shaila Callysta', divisi: 'Data Cleaner' },
  { nama: 'Nadya Aliyya Azahra', divisi: 'Dashboard Developer' },
  { nama: 'Salsabila Ramadhina Danisti', divisi: 'Insight & Data Analyst' },
  { nama: 'Muhammad Fadhil', divisi: 'Insight & Data Analyst' },
  { nama: 'Fatih Akram Wicaksono', divisi: 'Penulis Mini Paper' },
  { nama: 'Rayyan Nakhlah Prayata', divisi: 'Penulis Mini Paper' },
  { nama: 'Ezzar Kaysan Gumilar', divisi: 'Penulis Mini Paper' },
  { nama: 'Wildan Panji Maulana', divisi: 'Website Developer' },
  { nama: 'Tegar Sauma Ramdan Kurnia', divisi: 'Dokumentasi & Bukti Pendukung' },
]

export const menu = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#hasil', label: 'Hasil Analisis' },
  { href: '#paper', label: 'Mini Paper' },
  { href: '#dokumentasi', label: 'Dokumentasi' },
  { href: '#tim', label: 'Tim' },
]
