import { hasil } from '@/data/konten'
import { aset } from '@/aset'
import KepalaSection from './KepalaSection'
import Ikon from './Ikon'

/** Grafik statis + poin insight (F-05); tombol dashboard Streamlit opsional (F-09). */
export default function Hasil() {
  return (
    <section id="hasil" className="bagian bagian-abu" aria-labelledby="judul-hasil">
      <div className="container">
        <KepalaSection id="judul-hasil" pilar="hasil" label="Hasil Analisis" judul={hasil.judul} intro={hasil.intro} />

        <div className="grafik-grid">
          {hasil.grafik.map((g, i) => (
            <figure key={i} className="jendela" data-miring>
              <div className="jendela-bar">
                <span className="jendela-tab">Grafik {i + 1}</span>
              </div>
              <div className="jendela-gambar">
                <img src={aset(g.src)} alt={g.alt} loading="lazy" width="1200" height="675" />
                <span className="kilau" aria-hidden="true" />
              </div>
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="insight">
          <h3>Poin insight</h3>
          <ul>
            {hasil.insight.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>

        {hasil.linkDashboard && (
          <div className="actions actions-tengah">
            <a className="btn btn-kedua" href={hasil.linkDashboard} target="_blank" rel="noopener noreferrer">
              Buka dashboard interaktif <Ikon nama="keluar" ukuran={16} />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
