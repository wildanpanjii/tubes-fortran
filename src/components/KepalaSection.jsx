import { Lencana } from './Ikon'

/** Kepala section: ubin pilar, nama pilar, judul, garis aksen, pengantar. */
export default function KepalaSection({ pilar, label, judul, intro, id }) {
  return (
    <div className="kepala" data-kepala>
      <Lencana pilar={pilar} ukuran="besar" />
      <p className="kepala-label">{label}</p>
      <h2 id={id}>{judul}</h2>
      <span className="aksen-garis" aria-hidden="true" />
      {intro && <p className="kepala-intro">{intro}</p>}
    </div>
  )
}
