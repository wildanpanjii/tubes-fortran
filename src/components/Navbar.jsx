'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { menu, proyek } from '@/data/konten'
import { Logo } from './Ikon'

/** Navbar tetap di atas; jadi hamburger di bawah 860 px (F-02).
    Bar progres baca + penanda section aktif yang bergeser ke menu yang sedang dibaca. */
export default function Navbar() {
  const [buka, setBuka] = useState(false)
  const [aktif, setAktif] = useState(null)
  const [penanda, setPenanda] = useState(null)
  const nav = useRef(null)
  const progres = useRef(null)

  // Progres baca: lebar bar = posisi scroll. Informasi, bukan hiasan, jadi tetap jalan saat reduced motion.
  useEffect(() => {
    let raf = 0
    const ukur = () => {
      raf = 0
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      progres.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(ukur) }
    ukur()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])

  // Section yang sedang dibaca = yang melewati garis 45% tinggi layar.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entri) => entri.forEach((e) => e.isIntersecting && setAktif(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  // Posisi penanda di bawah link aktif (hanya menu mendatar di layar lebar).
  useLayoutEffect(() => {
    const hitung = () => {
      const link = aktif && nav.current?.querySelector(`a[href="${aktif}"]:not(.btn)`)
      if (!link || getComputedStyle(nav.current).flexDirection === 'column') return setPenanda(null)
      setPenanda({ x: link.offsetLeft, w: link.offsetWidth })
    }
    hitung()
    addEventListener('resize', hitung)
    return () => removeEventListener('resize', hitung)
  }, [aktif])

  return (
    <header className="navbar">
      <div className="container">
      <div className="nav-inner">
        <a className="brand" href="#home">
          <Logo />
          <span>{proyek.nama}</span>
        </a>
        <button
          className="nav-toggle"
          aria-expanded={buka}
          aria-controls="nav-menu"
          aria-label={buka ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setBuka(!buka)}
        >
          <span /><span /><span />
        </button>
        <nav ref={nav} id="nav-menu" className={buka ? 'nav-menu open' : 'nav-menu'} aria-label="Navigasi utama">
          <span
            className="nav-penanda"
            aria-hidden="true"
            style={penanda ? { transform: `translateX(${penanda.x}px)`, width: penanda.w, opacity: 1 } : { opacity: 0 }}
          />
          {menu.map((m) => (
            <a
              key={m.href}
              href={m.href}
              aria-current={aktif === m.href ? 'location' : undefined}
              onClick={() => setBuka(false)}
            >
              {m.label}
            </a>
          ))}
          <a className="btn btn-utama nav-cta" href="#paper" onClick={() => setBuka(false)}>Baca Mini Paper</a>
        </nav>
        <span className="progres" aria-hidden="true"><span ref={progres} /></span>
      </div>
      </div>
    </header>
  )
}
