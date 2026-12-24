import { Component, createElement, useRef } from 'react'
import isi from 'virtual:purwarupa'
import { divisi } from '../divisi.js'
import { KepalaBagian } from '../komponen/dasar.jsx'

// Penafsir kecil untuk templat skrip/purwarupa.mjs: {{ nilai }}, <sc-if>, dan <sc-for>.
const ambil = (jalur, n) => (jalur === 'true' ? true : jalur === 'false' ? false : jalur.split('.').reduce((a, k) => a?.[k], n))
const lubang = /\{\{\s*([\w.$]+)\s*\}\}/g
const nilai = (t, n) => {
  const utuh = /^\{\{\s*([\w.$]+)\s*\}\}$/.exec(t)
  return utuh ? ambil(utuh[1], n) : t.replace(lubang, (_, j) => ambil(j, n) ?? '')
}
const gaya = (t) => Object.fromEntries(t.split(';').filter((x) => x.trim()).map((x) => {
  const i = x.indexOf(':')
  return [x.slice(0, i).trim().replace(/-(\w)/g, (_, h) => h.toUpperCase()), x.slice(i + 1).trim()]
}))
function gambar(s, n, i) {
  if (typeof s === 'string') return nilai(s, n)
  const [tag, { mentah, ...a }, anak] = s
  if (tag === 'sc-if') return nilai(a.value, n) ? createElement('div', { key: i, style: { display: 'contents' } }, ...anak.map((x, j) => gambar(x, n, j))) : null
  if (tag === 'sc-for') return nilai(a.list, n).map((x, j) => anak.map((y, m) => gambar(y, { ...n, [a.as]: x, $index: j }, `${i}-${j}-${m}`)))
  const p = { key: i }
  for (const [k, v] of Object.entries(a)) p[k] = k === 'style' ? gaya(String(nilai(v, n))) : nilai(v, n)
  if (mentah) return createElement(tag, { ...p, dangerouslySetInnerHTML: { __html: mentah } })
  return createElement(tag, p, ...anak.map((x, j) => gambar(x, n, j)))
}
class DCLogic extends Component {
  render() { const n = this.renderVals(); return isi.pohon.map((x, i) => gambar(x, n, i)) }
}
const Layar = isi.buat?.(DCLogic)

/** Purwarupa yang bisa diklik. Tidak menyimpan atau mengirim apa pun. */
export default function Purwarupa({ slug }) {
  const hp = useRef(null)
  if (!Layar) return null
  // Tombol yang ditekan bisa hilang saat layar berganti. Kembalikan fokus ke dalam ponsel.
  const jagaFokus = (e) => e.nativeEvent.isTrusted && requestAnimationFrame(() => { if (document.activeElement === document.body) hp.current?.focus({ preventScroll: true }) })
  return (
    <section className="purwarupa" id="purwarupa" aria-labelledby="j-purwarupa">
      <div className="wadah">
        <div className="purwarupa-teks">
          <KepalaBagian id="j-purwarupa" label="Coba purwarupanya" judul={isi.judul} />
          <p className="purwarupa-pembuka">Peraganya berjalan sendiri. Ketuk layarnya kapan saja untuk mencoba langsung.</p>
          <ol>{isi.coba.map((x) => <li key={x}>{x}</li>)}</ol>
          <p className="purwarupa-catatan">Ini contoh rancangan {divisi[slug].nama}, bukan layanan yang sudah dibuka. Nama, harga, dan jumlahnya contoh. Tidak ada yang dikirim atau disimpan.</p>
        </div>
        <div className="hp" ref={hp} tabIndex={-1} role="group" aria-label={`Purwarupa ${divisi[slug].nama}`} onClick={jagaFokus}><Layar /></div>
      </div>
    </section>
  )
}
