import { keterbatasan } from '@/data/konten'

/** Keterbatasan data (wajib tampil jujur). Panel bertumpuk, bukan terbelah:
    kata "Keterbatasan" terlalu lebar untuk kolom kiri panel terbelah. */
export default function Keterbatasan() {
  return (
    <section id="keterbatasan" className="bagian" aria-labelledby="judul-keterbatasan">
      <div className="container">
        <div className="panel">
          <div className="panel-judul" data-muncul>
            <h2 id="judul-keterbatasan">{keterbatasan.judul}</h2>
            <span className="aksen-garis" aria-hidden="true" />
            <p className="panel-intro">{keterbatasan.intro}</p>
          </div>
          <ol className="keterbatasan-daftar" data-muncul>
            {keterbatasan.poin.map((t, i) => <li key={i}>{t}</li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}
