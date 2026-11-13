import { tim } from '@/data/konten'

/** Anggota dikelompokkan per divisi (F-06), urutan divisi mengikuti urutan di konten.js. */
export default function Tim() {
  const divisi = Object.groupBy(tim, (a) => a.divisi)
  return (
    <section id="tim" className="bagian" aria-labelledby="judul-tim">
      <div className="container">
        <div className="panel panel-belah">
          <div className="panel-judul" data-muncul>
            <h2 id="judul-tim">Tim</h2>
            <span className="aksen-garis" aria-hidden="true" />
            <p className="panel-intro">Siapa mengerjakan apa di proyek ini.</p>
          </div>
          <dl className="tim-daftar">
            {Object.entries(divisi).map(([nama, anggota]) => (
              <div key={nama} className="tim-baris">
                <dt>{nama}</dt>
                <dd>{anggota.map((a) => a.nama).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
