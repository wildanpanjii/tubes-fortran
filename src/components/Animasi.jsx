'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin)

const EASE = 'power3.out'

/** Semua animasi halaman di satu tempat. Elemen ditandai lewat data-* di komponen section.
    Tanpa JS atau dengan prefers-reduced-motion, semua konten langsung tampil apa adanya. */
export default function Animasi() {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add(
      {
        gerak: '(prefers-reduced-motion: no-preference)',
        halus: '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
      },
      (ctx) => {
        const { gerak, halus } = ctx.conditions
        if (!gerak) return
        const lepas = [] // listener yang harus dicabut saat matchMedia berubah

        /* ---------- Hero: satu urutan pembuka ---------- */
        const judul = document.querySelector('[data-hero-judul]')
        gsap.set(judul, { autoAlpha: 1 })
        const tl = gsap.timeline({ defaults: { ease: EASE } })
        SplitText.create(judul, {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          // Kembalikan tween kata saja (bukan timeline): SplitText membatalkan nilai kembalian ini saat memecah ulang.
          onSplit: (s) => {
            const tw = gsap.from(s.words, { yPercent: 110, duration: 0.9, stagger: 0.06, ease: EASE })
            tl.add(tw, 0.1)
            return tw
          },
        })
        tl.fromTo('[data-hero]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.35)
          .fromTo('[data-hero-pilar] .lencana', { scale: 0, rotate: -45 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.1 }, 0.8)
          .fromTo(
            '[data-hero-jendela]',
            { autoAlpha: 0, y: 80, rotateX: 22, rotateY: -14, scale: 0.92 },
            { autoAlpha: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1, duration: 1.4, ease: 'expo.out' },
            0.25,
          )

        // Saat digulir, jendela hero sedikit naik dan merebah (parallax).
        gsap.to('[data-hero-jendela-wadah]', {
          yPercent: -8,
          rotateX: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        })

        /* ---------- Hero: sorot kursor di grid + jendela miring mengikuti kursor ---------- */
        if (halus) {
          const hero = document.querySelector('.hero')
          const jendela = document.querySelector('[data-hero-jendela]')
          // Variabel CSS tidak diberi satuan otomatis oleh GSAP, jadi lewat objek perantara.
          const pos = { x: -9999, y: -9999 }
          const tulis = () => {
            hero.style.setProperty('--mx', `${pos.x}px`)
            hero.style.setProperty('--my', `${pos.y}px`)
          }
          const sorotX = gsap.quickTo(pos, 'x', { duration: 0.6, ease: 'power3', onUpdate: tulis })
          const sorotY = gsap.quickTo(pos, 'y', { duration: 0.6, ease: 'power3', onUpdate: tulis })
          const rx = gsap.quickTo(jendela, 'rotateX', { duration: 0.8, ease: 'power3' })
          const ry = gsap.quickTo(jendela, 'rotateY', { duration: 0.8, ease: 'power3' })
          const gerakHero = (e) => {
            const r = hero.getBoundingClientRect()
            sorotX(e.clientX - r.left)
            sorotY(e.clientY - r.top)
            const nx = (e.clientX - r.left) / r.width - 0.5
            const ny = (e.clientY - r.top) / r.height - 0.5
            ry(nx * 10)
            rx(-ny * 8)
          }
          const keluarHero = () => {
            rx(0); ry(0)
            pos.x = pos.y = -9999
            tulis()
          }
          hero.addEventListener('pointermove', gerakHero)
          hero.addEventListener('pointerleave', keluarHero)
          lepas.push(() => {
            hero.removeEventListener('pointermove', gerakHero)
            hero.removeEventListener('pointerleave', keluarHero)
          })
        }

        /* ---------- Kepala section: lencana memantul, judul naik per kata ---------- */
        gsap.utils.toArray('[data-kepala]').forEach((kepala) => {
          const t = gsap.timeline({
            defaults: { ease: EASE },
            scrollTrigger: { trigger: kepala, start: 'top 80%', once: true },
          })
          t.from(kepala.querySelector('.lencana'), { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(2)' })
            .from(kepala.querySelector('.kepala-label'), { autoAlpha: 0, y: 12, duration: 0.5 }, 0.2)
          SplitText.create(kepala.querySelector('h2'), {
            type: 'lines,words',
            mask: 'lines',
            autoSplit: true,
            onSplit: (s) => {
              const tw = gsap.from(s.words, { yPercent: 110, duration: 0.8, stagger: 0.05, ease: EASE })
              t.add(tw, 0.25)
              return tw
            },
          })
          t.from(kepala.querySelector('.aksen-garis'), { scaleX: 0, duration: 0.7 }, 0.45)
          const intro = kepala.querySelector('.kepala-intro')
          if (intro) t.from(intro, { autoAlpha: 0, y: 16, duration: 0.6 }, 0.5)
        })

        /* ---------- Muncul umum (teks Tentang, judul Tim, insight) ---------- */
        gsap.set('[data-muncul]', { autoAlpha: 0, y: 28 })
        ScrollTrigger.batch('[data-muncul]', {
          start: 'top 88%',
          once: true,
          onEnter: (el) => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.08 }),
        })

        /* ---------- Tentang: garis alur kerja terisi mengikuti scroll ---------- */
        const alur = document.querySelector('[data-alur]')
        if (alur) {
          gsap.fromTo(alur.querySelector('.alur-isi'), { scaleY: 0 }, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: alur, start: 'top 70%', end: 'bottom 55%', scrub: 0.6 },
          })
          alur.querySelectorAll('li').forEach((li) => {
            ScrollTrigger.create({ trigger: li, start: 'top 62%', toggleClass: 'aktif' })
          })
        }

        /* ---------- Hasil: grafik dibuka seperti tirai, gambar zoom pelan ---------- */
        gsap.utils.toArray('.grafik-grid .jendela').forEach((j, i) => {
          gsap.fromTo(
            j,
            { clipPath: 'inset(12% 6% 40% 6% round 28px)', autoAlpha: 0, y: 60 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              delay: (i % 2) * 0.12,
              ease: 'expo.out',
              scrollTrigger: { trigger: j, start: 'top 85%', once: true },
            },
          )
          gsap.fromTo(j.querySelector('img'), { scale: 1.15 }, {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: j, start: 'top bottom', end: 'bottom 40%', scrub: true },
          })
        })
        gsap.from('.insight li', {
          x: -24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: EASE,
          scrollTrigger: { trigger: '.insight', start: 'top 85%', once: true },
        })

        /* ---------- Paper: jendela PDF membesar saat masuk layar ---------- */
        gsap.fromTo('.paper-jendela', { scale: 0.86, y: 40 }, {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.paper-jendela', start: 'top bottom', end: 'top 25%', scrub: 0.5 },
        })

        /* ---------- Dokumentasi: foto berjatuhan acak ke tempatnya ---------- */
        gsap.from('.galeri figure', {
          y: 90,
          rotate: () => gsap.utils.random(-8, 8),
          scale: 0.9,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'back.out(1.4)',
          stagger: { each: 0.1, from: 'random' },
          scrollTrigger: { trigger: '.galeri', start: 'top 80%', once: true },
        })

        /* ---------- Tim: baris masuk, nama diacak lalu terbaca ---------- */
        gsap.utils.toArray('.tim-baris').forEach((baris, i) => {
          const dd = baris.querySelector('dd')
          const asli = dd.textContent
          gsap.timeline({ scrollTrigger: { trigger: baris, start: 'top 90%', once: true } })
            // Masuk dari kiri: geser ke kanan akan melebarkan halaman di HP (luapan horizontal).
            .from(baris, { autoAlpha: 0, x: -32, duration: 0.6, ease: EASE, delay: i * 0.04 })
            .to(dd, { duration: 1.1, scrambleText: { text: asli, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', speed: 0.6, revealDelay: 0.2 } }, '<0.1')
        })

        /* ---------- Interaksi pointer halus: jendela miring dan tombol magnet ---------- */
        if (halus) {
          gsap.utils.toArray('[data-miring]').forEach((el) => {
            gsap.set(el, { transformPerspective: 1000 })
            const rx = gsap.quickTo(el, 'rotateX', { duration: 0.5, ease: 'power3' })
            const ry = gsap.quickTo(el, 'rotateY', { duration: 0.5, ease: 'power3' })
            const kilau = el.querySelector('.kilau')
            const gerak = (e) => {
              const r = el.getBoundingClientRect()
              const nx = (e.clientX - r.left) / r.width
              const ny = (e.clientY - r.top) / r.height
              ry((nx - 0.5) * 8)
              rx(-(ny - 0.5) * 6)
              if (kilau) gsap.set(kilau, { '--kx': `${nx * 100}%`, '--ky': `${ny * 100}%`, opacity: 1 })
            }
            const keluar = () => {
              rx(0); ry(0)
              if (kilau) gsap.to(kilau, { opacity: 0, duration: 0.4 })
            }
            el.addEventListener('pointermove', gerak)
            el.addEventListener('pointerleave', keluar)
            lepas.push(() => {
              el.removeEventListener('pointermove', gerak)
              el.removeEventListener('pointerleave', keluar)
            })
          })

          gsap.utils.toArray('.btn').forEach((btn) => {
            const x = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' })
            const y = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3' })
            const gerak = (e) => {
              const r = btn.getBoundingClientRect()
              x((e.clientX - r.left - r.width / 2) * 0.25)
              y((e.clientY - r.top - r.height / 2) * 0.35)
            }
            const keluar = () => { x(0); y(0) }
            btn.addEventListener('pointermove', gerak)
            btn.addEventListener('pointerleave', keluar)
            lepas.push(() => {
              btn.removeEventListener('pointermove', gerak)
              btn.removeEventListener('pointerleave', keluar)
            })
          })
        }

        return () => lepas.forEach((f) => f())
      },
    )
  })

  return null
}
