// Path file di public/ ditambah basePath (GitHub Pages) dan spasi di-encode (nama file paper).
export const aset = (path) => encodeURI((process.env.NEXT_PUBLIC_BASE_PATH || '') + path)
