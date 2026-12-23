// Membaca artikel dari artikel/<nama situs>/*.md. Artikel "draf: true" hanya ikut bila DRAF=1.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { marked } from 'marked'

const wajib = ['judul', 'ringkas', 'kategori', 'tanggal']
/** Terbaru dulu. Pada tanggal yang sama, `urut` terkecil dulu, sehingga di halaman induk tiap divisi bergantian. */
export const urutan = (a, b) => b.tanggal.localeCompare(a.tanggal) || (a.urut ?? 99) - (b.urut ?? 99)

export function bacaArtikel(slug, denganDraf = process.env.DRAF === '1') {
  const map = new URL(`../artikel/${slug}/`, import.meta.url)
  if (!existsSync(map)) return []
  return readdirSync(map).filter((f) => f.endsWith('.md')).map((f) => {
    const [, kepala, isi] = readFileSync(new URL(f, map), 'utf8').match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/) ?? []
    if (!kepala) throw new Error(`Kepala artikel tidak ditemukan: ${slug}/${f}`)
    const a = Object.fromEntries(kepala.split('\n').map((b) => [b.slice(0, b.indexOf(':')).trim(), b.slice(b.indexOf(':') + 1).trim()]))
    const kurang = wajib.filter((k) => !a[k])
    if (kurang.length) throw new Error(`${slug}/${f} belum punya: ${kurang.join(', ')}`)
    if (!/^[a-z0-9-]+\.md$/.test(f) || !/^\d{4}-\d\d-\d\d$/.test(a.tanggal)) throw new Error(`Nama berkas atau tanggal salah: ${slug}/${f}`)
    return { ...a, draf: a.draf === 'true', id: f.slice(0, -3), situs: slug, menit: Math.max(1, Math.round(isi.split(/\s+/).length / 200)), html: marked.parse(isi) }
  }).filter((a) => denganDraf || !a.draf).sort(urutan)
}
