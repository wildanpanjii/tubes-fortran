'use client'
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { dokumentasi, teksDokumentasi } from '@/data/konten'
import { aset } from '@/aset'
import KepalaSection from './KepalaSection'
import Ikon from './Ikon'

const gerakBoleh = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

/** Galeri + lightbox pakai <dialog> bawaan browser (F-04).
    Gambar besar "terbang" dari thumbnail yang diklik dan kembali ke sana saat ditutup. */
export default function Dokumentasi() {
  const dialog = useRef(null)
  const besar = useRef(null)
  const asal = useRef(null) // thumbnail yang diklik
  const [aktif, setAktif] = useState(null)

  // Geser + skala gambar besar supaya menempel di posisi thumbnail.
  const keThumbnail = () => {
    const t = asal.current.getBoundingClientRect()
    const b = besar.current.getBoundingClientRect()
    const s = t.width / b.width
    return {
      x: t.left + t.width / 2 - (b.left + b.width / 2),
      y: t.top + t.height / 2 - (b.top + b.height / 2),
      scale: s,
    }
  }

  const buka = (item, e) => {
    asal.current = e.currentTarget.querySelector('img')
    const { naturalWidth: w, naturalHeight: h } = asal.current
    setAktif({ ...item, w, h })
  }

  // Setelah gambar besar ter-render: buka dialog, lalu animasikan dari thumbnail.
  useLayoutEffect(() => {
    if (!aktif) return
    dialog.current.showModal()
    if (!gerakBoleh()) return
    gsap.fromTo(
      besar.current,
      { ...keThumbnail(), opacity: 0.4 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' },
    )
    gsap.fromTo('.lightbox-caption', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.25 })
  }, [aktif])

  const tutup = () => {
    const selesai = () => {
      dialog.current.close()
      gsap.set(besar.current, { clearProps: 'all' })
      setAktif(null)
      asal.current?.closest('button')?.focus()
    }
    if (!gerakBoleh()) return selesai()
    gsap.to(besar.current, { ...keThumbnail(), opacity: 0, duration: 0.4, ease: 'power3.in', onComplete: selesai })
  }

  return (
    <section id="dokumentasi" className="bagian bagian-abu" aria-labelledby="judul-dokumentasi">
      <div className="container">
        <KepalaSection
          id="judul-dokumentasi"
          pilar="dokumentasi"
          label="Dokumentasi"
          judul={teksDokumentasi.judul}
          intro={teksDokumentasi.intro}
        />
        <div className="galeri">
          {dokumentasi.map((d, i) => (
            <figure key={i}>
              <button className="galeri-btn" onClick={(e) => buka(d, e)} aria-label={`Perbesar: ${d.caption}`}>
                <img src={aset(d.src)} alt={d.alt} loading="lazy" />
                <span className="galeri-perbesar"><Ikon nama="perbesar" ukuran={16} /></span>
              </button>
              <figcaption>{d.caption}</figcaption>
            </figure>
          ))}
        </div>
        {teksDokumentasi.tautan?.length > 0 && (
          <div className="actions actions-tengah">
            {teksDokumentasi.tautan.map((t) => (
              <a key={t.href} className="btn btn-kedua" href={t.href} target="_blank" rel="noopener noreferrer">
                {t.label} <Ikon nama="keluar" ukuran={16} />
              </a>
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={dialog}
        id="lightbox"
        aria-label="Tampilan gambar besar"
        onClick={(e) => e.target === dialog.current && tutup()}
        onCancel={(e) => {
          e.preventDefault() // Esc: tutup dengan animasi yang sama
          tutup()
        }}
      >
        <button className="lightbox-tutup" aria-label="Tutup" onClick={tutup}>&times;</button>
        {aktif && (
          <>
            <img ref={besar} src={aset(aktif.src)} alt={aktif.alt} width={aktif.w} height={aktif.h} />
            <p className="lightbox-caption">{aktif.caption}</p>
          </>
        )}
      </dialog>
    </section>
  )
}
