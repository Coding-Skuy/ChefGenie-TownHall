// Memeriksa artikel draf: node skrip/periksa-artikel.mjs <divisi> [kode ...]. Tanpa kode, semua draf divisi itu.
import { readFileSync, readdirSync } from 'node:fs'
import { Marked } from 'marked'
import { gambarIlustrasi } from './ilustrasi.mjs'
import { penggambar } from './visual.mjs'

const [slug, ...kode] = process.argv.slice(2), map = new URL(`../artikel/${slug}/`, import.meta.url)
const rencana = Object.fromEntries([...readFileSync(new URL(`../../usulan/artikel/${slug}.md`, import.meta.url), 'utf8').matchAll(/^\| ([A-Z]\d\d) \| (.+?) \| (\w+) \| (✓?) ?\|$/gm)].map(([, k, judul, jenis, ahli]) => [k, { judul, jenis, ahli }]))
const kata = (t) => t.replace(/```[\s\S]+?```/g, ' ').replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x))
const marked = new Marked({ renderer: penggambar }), semua = [], salah = []
for (const f of readdirSync(map).filter((x) => x.endsWith('.md'))) {
  const [, kepala, isi] = readFileSync(new URL(f, map), 'utf8').match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/) ?? []
  if (!kepala) { salah.push(`${f}: kepala rusak`); continue }
  const a = Object.fromEntries(kepala.split('\n').map((b) => [b.slice(0, b.indexOf(':')).trim(), b.slice(b.indexOf(':') + 1).trim()]))
  semua.push({ f, a, isi, kepala })
}
const jejak = new Map()
for (const { f, a, isi } of semua) for (const p of isi.replace(/```[\s\S]+?```/g, '').split('\n').filter((x) => x.length > 90)) (jejak.get(p) ?? jejak.set(p, []).get(p)).push(f)
const target = kode.length ? kode : [...new Set(semua.map((x) => x.a.kode).filter(Boolean))]
for (const k of target) {
  const x = semua.filter((y) => y.a.kode === k), r = rencana[k]
  if (x.length !== 1 || !r) { salah.push(`${k}: ditemukan ${x.length} berkas${r ? '' : ', kode tidak ada di rencana'}`); continue }
  const { f, a, isi, kepala } = x[0], s = (t) => salah.push(`${k} ${f}: ${t}`), n = kata(isi).length
  for (const w of ['judul', 'ringkas', 'kategori', 'tanggal', 'ilustrasi']) if (!a[w]) s(`belum punya ${w}`)
  if (a.draf !== 'true') s('harus draf: true')
  if ((a.ringkas ?? '').length > 170) s('ringkas lebih dari 170 huruf')
  if (n < 1200 || n > 2400) s(`${n} kata, seharusnya 1.200 sampai 2.400`)
  try { gambarIlustrasi(a.ilustrasi); marked.parse(isi) } catch (e) { s(e.message) }
  const visual = (isi.match(/^```[a-z]+$/gm) ?? []).length
  if (visual < 2) s(`baru ${visual} visual, paling sedikit 2`)
  const macam = new Set(isi.match(/^```[a-z]+$/gm) ?? []), lama = ['```alur', '```banding', '```batang']
  if (macam.size < 2 || [...macam].every((v) => lama.includes(v))) s('visual kurang beragam: pakai jenis berbeda, paling sedikit satu selain alur, banding, batang')
  if ((isi.match(/^## /gm) ?? []).length < 5) s('paling sedikit 5 subjudul')
  if (/[—–]/.test(isi + kepala)) s('ada tanda pisah panjang')
  if (/^# /m.test(isi)) s('jangan memakai judul tingkat satu')
  for (const [, t] of isi.matchAll(/\]\(([^)\s]+)\)/g)) if (!/^https?:/.test(t) && !semua.some((y) => t === `./artikel/${y.f.slice(0, -3)}/`)) s(`tautan tidak dikenal: ${t}. Artikel satu divisi ditulis ./artikel/nama-berkas/`)
  const tautan = new Set([...isi.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]))
  if (r.jenis === 'Riset' && tautan.size < 2) s(`artikel riset baru punya ${tautan.size} sumber, paling sedikit 2`)
  if (r.jenis === 'Cerita' && !/rekaan/i.test(isi.slice(0, 900))) s('cerita harus menyebut "rekaan" di awal')
  if (r.jenis === 'Hitungan' && !/angka contoh/i.test(isi)) s('hitungan harus menyebut "angka contoh"')
  if (r.ahli && !/belum diperiksa ahli/i.test(isi)) s('harus memuat "belum diperiksa ahli"')
  for (const [p, d] of jejak) if (d.length > 1 && d.includes(f)) s(`paragraf kembar dengan ${d.filter((y) => y !== f)[0] ?? 'dirinya sendiri'}: ${p.slice(0, 60)}`)
}
console.log(salah.length ? salah.join('\n') : `OK ${target.length} artikel`)
process.exit(salah.length ? 1 : 0)
