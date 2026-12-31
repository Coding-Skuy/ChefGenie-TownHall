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
  // - label | angka | tulisan | tonjol. Garis dari waktu ke waktu, 3 sampai 12 titik. Tulisan tampil di titik pertama, terakhir, dan yang ditonjolkan.
  garis(b) {
    if (b.length < 3 || b.length > 12) throw new Error('Garis memerlukan 3 sampai 12 titik')
    const n = b.map((x) => angka(x[1])), atas = Math.max(...n), bawah = Math.min(...n), y = (v) => 82 - ((v - bawah) / (atas - bawah || 1)) * 56, x = (i) => (i / (b.length - 1)) * 100
    const titik = n.map((v, i) => `${+x(i).toFixed(2)},${+y(v).toFixed(2)}`).join(' ')
    return `<div class="bidang"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="0,100 ${titik} 100,100"/><polyline points="${titik}"/></svg>${b.map(([label, , teks, t], i) => { const ujung = i === b.length - 1, tampil = !i || ujung || t === 'tonjol', dekat = !i ? n.slice(1, 3) : ujung ? n.slice(-3, -1) : [n[i - 1], n[i + 1]]; return `<em class="${!i ? 'awal' : ujung ? 'akhir' : ''}${(i && !ujung ? Math.min : Math.max)(...dekat) > n[i] ? ' turun' : ''}" style="left:${persen(x(i))};top:${persen(y(n[i]))}">${tampil ? `<b>${aman(teks)}</b>` : `<span class="baca-saja">${aman(label)}: ${aman(teks)}</span>`}</em>` }).join('')}</div><div class="sumbu"><span>${aman(b[0][0])}</span>${b.length > 4 && b.length % 2 ? `<span>${aman(b[Math.floor((b.length - 1) / 2)][0])}</span>` : ''}<span>${aman(b.at(-1)[0])}</span></div>`
  },
  // - label | angka | tulisan (paling banyak 3 bagian). Kepala "tengah: tulisan".
  lingkar(b, k) {
    if (b.length > 3) throw new Error('Lingkar paling banyak 3 bagian. Pakai batang.')
    const n = b.map((x) => angka(x[1])), jumlah = n.reduce((p, q) => p + q, 0); let mulai = 0
    return `<div class="donat"><div><svg aria-hidden="true" viewBox="0 0 42 42">${n.map((v, i) => { const p = v / jumlah * 100, s = `<circle class="d${i + 1}" cx="21" cy="21" r="15.915" stroke-dasharray="${Math.max(p - 1, .5).toFixed(2)} ${(101 - p).toFixed(2)}" stroke-dashoffset="${(25 - mulai).toFixed(2)}"/>`; mulai += p; return s }).join('')}</svg>${k.tengah ? `<b>${aman(k.tengah)}</b>` : ''}</div><div class="legenda">${b.map(([label, , teks]) => `<p><i></i><span>${aman(label)}</span> <b>${aman(teks)}</b></p>`).join('')}</div></div>`
  },
  // - angka besar | keterangan (paling banyak 3)
  angka(b) {
    if (b.length > 3) throw new Error('Angka besar paling banyak 3')
    return `<div class="besar">${b.map(([n, ket]) => `<p><b>${aman(n)}</b><span>${aman(ket)}</span></p>`).join('')}</div>`
  },
  // - label | jumlah. Baris berawalan "=" adalah jumlah atau hasil.
  nota: (b) => `<div class="struk">${b.map(([label, n]) => `<p${label.startsWith('=') ? ' class="hasil"' : ''}><span>${aman(label.replace(/^=\s*/, ''))}</span><b>${aman(n)}</b></p>`).join('')}</div>`,
  // - ikon | tips | alasan atau caranya
  tips: (b) => `<ol class="kartu-tips">${b.map(([i, label, ket]) => `<li><span class="bulat">${ikon(i)}</span><b>${aman(label)}</b><span>${aman(ket)}</span></li>`).join('')}</ol>`,
  // - yang dicek | keterangan (boleh kosong)
  centang: (b) => `<ul class="daftar-cek">${b.map(([label, ket]) => `<li>${ikon('square')}<span><b>${aman(label)}</b>${ket ? `<small>${aman(ket)}</small>` : ''}</span></li>`).join('')}</ul>`,
  // - anggapan | yang sebenarnya
  mitos: (b) => `<div class="mitos">${b.map(([salah, benar]) => `<div><p>${ikon('x')}<span><small>Anggapan</small>${aman(salah)}</span></p><p>${ikon('check')}<span><small>Sebenarnya</small>${aman(benar)}</span></p></div>`).join('')}</div>`,
  // - hal | sebelum | sesudah. Kepala "kiri: tulisan" dan "kanan: tulisan" mengganti Sebelum dan Sesudah.
  ubah: (b, k) => `<div class="ubah">${b.map(([hal, x, y]) => `<div><b>${aman(hal)}</b><p><small>${aman(k.kiri ?? 'Sebelum')}</small>${aman(x)}</p>${ikon('arrow-right')}<p><small>${aman(k.kanan ?? 'Sesudah')}</small>${aman(y)}</p></div>`).join('')}</div>`,
  // - pertanyaan | kalau ya. Jawaban "tidak" turun ke pertanyaan berikutnya. Kepala "akhir: kalau semua tidak".
  putuskan(b, k) {
    if (!k.akhir) throw new Error('Putuskan memerlukan kepala "akhir"')
    return `<ol class="pohon">${b.map(([tanya, ya]) => `<li><b>${aman(tanya)}</b><p><em>Ya</em><span>${aman(ya)}</span></p><i>Tidak ${ikon('arrow-down')}</i></li>`).join('')}<li class="ujung"><b>${aman(k.akhir)}</b></li></ol>`
  },
  // Kepala "kolom: Jan, Feb, Mar" (3 sampai 12). - kegiatan | dari kolom | sampai kolom | tulisan
  jadwal(b, k) {
    const kolom = k.kolom?.split(',').map((x) => x.trim()) ?? []
    if (kolom.length < 3 || kolom.length > 12) throw new Error('Jadwal memerlukan 3 sampai 12 kolom')
    return `<div class="jadwal" style="--n:${kolom.length}"><div class="kolom" aria-hidden="true">${kolom.map((x) => `<span>${aman(x)}</span>`).join('')}</div>${b.map(([label, x, y, teks]) => { if (angka(x) < 1 || angka(y) > kolom.length || +x > +y) throw new Error(`Kolom jadwal salah: ${label}`); return `<div class="acara"><span><b>${aman(label)}</b> ${aman(teks ?? '')}</span><span class="petak-waktu"><i style="grid-column:${x} / ${+y + 1}"></i></span></div>` }).join('')}</div>`
  },
  // - aman|waspada|bahaya | keadaan | tindakan
  tanda: (b) => `<div class="tanda">${b.map(([s, label, ket]) => { const i = { aman: 'circle-check', waspada: 'triangle-alert', bahaya: 'octagon-x' }[s]; if (!i) throw new Error(`Tanda tidak dikenal: ${s}`); return `<div class="${s}">${ikon(i)}<span><b>${aman(label)}</b><small>${aman(ket)}</small></span></div>` }).join('')}</div>`,
  // - siapa | ucapan. Orang pertama di kiri, yang lain di kanan.
  obrolan: (b) => `<div class="obrolan">${b.map(([siapa, ucap]) => `<p${siapa === b[0][0] ? '' : ' class="kanan"'}><small>${aman(siapa)}</small>${aman(ucap)}</p>`).join('')}</div>`,
  // Peraga bergerak dari folder peraga/. Kepala "peraga: nama-folder", boleh "adegan: id". - tanda | keterangan, dibaca di bawah gambarnya.
  peraga(b, k) {
    if (!/^[a-z0-9-]+$/.test(k.peraga ?? '') || !existsSync(new URL(`../peraga/${k.peraga}/index.html`, import.meta.url))) throw new Error(`Peraga tidak dikenal: ${k.peraga}`)
    if (k.adegan && !readFileSync(new URL(`../peraga/${k.peraga}/index.html`, import.meta.url), 'utf8').includes(`id: '${k.adegan}'`)) throw new Error(`Adegan tidak dikenal: ${k.adegan}`)
    return `<iframe${k.adegan ? '' : ' class="utuh"'} src="peraga/${k.peraga}/${k.adegan ? `?adegan=${k.adegan}` : ''}" title="Peraga bergerak: ${aman(k.judul).replace(/"/g, '&quot;')}" loading="lazy"></iframe><dl class="peraga-ket">${b.map(([x, ket]) => `<div><dt>${aman(x)}</dt><dd>${aman(ket)}</dd></div>`).join('')}</dl>`
  },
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
    return `<figure class="visual v-${lang}"><figcaption>${aman(k.judul)}</figcaption>${jenis[lang](b, k)}${k.catatan ? `<p class="visual-catatan">${aman(k.catatan)}</p>` : ''}${lang === 'peraga' ? '' : tombol('gambar ini')}</figure>\n`
  },
}
