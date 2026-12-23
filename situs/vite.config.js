import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { alamat, divisi, induk } from './src/divisi.js'

// Pilih divisi: DIVISI=lumbung npm run dev
const slug = process.env.DIVISI || 'lumbung'
const d = slug === 'chefgenie' ? induk : divisi[slug]
if (!d) throw new Error(`Divisi tidak dikenal: ${slug}`)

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
      name: 'isi-html',
      transformIndexHtml: { order: 'pre', handler: (h) => h.replace(/%(JUDUL|RINGKAS|ALAMAT|WARNA|IKON)%/g, (_, k) => isi[k]) },
    },
  ],
  build: { outDir: `dist/${slug}`, emptyOutDir: true },
})
