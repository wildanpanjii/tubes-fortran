# Link dashboard Streamlit dipasang

**Waktu:** 2026-11-13

**Apa yang diubah**
URL dashboard dari Nadya diisi di `hasil.linkDashboard`. Tombol "Buka dashboard interaktif" sekarang tampil di bawah section Hasil Analisis dan membuka dashboard di tab baru.

URL: https://dashboard-tren-penyebaran-berita-hoaks-di-indonesia.streamlit.app/

**File**
- Diubah: `src/data/konten.js` (isi `linkDashboard`, komentar disesuaikan)

**Alasan dan keputusan**
- Komponen `Hasil.jsx` sudah menampilkan tombol kalau `linkDashboard` terisi, jadi tidak ada kode baru.
- Dashboard hanya ditautkan, tidak ditanam, sesuai aturan frontend only. Section Dashboard dengan iframe `?embed=true` belum dibuat.

**Cara cek**
```bash
npm run build
```
Build sukses. `out/index.html` berisi link dashboard dengan `target="_blank"` dan `rel="noopener noreferrer"`.

**Belum dikerjakan**
- Section Dashboard (iframe plus tombol cadangan) dan section Keterbatasan Data.
- Link belum dibuka untuk cek app sedang aktif. App Streamlit bisa tidur kalau lama tidak dibuka.
