// Membangun situs ChefGenie dan enam situs divisi ke dist/<nama>/, berikut satu halaman per artikel.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { alamat, divisi, induk } from '../src/divisi.js'
import { bacaArtikel } from './artikel.mjs'

const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** Halaman artikel memakai kerangka beranda. Judul, pratinjau tautan, dan isinya ditulis langsung di HTML. */
function halamanArtikel(kerangka, a, d) {
  const url = `${alamat(d)}artikel/${a.id}/`, judul = aman(`${a.judul} | ${d.nama}`), ringkas = aman(a.ringkas)
  const ganti = [
    [/<html lang="id">/, `<html lang="id" data-artikel="${a.id}">`],
    [/<head>/, '<head>\n    <base href="../../" />'],
    [/<title>[^<]*/, `<title>${judul}`],
    [/(name="description" content=")[^"]*/, `$1${ringkas}`],
    [/(og:title" content=")[^"]*/, `$1${aman(a.judul)}`],
    [/(og:description" content=")[^"]*/, `$1${ringkas}`],
    [/(og:type" content=")[^"]*/, '$1article'],
    [/(og:url" content=")[^"]*/, `$1${url}`],
    [/(og:image" content=")[^"]*/, `$1${alamat(d)}bagikan/artikel-${a.id}.jpg`],
    [/(rel="canonical" href=")[^"]*/, `$1${url}`],
    [/<div id="root"><\/div>/, `<div id="root"><article class="artikel"><h1>${aman(a.judul)}</h1><p>${ringkas}</p><div class="prosa">${a.html}</div></article></div>`],
    [/\s*<noscript>.*<\/noscript>/, ''],
  ]
  return ganti.reduce((h, [cari, isi]) => {
    if (!cari.test(h)) throw new Error(`Kerangka berubah, tidak ketemu: ${cari}`)
    return h.replace(cari, isi)
  }, kerangka)
}

for (const slug of ['chefgenie', ...Object.keys(divisi)]) {
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], {
    stdio: 'inherit',
    env: { ...process.env, DIVISI: slug },
  })
  const tuju = `dist/${slug}`, artikel = bacaArtikel(slug), kerangka = readFileSync(`${tuju}/index.html`, 'utf8')
  mkdirSync(`${tuju}/bagikan`)
  for (const nama of ['kartu', ...artikel.map((a) => `artikel-${a.id}`)]) {
    if (!existsSync(`bagikan/${slug}/${nama}.jpg`)) throw new Error(`Gambar belum ada: ${slug}/${nama}. Jalankan node skrip/gambar-bagikan.cjs`)
    cpSync(`bagikan/${slug}/${nama}.jpg`, `${tuju}/bagikan/${nama}.jpg`)
  }
  for (const a of artikel) {
    mkdirSync(`${tuju}/artikel/${a.id}`, { recursive: true })
    writeFileSync(`${tuju}/artikel/${a.id}/index.html`, halamanArtikel(kerangka, a, divisi[slug] ?? induk))
  }
  writeFileSync(`${tuju}/.nojekyll`, '') // sajikan apa adanya, tanpa Jekyll
  console.log(`selesai: ${tuju}${artikel.length ? `, ${artikel.length} artikel` : ''}`)
}
