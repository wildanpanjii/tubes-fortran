/** Ikon garis SVG kecil. Dekoratif (aria-hidden); teks di sebelahnya yang memberi arti. */
const jalur = {
  grafik: <><path d="M3 21h18" /><path d="M6 17V11" /><path d="M11 17V5" /><path d="M16 17v-8" /><path d="M21 17v-4" /></>,
  paper: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h4" /></>,
  dokumentasi: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></>,
  unduh: <><path d="M12 4v11" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></>,
  keluar: <><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  perbesar: <><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /></>,
}

export default function Ikon({ nama, ukuran = 20 }) {
  return (
    <svg
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {jalur[nama]}
    </svg>
  )
}

/** Logo: tiga batang bergradasi biru (Blue 300, 500, Primary). */
export function Logo({ ukuran = 30 }) {
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <rect width="28" height="28" rx="9" fill="var(--biru-100)" />
      <rect x="7" y="13" width="3.5" height="8" rx="1.75" fill="var(--biru-400)" />
      <rect x="12.25" y="7" width="3.5" height="14" rx="1.75" fill="var(--biru-500)" />
      <rect x="17.5" y="10" width="3.5" height="11" rx="1.75" fill="var(--primer)" />
    </svg>
  )
}

const ukuranIkon = { kecil: 16, sedang: 22, besar: 28 }

/** Ubin ikon berwarna penanda pilar (seperti swatch palet), dipakai di hero dan kepala section. */
export function Lencana({ pilar, ukuran = 'kecil' }) {
  const ikon = { hasil: 'grafik', paper: 'paper', dokumentasi: 'dokumentasi' }[pilar]
  return (
    <span className={`lencana lencana-${pilar} lencana-${ukuran}`}>
      <Ikon nama={ikon} ukuran={ukuranIkon[ukuran]} />
    </span>
  )
}
