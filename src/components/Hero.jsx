import { proyek, hasil } from '@/data/konten'
import { aset } from '@/aset'
import { Lencana } from './Ikon'

const pilar = [
  { id: 'hasil', href: '#hasil', label: 'Hasil Analisis' },
  { id: 'paper', href: '#paper', label: 'Mini Paper' },
  { id: 'dokumentasi', href: '#dokumentasi', label: 'Dokumentasi' },
]

/** Home: judul, deskripsi, dua tombol aksi (F-01), jendela berisi grafik pertama.
    data-hero* dipakai Animasi.jsx untuk urutan pembuka. */
export default function Hero() {
  const grafik = hasil.grafik[0]
  return (
    <section id="home" className="hero" aria-labelledby="judul-proyek">
      <div className="hero-sorot" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-teks">
          <p className="hero-label" data-hero>Proyek {proyek.kelompok}, {proyek.acara}</p>
          <h1 id="judul-proyek" data-hero-judul>{proyek.judul}</h1>
          <span className="aksen-garis" aria-hidden="true" data-hero />
          <p className="lead" data-hero>{proyek.deskripsi}</p>
          <div className="actions" data-hero>
            <a className="btn btn-utama" href="#paper">Baca Mini Paper</a>
            <a className="btn btn-kedua" href="#hasil">Lihat Hasil Analisis</a>
          </div>
          <ul className="pilar" data-hero-pilar>
            {pilar.map((p) => (
              <li key={p.id} data-hero>
                <a href={p.href}>
                  <Lencana pilar={p.id} ukuran="sedang" />
                  <span>{p.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-wadah" data-hero-jendela-wadah>
          <figure className="jendela hero-jendela" data-hero-jendela>
            <div className="jendela-bar">
              <span className="jendela-tab">Hasil Analisis</span>
              <span className="jendela-tab jendela-tab-redup">Grafik 1 dari {hasil.grafik.length}</span>
            </div>
            <img src={aset(grafik.src)} alt={grafik.alt} width="1200" height="675" />
            <figcaption>{grafik.caption}</figcaption>
          </figure>
        </div>
      </div>

      {/* Ombak di dasar hero; lapisan depan sewarna latar halaman supaya menyambung ke section berikutnya. */}
      <svg className="ombak" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="ombak-1" d="M0 70C220 20 420 10 640 50s420 80 800-20v100H0z" />
        <path className="ombak-2" d="M0 100c260-50 520-60 760-20s440 50 680-10v90H0z" />
        <path className="ombak-3" d="M0 130c300-30 560-30 820-5s420 25 620-5v40H0z" />
      </svg>
    </section>
  )
}
