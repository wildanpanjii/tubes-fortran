import { Lencana } from './Ikon'

/** Kepala section bergaya halaman produk: lencana berwarna, nama pilar, judul, pengantar. */
export default function KepalaSection({ pilar, label, judul, intro, id }) {
  return (
    <div className="kepala" data-kepala>
      <Lencana pilar={pilar} ukuran="besar" />
      <p className={`kepala-label teks-${pilar}`}>{label}</p>
      <h2 id={id}>{judul}</h2>
      {intro && <p className="kepala-intro">{intro}</p>}
    </div>
  )
}
