// Menulis berkas kanvas Claude Design dari sumber purwarupa: node skrip/kanvas.mjs <folder>
import { mkdirSync, writeFileSync } from 'node:fs'
import { divisi, perjalanan } from '../src/divisi.js'
import { purwarupa } from './purwarupa.mjs'

const tuju = `${process.argv[2]}/project`, urut = perjalanan.map(([k]) => k), L = 390, T = 844
urut.unshift(...urut.splice(urut.indexOf('titipo'), 1)) // TitipO didahulukan
const berkas = (k, i) => `${i ? divisi[k].nama : 'Main'}.dc.html`
mkdirSync(tuju, { recursive: true })
urut.forEach((k, i) => writeFileSync(`${tuju}/${berkas(k, i)}`, `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Purwarupa ${divisi[k].nama}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=Plus+Jakarta+Sans:wght@700&amp;display=swap">
<style>
body{margin:0}
a{color:#7a5630}a:hover{color:#10372f}
</style>
</helmet>
${purwarupa[k].templat}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${L},"height":${T}}}'>
${purwarupa[k].skrip}
</script>
</body>
</html>
`))
writeFileSync(`${tuju}/canvas.json`, JSON.stringify({
  v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') }, title: 'Purwarupa ChefGenie', launch: { view: 'canvas' }, pages: [],
  boards: Object.fromEntries(urut.map((k, i) => [berkas(k, i), { x: i * (L + 80), y: 0, w: L, h: T, title: divisi[k].nama, is_interactive: true, radius: 28 }])),
  order: urut.map(berkas), notes: { judul: { x: 0, y: -260, kind: 'title1', text: 'Purwarupa ChefGenie: enam layanan, data contoh', maxW: urut.length * (L + 80) - 80 } }, designSystems: [],
}, null, 1))
console.log(`kanvas: ${tuju}`)
