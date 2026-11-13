// Frontend only (PRD bagian 5): build jadi HTML statis di folder out/.
// BASE_PATH diisi saat deploy ke GitHub Pages, mis. BASE_PATH=/tubes-fortran npm run build.
const basePath = process.env.BASE_PATH || ''

export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}
