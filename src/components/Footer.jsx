import { proyek } from '@/data/konten'
import { Logo } from './Ikon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-isi">
        <div className="brand brand-footer">
          <Logo />
          <span>{proyek.nama}</span>
        </div>
        <p>
          {proyek.kelompok}, {proyek.acara}
          <br />
          {proyek.kampus}
        </p>
      </div>
    </footer>
  )
}
