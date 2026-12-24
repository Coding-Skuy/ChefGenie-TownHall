import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { bacaArtikel, bacaSeri, urutan } from './skrip/artikel.mjs'
import { pohon, purwarupa } from './skrip/purwarupa.mjs'
import { alamat, divisi, induk } from './src/divisi.js'

// Pilih divisi: DIVISI=lumbung npm run dev
const slug = process.env.DIVISI || 'lumbung'
const d = slug === 'chefgenie' ? induk : divisi[slug]
if (!d) throw new Error(`Divisi tidak dikenal: ${slug}`)

const semuaArtikel = () => [slug, ...(slug === 'chefgenie' ? Object.keys(divisi) : [])].flatMap((k) => bacaArtikel(k))
const ikon = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#174B3D"/><text x="16" y="23" font-family="sans-serif" font-size="19" font-weight="700" text-anchor="middle" fill="#fff">${d.nama[0]}</text></svg>`,
)
const isi = { JUDUL: `${d.nama}: ${d.kategori}`, RINGKAS: d.ringkas, ALAMAT: alamat(d), WARNA: '#FAF5E9', IKON: ikon }

export default defineConfig({
  base: './', // alamat relatif: jalan di alamat GitHub Pages mana pun
  define: { __DIVISI__: JSON.stringify(slug) },
  plugins: [
    react(),
    {
      // Artikel situs ini. Halaman induk menampilkan artikel terbaru dari semua divisi.
      name: 'artikel',
      // Ilustrasi menjadi berkas sendiri agar dimuat hanya saat tampil: ilustrasi/<situs>-<id>.svg
      generateBundle() {
        for (const a of semuaArtikel()) this.emitFile({ type: 'asset', fileName: `ilustrasi/${a.situs}-${a.id}.svg`, source: a.svg })
      },
      configureServer(s) {
        s.middlewares.use('/ilustrasi', (q, j, lanjut) => {
          const a = semuaArtikel().find((x) => q.url === `/${x.situs}-${x.id}.svg`)
          a ? j.setHeader('Content-Type', 'image/svg+xml').end(a.svg) : lanjut()
        })
      },
      resolveId: (id) => (id === 'virtual:artikel' ? '\0artikel' : null),
      load(id) {
        if (id !== '\0artikel') return null
        const daftar = semuaArtikel().map(({ svg, html, ...a }) => (a.situs === slug ? { ...a, html } : a))
        const seri = bacaSeri(['chefgenie', ...Object.keys(divisi)])
        return `export default ${JSON.stringify(daftar.sort(urutan))}\nexport const seri = ${JSON.stringify(seri)}`
      },
    },
    {
      // Purwarupa divisi ini saja, dari sumber yang sama dengan kanvas Claude Design.
      name: 'purwarupa',
      resolveId: (id) => (id === 'virtual:purwarupa' ? '\0purwarupa' : null),
      load(id) {
        if (id !== '\0purwarupa') return null
        const p = purwarupa[slug]
        if (!p) return 'export default {}'
        return `export default { judul: ${JSON.stringify(p.judul)}, coba: ${JSON.stringify(p.coba)}, pohon: ${JSON.stringify(pohon(p.templat))}, buat: (DCLogic) => {\n${p.skrip}\nreturn Component } }`
      },
    },
    {
      name: 'isi-html',
      transformIndexHtml: { order: 'pre', handler: (h) => h.replace(/%(JUDUL|RINGKAS|ALAMAT|WARNA|IKON)%/g, (_, k) => isi[k]) },
    },
  ],
  build: { outDir: `dist/${slug}`, emptyOutDir: true },
})
