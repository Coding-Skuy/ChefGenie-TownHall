// Membangun situs ChefGenie dan enam situs divisi ke dist/<nama>/, berikut satu halaman per artikel.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { alamat, divisi, induk } from '../src/divisi.js'
import { bacaArtikel, urutan } from './artikel.mjs'

const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** Halaman lain memakai kerangka beranda. Judul, pratinjau tautan, dan isinya ditulis langsung di HTML. */
function halaman(kerangka, d, { id, dasar, judul, ringkas, jalur, jenis, gambar, isi }) {
  const url = `${alamat(d)}${jalur}`
  const ganti = [
    [/<html lang="id"/, `<html lang="id" data-artikel="${id}"`],
    [/<head>/, `<head>\n    <base href="${dasar}" />`],
    [/<title>[^<]*/, `<title>${aman(`${judul} | ${d.nama}`)}`],
    [/(name="description" content=")[^"]*/, `$1${aman(ringkas)}`],
    [/(og:title" content=")[^"]*/, `$1${aman(judul)}`],
    [/(og:description" content=")[^"]*/, `$1${aman(ringkas)}`],
    [/(og:type" content=")[^"]*/, `$1${jenis}`],
    [/(og:url" content=")[^"]*/, `$1${url}`],
    [/(og:image" content=")[^"]*/, `$1${alamat(d)}bagikan/${gambar}.jpg`],
    [/(rel="canonical" href=")[^"]*/, `$1${url}`],
    [/<div id="root"><\/div>/, `<div id="root"><article class="artikel"><h1>${aman(judul)}</h1><p>${aman(ringkas)}</p><div class="prosa">${isi}</div></article></div>`],
    [/\s*<noscript>.*<\/noscript>/, ''],
  ]
  return ganti.reduce((h, [cari, baru]) => {
    if (!cari.test(h)) throw new Error(`Kerangka berubah, tidak ketemu: ${cari}`)
    return h.replace(cari, baru)
  }, kerangka)
}

for (const slug of ['chefgenie', ...Object.keys(divisi)]) {
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], {
    stdio: 'inherit',
    env: { ...process.env, DIVISI: slug },
  })
  const tuju = `dist/${slug}`, d = divisi[slug] ?? induk, artikel = bacaArtikel(slug), kerangka = readFileSync(`${tuju}/index.html`, 'utf8')
  mkdirSync(`${tuju}/bagikan`)
  for (const nama of ['kartu', ...artikel.map((a) => `artikel-${a.id}`)]) {
    const ada = existsSync(`bagikan/${slug}/${nama}.jpg`)
    if (!ada && !process.env.DRAF) throw new Error(`Gambar belum ada: ${slug}/${nama}. Jalankan node skrip/gambar-bagikan.cjs`)
    cpSync(`bagikan/${slug}/${ada ? nama : 'kartu'}.jpg`, `${tuju}/bagikan/${nama}.jpg`) // draf memakai gambar halaman
  }
  for (const a of artikel) {
    mkdirSync(`${tuju}/artikel/${a.id}`, { recursive: true })
    writeFileSync(`${tuju}/artikel/${a.id}/index.html`, halaman(kerangka, d, { id: a.id, dasar: '../../', judul: a.judul, ringkas: `${a.konfirmasi ? 'Perlu dikonfirmasi ahli. ' : ''}${a.ringkas}`, jalur: `artikel/${a.id}/`, jenis: 'article', gambar: `artikel-${a.id}`, isi: a.html }))
  }
  // Peraga bergerak hanya ikut ke situs yang memakainya.
  for (const nama of new Set(artikel.flatMap((a) => [...a.html.matchAll(/src="peraga\/([a-z0-9-]+)\//g)].map((m) => m[1])))) {
    for (const f of ['pemutar.js', 'pemutar.css', nama]) cpSync(`peraga/${f}`, `${tuju}/peraga/${f}`, { recursive: true })
  }
  // Halaman daftar /artikel/. Situs induk memuat artikel semua divisi.
  const daftar = slug === 'chefgenie' ? [...artikel, ...Object.keys(divisi).flatMap((k) => bacaArtikel(k))].sort(urutan) : artikel
  if (daftar.length) {
    const isi = `<ul>${daftar.map((a) => `<li><a href="${alamat(divisi[a.situs] ?? induk)}artikel/${a.id}/">${aman(a.judul)}</a></li>`).join('')}</ul>`
    mkdirSync(`${tuju}/artikel`, { recursive: true })
    writeFileSync(`${tuju}/artikel/index.html`, halaman(kerangka, d, { id: 'semua', dasar: '../', judul: `Semua artikel ${d.nama}`, ringkas: `Kumpulan ${daftar.length} artikel dari ${d === induk ? 'keenam divisi ChefGenie' : `${d.nama}, bagian dari ChefGenie`}.`, jalur: 'artikel/', jenis: 'website', gambar: 'kartu', isi }))
  }
  writeFileSync(`${tuju}/.nojekyll`, '') // sajikan apa adanya, tanpa Jekyll
  console.log(`selesai: ${tuju}${artikel.length ? `, ${artikel.length} artikel` : ''}`)
}
