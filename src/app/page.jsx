import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Tentang from '@/components/Tentang'
import Hasil from '@/components/Hasil'
import Paper from '@/components/Paper'
import Dokumentasi from '@/components/Dokumentasi'
import Keterbatasan from '@/components/Keterbatasan'
import Tim from '@/components/Tim'
import Footer from '@/components/Footer'
import Animasi from '@/components/Animasi'

/** Satu halaman, urutan section mengikuti alur baca penilai (PRD bagian 3). */
export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Lewati ke konten</a>
      <Navbar />
      <main>
        <Hero />
        <Tentang />
        <Hasil />
        <Paper />
        <Dokumentasi />
        <Keterbatasan />
        <Tim />
      </main>
      <Footer />
      <Animasi />
    </>
  )
}
