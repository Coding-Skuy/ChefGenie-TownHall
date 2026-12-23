// Komponen visual artikel. Ditulis di Markdown sebagai blok kode, digambar saat build. Lihat README.
import { existsSync, readFileSync } from 'node:fs'

const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const map = new URL('../node_modules/lucide-static/icons/', import.meta.url)
export function ikon(nama) {
  const f = new URL(`${nama}.svg`, map)
  if (!/^[a-z0-9-]+$/.test(nama ?? '') || !existsSync(f)) throw new Error(`Ikon tidak dikenal: ${nama}`)
  return readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/, '').replace(/\s*class="[^"]*"/, '').replace('<svg', '<svg aria-hidden="true"').replace(/\s*\n\s*/g, ' ').trim()
}
const angka = (t) => { const n = Number(t); if (t === undefined || t === '' || !Number.isFinite(n)) throw new Error(`Bukan angka: ${t}`); return n }
const persen = (n) => `${+n.toFixed(2)}%`

const jenis = {
  // - label | angka | tulisan | tonjol
  batang(b) {
    const n = b.map((x) => angka(x[1])), bawah = Math.min(0, ...n), lebar = Math.max(0, ...n) - bawah || 1, ada = b.some((x) => x[3] === 'tonjol')
    return b.map(([label, , teks, t], i) => `<div class="baris${ada && t !== 'tonjol' ? ' redup' : ''}${n[i] < 0 ? ' minus' : ''}"><span>${aman(label)}</span><b>${aman(teks)}</b><span class="jalur"><i style="left:${persen((Math.min(0, n[i]) - bawah) / lebar * 100)};width:${persen(Math.abs(n[i]) / lebar * 100)}"></i>${bawah < 0 ? `<u style="left:${persen(-bawah / lebar * 100)}"></u>` : ''}</span></div>`).join('')
  },
  // - label | angka | tulisan (paling banyak 3 bagian, sesuai warna yang sudah diuji)
  komposisi(b) {
    if (b.length > 3) throw new Error('Komposisi paling banyak 3 bagian. Pakai batang.')
    return `<div class="tumpuk" aria-hidden="true">${b.map((x) => `<i style="flex-grow:${angka(x[1])}"></i>`).join('')}</div><div class="legenda">${b.map(([label, , teks]) => `<p><i></i><span>${aman(label)}</span> <b>${aman(teks)}</b></p>`).join('')}</div>`
  },
  // - label | dari | sampai | tulisan. Kepala "acuan: angka | tulisan" menggambar garis batas.
  rentang(b, k) {
    const acuan = k.acuan?.split('|').map((x) => x.trim()), n = b.flatMap((x) => [angka(x[1]), angka(x[2])]).concat(acuan ? angka(acuan[0]) : [])
    const jarak = Math.max(...n) - Math.min(...n) || 1, bawah = Math.min(...n) - jarak * .06, di = (x) => persen((x - bawah) / (jarak * 1.12) * 100)
    return b.map(([label, x, y, teks]) => `<div class="baris"><span>${aman(label)}</span><b>${aman(teks)}</b><span class="jalur">${+x === +y ? `<em style="left:${di(+x)}"></em>` : `<i style="left:${di(+x)};width:${persen((y - x) / (jarak * 1.12) * 100)}"></i>`}${acuan ? `<s style="left:${di(+acuan[0])}"></s>` : ''}</span></div>`).join('') + (acuan ? `<p class="acuan"><i></i>${aman(acuan[1])}</p>` : '')
  },
  // - ikon | langkah | keterangan. Kepala "putar: tulisan" untuk siklus.
  alur: (b, k) => `<ol>${b.map(([i, label, ket]) => `<li><span class="bulat">${ikon(i)}</span><span><b>${aman(label)}</b>${ket ? `<small>${aman(ket)}</small>` : ''}</span></li>`).join('')}</ol>${k.putar ? `<p class="putar">${ikon('refresh-cw')}${aman(k.putar)}</p>` : ''}`,
  // - ikon | judul | isi; isi; isi
  banding: (b) => `<div class="petak">${b.map(([i, label, isi]) => `<div><span class="bulat">${ikon(i)}</span><b>${aman(label)}</b>${isi.split(';').map((x) => `<p>${aman(x.trim())}</p>`).join('')}</div>`).join('')}</div>`,
  // - ikon | berapa | dari | keterangan
  hitung: (b) => b.map(([i, n, dari, ket]) => `<div class="deret" aria-hidden="true">${Array.from({ length: angka(dari) }, (_, x) => `<span${x < angka(n) ? ' class="isi"' : ''}>${ikon(i)}</span>`).join('')}</div><p class="deret-ket">${aman(ket)}</p>`).join(''),
}

const tombol = (apa) => `<button type="button" class="bagikan-blok">${ikon('share-2')}<span>Bagikan<span class="baca-saja"> ${apa}</span></span></button>`
/** Tabel dan kutipan juga mendapat tombol bagikan. */
export const beriTombol = (html) => html.replaceAll('<table>', '<div class="blok-tabel"><table>').replaceAll('</table>', `</table>${tombol('tabel ini sebagai gambar')}</div>`).replaceAll('</blockquote>', `${tombol('kutipan ini')}</blockquote>`)

/** Penggambar blok kode untuk marked. */
export const penggambar = {
  code({ text, lang }) {
    if (!jenis[lang]) throw new Error(`Jenis visual tidak dikenal: ${lang}`)
    const k = {}, b = []
    for (const g of text.split('\n').filter((x) => x.trim())) {
      if (g.startsWith('- ')) b.push(g.slice(2).split('|').map((x) => x.trim()))
      else k[g.slice(0, g.indexOf(':')).trim()] = g.slice(g.indexOf(':') + 1).trim()
    }
    if (!k.judul || !b.length) throw new Error(`Visual ${lang} belum punya judul atau isi`)
    return `<figure class="visual v-${lang}"><figcaption>${aman(k.judul)}</figcaption>${jenis[lang](b, k)}${k.catatan ? `<p class="visual-catatan">${aman(k.catatan)}</p>` : ''}${tombol('gambar ini')}</figure>\n`
  },
}
