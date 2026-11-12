'use client'
import { useEffect, useRef, useState } from 'react'
import { paper } from '@/data/konten'
import { aset } from '@/aset'
import KepalaSection from './KepalaSection'
import Ikon from './Ikon'

/** PDF tertanam + unduh + tab baru (F-03). PDF baru dimuat saat section mendekati layar. */
export default function Paper() {
  const ref = useRef(null)
  const [tampil, setTampil] = useState(false)
  const file = aset(paper.file)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTampil(true)
        obs.disconnect()
      }
    }, { rootMargin: '200px' })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="paper" className="bagian" aria-labelledby="judul-paper">
      <div className="container">
        <KepalaSection id="judul-paper" pilar="paper" label="Mini Paper" judul={paper.judul} intro={paper.intro} />
        <div className="actions actions-tengah">
          <a className="btn btn-utama" href={file} download>
            <Ikon nama="unduh" ukuran={16} /> Unduh PDF
          </a>
          <a className="btn btn-kedua" href={file} target="_blank" rel="noopener noreferrer">
            Buka di tab baru <Ikon nama="keluar" ukuran={16} />
          </a>
        </div>
        <div className="jendela paper-jendela" ref={ref}>
          <div className="jendela-bar">
            <span className="jendela-tab">{paper.file.split('/').pop()}</span>
          </div>
          <div className="paper-isi">
            {tampil && <iframe title="Mini paper" src={file} />}
          </div>
        </div>
        <p className="catatan">PDF tidak tampil di HP? Pakai tombol unduh atau buka di tab baru.</p>
      </div>
    </section>
  )
}
