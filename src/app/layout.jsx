import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

// Plus Jakarta Sans: huruf buatan Jakarta, cocok untuk topik hoaks di Indonesia.
const huruf = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  title: 'Kelompok 28 | FORTRAN 2026',
  description: 'Hasil proyek visualisasi tren penyebaran berita hoaks di Indonesia, Kelompok 28, FORTRAN 2026.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

// Sembunyikan isi hero sebelum JS jalan supaya tidak berkedip sebelum animasi pembuka.
// Batas 3 detik: kalau JS gagal dimuat, isi tetap muncul.
const skripAwal = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('anim');setTimeout(function(){d.classList.remove('anim')},3000)}`

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripAwal }} />
      </head>
      <body className={huruf.className}>{children}</body>
    </html>
  )
}
