import { tentang } from '@/data/konten'

/** Panel terbelah seperti kartu palet: judul + garis aksen di kiri, pemisah tegak, isi di kanan. */
export default function Tentang() {
  return (
    <section id="tentang" className="bagian" aria-labelledby="judul-tentang">
      <div className="container">
        <div className="panel panel-belah">
          <div className="panel-judul" data-muncul>
            <h2 id="judul-tentang">Tentang proyek</h2>
            <span className="aksen-garis" aria-hidden="true" />
          </div>
          <div className="tentang-isi">
            <div className="tentang-teks">
              <div data-muncul>
                <h3>Latar belakang</h3>
                <p>{tentang.latarBelakang}</p>
              </div>
              <div data-muncul>
                <h3>Tujuan</h3>
                <p>{tentang.tujuan}</p>
              </div>
            </div>
            <div className="alur" data-alur>
              <h3>Alur kerja</h3>
              {/* Urutan memang berurutan, jadi diberi nomor. Garis terisi mengikuti scroll (Animasi.jsx). */}
              <div className="alur-daftar">
                <span className="alur-jalur" aria-hidden="true"><span className="alur-isi" /></span>
                <ol>
                  {tentang.alurKerja.map((l) => <li key={l}>{l}</li>)}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
