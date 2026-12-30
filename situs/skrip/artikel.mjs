// Membaca artikel dari artikel/<nama situs>/*.md. Artikel "draf: true" hanya ikut bila DRAF=1.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { Marked } from 'marked'
import { gambarIlustrasi } from './ilustrasi.mjs'
import { beriTombol, ikon, penggambar } from './visual.mjs'

const marked = new Marked({ renderer: penggambar })

const wajib = ['judul', 'ringkas', 'kategori', 'tanggal', 'ilustrasi']
/** Terbaru dulu. Pada tanggal yang sama, `urut` terkecil dulu, sehingga di halaman induk tiap divisi bergantian. */
export const urutan = (a, b) => b.tanggal.localeCompare(a.tanggal) || (a.urut ?? 99) - (b.urut ?? 99) || (a.bagian ?? 0) - (b.bagian ?? 0)

export function bacaArtikel(slug, denganDraf = process.env.DRAF === '1') {
  const map = new URL(`../artikel/${slug}/`, import.meta.url)
  if (!existsSync(map)) return []
  return readdirSync(map).filter((f) => f.endsWith('.md')).map((f) => {
    const [, kepala, isi] = readFileSync(new URL(f, map), 'utf8').match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/) ?? []
    if (!kepala) throw new Error(`Kepala artikel tidak ditemukan: ${slug}/${f}`)
    const a = Object.fromEntries(kepala.split('\n').map((b) => [b.slice(0, b.indexOf(':')).trim(), b.slice(b.indexOf(':') + 1).trim()]))
    if (a.draf === 'true' && !denganDraf) return null // draf yang belum selesai tidak boleh menghalangi artikel lain
    const kurang = wajib.filter((k) => !a[k])
    if (kurang.length) throw new Error(`${slug}/${f} belum punya: ${kurang.join(', ')}`)
    if (Boolean(a.seri) !== /^[1-9]\d*$/.test(a.bagian ?? '')) throw new Error(`${slug}/${f}: seri dan bagian harus diisi berpasangan`)
    if (!/^[a-z0-9-]+\.md$/.test(f) || !/^\d{4}-\d\d-\d\d$/.test(a.tanggal)) throw new Error(`Nama berkas atau tanggal salah: ${slug}/${f}`)
    return { ...a, draf: a.draf === 'true', id: f.slice(0, -3), situs: slug, svg: gambarIlustrasi(a.ilustrasi), menit: Math.max(1, Math.round(isi.replace(/```[\s\S]+?```/g, '').split(/\s+/).length / 200)), html: peringatan(a.konfirmasi) + beriTombol(marked.parse(isi)) }
  }).filter(Boolean).sort(urutan)
}

/** Peringatan di awal isi, sehingga tetap terbaca tanpa JavaScript. `konfirmasi` berisi siapa yang tepat ditanya. */
const peringatan = (siapa) => (siapa ? `<aside class="konfirmasi">${ikon('triangle-alert')}<div><strong>Perlu dikonfirmasi ahli</strong><p>Isi artikel ini belum diperiksa oleh ${siapa}. Pakailah sebagai bahan awal, lalu tanyakan kepada mereka sebelum mengambil keputusan.</p></div></aside>` : '')

/** Semua bagian dari tiap seri, dari semua situs, tanpa isinya: { judul seri: [bagian 1, bagian 2, ...] } */
export function bacaSeri(situs) {
  const seri = {}
  for (const { html, svg, ...a } of situs.flatMap((k) => bacaArtikel(k))) if (a.seri) (seri[a.seri] ??= []).push(a)
  for (const [nama, bagian] of Object.entries(seri)) {
    bagian.sort((a, b) => a.bagian - b.bagian)
    if (bagian.some((a, i) => +a.bagian !== i + 1)) throw new Error(`Nomor bagian seri "${nama}" tidak berurutan`)
  }
  return seri
}
