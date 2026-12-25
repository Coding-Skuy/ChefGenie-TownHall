// Purwarupa enam divisi. Satu sumber untuk dua keluaran: bagian Purwarupa di situs (lewat vite.config.js)
// dan kanvas Claude Design (node skrip/kanvas.mjs <folder>). Sintaks: {{ nilai }}, <sc-if>, <sc-for>.
// Semua nama, harga, dan jumlah adalah contoh.
import { existsSync, readFileSync } from 'node:fs'
import { benda } from './ilustrasi.mjs'
import { divisi } from '../src/divisi.js'

const H = '#174b3d', D = '#10372f', G = '#4f5c54', KR = '#fffcf5', GR = '#e3d9c3'
const tambahan = {
  kangkung: `<g fill="none" stroke="#2f7a52" stroke-width="6" stroke-linecap="round"><path d="M62 146Q56 92 34 52M75 146V38M88 146q6-54 28-94"/></g><g fill="#2f7a52"><path d="M34 60Q8 48 18 14q30 14 16 46zM116 60q26-12 16-46-30 14-16 46zM52 96Q22 96 20 66q32 0 32 30zM98 96q30 0 32-30-32 0-32 30z"/></g><path d="M75 52Q52 32 75 2q23 30 0 50z" fill="#8baa65"/><path d="M54 112h42v14H54z" fill="#eabf62"/>`,
  tempe: `<path d="M14 84 96 60l42 22-82 28z" fill="#f6ead0"/><path d="M14 84l42 26v36L14 118z" fill="#dcc08d"/><path d="M56 110l82-28v34l-82 30z" fill="#e9d3a4"/><g fill="#c69a6b"><circle cx="46" cy="86" r="4"/><circle cx="70" cy="80" r="4"/><circle cx="94" cy="74" r="4"/><circle cx="66" cy="96" r="4"/><circle cx="92" cy="88" r="4"/><circle cx="116" cy="80" r="4"/><circle cx="74" cy="122" r="4"/><circle cx="100" cy="112" r="4"/><circle cx="124" cy="102" r="4"/></g>`,
  telur: `<ellipse cx="48" cy="108" rx="28" ry="36" fill="#e5a878"/><ellipse cx="102" cy="108" rx="28" ry="36" fill="#d99565"/><ellipse cx="75" cy="86" rx="28" ry="36" fill="#f0c39c"/><ellipse cx="66" cy="72" rx="7" ry="11" fill="#fff" opacity=".5"/><path d="M8 122h134q-6 26-28 26H36q-22 0-28-26z" fill="#94704c"/>`,
  bawang: `<path d="M50 48Q48 24 58 12q2 22 8 36 40 14 32 58-8 36-42 36T14 108q-4-46 36-60z" fill="#a8456a"/><path d="M50 52q-20 34-4 88M62 52q22 36 2 88" fill="none" stroke="#c97896" stroke-width="4"/><path d="M106 80q0-16 6-24 2 14 6 24 24 10 18 38-6 22-26 22-22 0-26-24-2-26 22-36z" fill="#8f3657"/>`,
}
const gambar = { ...benda, ...tambahan }
const lambang = (n) => `<svg data-sprite="1" aria-hidden="true" width="0" height="0" style="position: absolute">${n.map((x) => {
  if (!gambar[x]) throw new Error(`Gambar purwarupa tidak dikenal: ${x}`)
  return `<symbol id="g-${x}" viewBox="0 0 150 150">${gambar[x]}</symbol>`
}).join('')}</svg>`
const pic = (h, u = 48) => `<svg viewBox="0 0 150 150" aria-hidden="true" style="width: ${u}px; height: ${u}px; flex: none"><use href="${h}"></use></svg>`

const jika = (v, isi, nilai = 'true') => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${nilai} }}">${isi}</sc-if>`
const tiap = (v, x, isi, n = 3) => `<sc-for list="{{ ${v} }}" as="${x}" hint-placeholder-count="${n}">${isi}</sc-for>`
const dasarTombol = 'font: inherit; cursor: pointer; border-radius: 12px; min-height: 48px; padding: 12px 16px; font-weight: 600; font-size: 16px'
const tombol = (klik, isi) => `<button type="button" onClick="{{ ${klik} }}" style="${dasarTombol}; width: 100%; border: 0; background: ${H}; color: #ffffff">${isi}</button>`
const tombolDua = (klik, isi) => `<button type="button" onClick="{{ ${klik} }}" style="${dasarTombol}; width: 100%; border: 1px solid ${H}; background: transparent; color: ${H}">${isi}</button>`
const kembali = (klik, isi = 'Kembali') => `<button type="button" onClick="{{ ${klik} }}" style="font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; border: 0; background: transparent; color: ${D}; min-height: 44px; padding: 0; text-align: left; align-self: flex-start">← ${isi}</button>`
const bulat = (klik, isi, label) => `<button type="button" aria-label="${label}" onClick="{{ ${klik} }}" style="font: inherit; font-size: 20px; line-height: 1; cursor: pointer; width: 44px; height: 44px; flex: none; border-radius: 50%; border: 1px solid ${GR}; background: ${KR}; color: ${D}">${isi}</button>`
const langkahAngka = (kurang, nilai, tambah, nama) => `<div style="display: flex; align-items: center; gap: 4px; flex: none">${bulat(kurang, '−', `Kurangi ${nama}`)}<span style="min-width: 28px; text-align: center; font-weight: 600; color: ${D}">${nilai}</span>${bulat(tambah, '+', `Tambah ${nama}`)}</div>`
const pilihan = (daftar, n) => `<div style="display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: rgba(16, 55, 47, .09)">${tiap(daftar, 'o', `<button type="button" onClick="{{ o.klik }}" aria-pressed="{{ o.ya }}" style="font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; flex: 1 1 0; min-width: 0; min-height: 44px; padding: 6px; border: 0; border-radius: 10px; color: ${D}; background: {{ o.bg }}">{{ o.t }}</button>`, n)}</div>`
const h1 = (t) => `<h1 style="margin: 0; font-family: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 27px; line-height: 1.15; letter-spacing: -.02em; font-weight: 700; color: ${D}; text-wrap: balance">${t}</h1>`
const h2 = (t) => `<h2 style="margin: 0; font-family: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 18px; line-height: 1.3; font-weight: 700; color: ${D}">${t}</h2>`
const kecil = (t, s = '') => `<p style="margin: 0; font-size: 14px; line-height: 1.45; color: ${G}${s && `; ${s}`}">${t}</p>`
const kiriKanan = (a, b, tebal) => `<div style="display: flex; justify-content: space-between; gap: 12px; font-size: 15px${tebal ? `; font-weight: 700; font-size: 17px; color: ${D}` : ''}"><span>${a}</span><span style="flex: none">${b}</span></div>`
const kertas = (isi, s = '') => `<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 18px; background: ${KR}${s && `; ${s}`}">${isi}</div>`
const layar = (atas, isi, bawah, aksen) => `<div style="flex: 1 1 0; min-height: 0; display: flex; flex-direction: column"><div style="flex: 1 1 0; min-height: 0; overflow-y: auto"><div style="display: flex; flex-direction: column; gap: 10px; padding: 14px 20px 22px; background: ${aksen}">${atas}</div><div style="display: flex; flex-direction: column; gap: 14px; padding: 20px">${isi}</div></div>${bawah ? `<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 20px 18px; border-top: 1px solid ${GR}; background: ${KR}">${bawah}</div>` : ''}</div>`
// Logo tiap divisi dari folder logo/. Berkas png atau webp didahulukan supaya mudah ditimpa logo asli.
const logo = (slug) => {
  const jenis = { png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' }
  const k = Object.keys(jenis).find((x) => existsSync(new URL(`../logo/${slug}.${x}`, import.meta.url)))
  if (!k) throw new Error(`Logo belum ada: logo/${slug}.svg`)
  return `data:${jenis[k]};base64,${readFileSync(new URL(`../logo/${slug}.${k}`, import.meta.url)).toString('base64')}`
}
const gambarLogo = (slug, u) => `<img src="${logo(slug)}" alt="" width="${u}" height="${u}" style="display: block; flex: none; width: ${u}px; height: ${u}px; object-fit: contain">`

// Perkenalan setelah layar pembuka: [gambar, judul, teks].
const kenalan = {
  titipo: [['sayur', 'Bilang malam ini', 'Tulis sayur dan bumbu yang Anda perlukan besok, sebelum pedagang berangkat ke pasar.'], ['gerobak', 'Datang besok pagi', 'Pilih pedagang langganan Anda. Harganya terlihat sebelum Anda menitip.']],
  pawonee: [['kulkas', 'Mulai dari yang ada', 'Pilih bahan yang tersisa di rumah. Tidak perlu belanja dulu untuk mendapat ide.'], ['wajan', 'Besok masak apa?', 'Dapatkan ide masakan, takarannya, dan langkah memasaknya.']],
  pedaree: [['kulkas', 'Tahu isi dapur', 'Lihat bahan mana yang sebaiknya dimasak lebih dulu.'], ['buku', 'Belanja seperlunya', 'Bahan yang menipis masuk ke daftar belanja. Anda yang memutuskan membelinya.']],
  lumbung: [['timbangan', 'Panen ditimbang', 'Berat dan mutunya dicatat di depan petani, bersama harganya.'], ['gudang', 'Lumbung milik desa', 'Hasil panen disiapkan untuk pedagang keliling yang sudah menitip.']],
  pasaree: [['kios', 'Bandingkan lapak', 'Lihat harga, ongkos kirim, dan mutu sebelum memilih.'], ['petani', 'Tahu bagian petani', 'Setiap harga menunjukkan berapa yang diterima petaninya.']],
  titeny: [['grafik', 'Baca arah harga', 'Lihat harga beberapa hari terakhir dan perkiraan berikutnya.'], ['cabai', 'Saran untuk peran Anda', 'Petani, pedagang, dan pembeli mendapat pertimbangan yang berbeda.']],
}
// Tombol yang ditekan peraga, dikenali dari tulisan atau labelnya.
const langkah = {
  titipo: ['Tambah Telur', 'Tambah Telur', 'Pilih pedagang', 'Pilih sendiri', 'Bu Narti', 'Titip ke', 'Lihat dari sisi', 'Kangkung', 'Tempe'],
  pawonee: ['Telur', 'Masakan lain', 'Sambal goreng', 'Tambah porsi', 'Catat', 'Masakan lain', 'Tumis kangkung', 'Goreng tempe', 'Tumis bawang'],
  pedaree: ['Kulkas', 'Kurangi Telur', 'Belanja', 'Telur', 'Masukkan', 'Rak', 'Kurangi Beras'],
  lumbung: ['Bawang merah', 'Tambah berat', 'Tambah berat', 'Mutu B', 'Simpan', 'Lihat stok'],
  pasaree: ['Bagian petani', 'Ongkir', 'Kios Bu Ratna', 'Tambah', 'Pesan'],
  titeny: ['Hari ini', '3 hari lagi', 'Pedagang', 'Bawang', 'Pembeli', 'Tomat'],
}

const judulHuruf = `font-family: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif; font-weight: 700; color: ${D}`
const pembuka = `<div style="flex: 1 1 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; padding: 0 24px 56px; text-align: center; opacity: {{ peraga.masuk }}; transform: {{ peraga.besar }}; transition: opacity .5s ease-out, transform .6s cubic-bezier(.2, .8, .3, 1)">LOGO<div><div style="${judulHuruf}; font-size: 42px; line-height: 1.1; letter-spacing: -.02em">NAMA</div><div style="margin-top: 6px; font-size: 16px; color: ${D}">oleh ChefGenie</div></div></div>`
const bungkus = (nama, aksen, sprite, isi) => {
  const slug = nama.toLowerCase(), k = kenalan[slug]
  const kartu = k.map(([g, j, t], i) => jika(`peraga.k${i}`, `<div style="flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; padding: 0 24px 24px"><div style="flex: 1 1 0; min-height: 0; display: flex; align-items: center; justify-content: center">${pic('#g-' + g, 210)}</div><div style="display: flex; flex-direction: column; gap: 10px; min-height: 176px; text-align: center"><h1 style="margin: 0; ${judulHuruf}; font-size: 30px; line-height: 1.15; letter-spacing: -.02em">${j}</h1><p style="margin: 0; font-size: 17px; color: ${D}; text-wrap: pretty">${t}</p></div><div aria-hidden="true" style="display: flex; justify-content: center; gap: 8px; margin-bottom: 20px">${k.map((_, m) => `<span style="width: ${m === i ? 24 : 8}px; height: 8px; border-radius: 4px; background: ${m === i ? H : 'rgba(16, 55, 47, .25)'}"></span>`).join('')}</div>${tombol('peraga.maju', i ? 'Mulai' : 'Lanjut')}</div>`, 'false')).join('')
  return `<div ref="{{ peraga.akar }}" style="position: relative; width: 390px; height: 844px; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; background: {{ peraga.latar }}; color: #33443c; font-family: 'Inter Variable', Inter, system-ui, sans-serif; font-size: 16px; line-height: 1.5">${lambang([...new Set([...sprite, ...k.map((x) => x[0])])])}<div style="flex: none; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 0 8px 0 20px; background: ${D}; color: #ffffff; font-size: 14px"><span>Purwarupa, data contoh</span><button type="button" data-peraga="1" onClick="{{ peraga.ganti }}" style="font: inherit; font-weight: 600; cursor: pointer; min-height: 44px; padding: 0 12px; border: 0; background: transparent; color: #f0cf82">{{ peraga.tombol }}</button></div>`
    + jika('peraga.pembuka', pembuka.replace('LOGO', gambarLogo(slug, 128)).replace('NAMA', nama)) + kartu
    + jika('peraga.aplikasi', `<div style="flex: none; display: flex; align-items: center; gap: 10px; padding: 14px 20px 0; background: ${aksen}">${gambarLogo(slug, 30)}<span style="${judulHuruf}; font-size: 18px">${nama}</span></div>${isi}`, 'false')
    + `<div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 44px; height: 44px; margin: -22px 0 0 -22px; box-sizing: border-box; border-radius: 50%; border: 3px solid #ffffff; background: rgba(217, 88, 59, .55); box-shadow: 0 2px 10px rgba(16, 55, 47, .45); pointer-events: none; opacity: {{ peraga.tampak }}; transform: {{ peraga.letak }}; transition: transform .5s cubic-bezier(.3, .7, .3, 1), opacity .25s"></div></div>`
}
const menuBawah = `<div style="display: flex; gap: 8px; padding: 8px 20px 14px; border-top: 1px solid ${GR}; background: ${KR}">${tiap('menu', 'm', `<button type="button" onClick="{{ m.klik }}" aria-pressed="{{ m.ya }}" style="font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; flex: 1 1 0; min-height: 46px; border: 0; border-radius: 12px; color: ${D}; background: {{ m.bg }}">{{ m.t }}</button>`, 2)}</div>`

// Dipakai semua skrip: rupiah dan pilihan berjajar.
const alat = `const rp = (n) => 'Rp' + Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.')
const pilih = (daftar, kini, ubah) => daftar.map(([id, t]) => ({ t, ya: id === kini, bg: id === kini ? '#fffcf5' : 'transparent', klik: () => ubah(id) }))`

// Peraga: menekan tombol purwarupa sendiri, dari layar pembuka sampai akhir, lalu mengulang.
// Berhenti saat dijeda, saat tidak terlihat di layar, dan saat orang mulai mencoba sendiri.
const mesin = (slug, aksen) => `
  pr = { tahap: 'pembuka', main: false, sendiri: false, masuk: false, x: 195, y: 700, tampak: false, tekan: false }
  akar = (el) => { this.el = el }
  atur = (x) => { this.pr = { ...this.pr, ...x }; this.setState({ pr: this.pr }) }
  nanti = (ms, f) => { clearTimeout(this.jam); this.jam = setTimeout(() => { if (this.pr.main) this.diLayar ? f() : this.nanti(400, f) }, ms) }
  componentDidMount() {
    this.mula = { ...this.state }; this.no = 0; this.diLayar = true
    this.klikOrang = (e) => { if (e.isTrusted && this.pr.main && !e.target.closest('[data-peraga]')) { clearTimeout(this.jam); this.atur({ main: false, sendiri: true, tampak: false, tekan: false, ...(this.pr.tahap === 'pembuka' ? { tahap: 0 } : {}) }) } }
    this.el?.addEventListener('click', this.klikOrang, true)
    if (this.el && typeof IntersectionObserver === 'function') { this.mata = new IntersectionObserver((e) => { this.diLayar = e[e.length - 1].isIntersecting }, { threshold: 0.3 }); this.mata.observe(this.el) }
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) this.atur({ tahap: 0 })
    else this.dariAwal()
  }
  componentWillUnmount() { clearTimeout(this.jam); this.mata?.disconnect(); this.el?.removeEventListener('click', this.klikOrang, true) }
  dariAwal() { this.no = 0; this.setState(this.mula); this.atur({ tahap: 'pembuka', main: true, sendiri: false, masuk: false, tampak: false, tekan: false, x: 195, y: 700 }); this.nanti(80, () => { this.atur({ masuk: true }); this.nanti(2300, () => { this.atur({ tahap: 0 }); this.nanti(2200, () => this.jalan()) }) }) }
  jalan() {
    const daftar = ['Lanjut', 'Mulai', ...${JSON.stringify(langkah[slug])}], cari = daftar[this.no]
    if (!cari) return this.dariAwal()
    if (this.pr.tahap === 'pembuka') this.atur({ tahap: 0 })
    const b = [...(this.el?.querySelectorAll('button:not([data-peraga])') ?? [])].find((x) => (x.getAttribute('aria-label') || '').startsWith(cari) || x.textContent.includes(cari))
    if (!b) { this.no++; return this.nanti(50, () => this.jalan()) }
    let w = b.parentElement
    while (w && w !== this.el && w.scrollHeight <= w.clientHeight + 1) w = w.parentElement
    if (w && w !== this.el) { const a = w.getBoundingClientRect(), c = b.getBoundingClientRect(); if (c.top < a.top || c.bottom > a.bottom) w.scrollTop += c.top - a.top - a.height / 2 }
    const a = this.el.getBoundingClientRect(), c = b.getBoundingClientRect(), s = a.width / this.el.offsetWidth || 1
    this.atur({ x: (c.left + c.width / 2 - a.left) / s, y: (c.top + c.height / 2 - a.top) / s, tampak: true })
    this.nanti(650, () => { this.atur({ tekan: true }); this.nanti(200, () => {
      this.no++; b.click(); this.atur({ tekan: false })
      this.nanti(this.no >= daftar.length ? 4000 : this.no === 1 ? 2200 : 1300, () => this.jalan())
    }) })
  }
  renderVals() {
    const { tahap, main, sendiri, masuk, x, y, tampak, tekan } = this.pr, aplikasi = tahap === 'aplikasi'
    return { ...this.isiLayar(), peraga: {
      akar: this.akar, pembuka: tahap === 'pembuka', k0: tahap === 0, k1: tahap === 1, aplikasi, latar: aplikasi ? '#faf5e9' : '${aksen}',
      masuk: masuk ? 1 : 0, besar: masuk ? 'scale(1)' : 'scale(.86)', tampak: tampak ? 1 : 0, letak: 'translate(' + x + 'px, ' + y + 'px) scale(' + (tekan ? .7 : 1) + ')',
      tombol: main ? 'Jeda peraga' : sendiri ? 'Putar ulang peraga' : 'Putar peraga', maju: () => this.atur({ tahap: tahap === 0 ? 1 : 'aplikasi' }),
      ganti: () => { if (main) { clearTimeout(this.jam); this.atur({ main: false, tampak: false, tekan: false, masuk: true }) } else if (sendiri || tahap === 'pembuka' || !this.no) this.dariAwal(); else { this.atur({ main: true }); this.nanti(300, () => this.jalan()) } },
    } }
  }`

export const purwarupa = {
  titipo: {
    judul: 'Titip dari dapur, terlihat di daftar belanja pedagang',
    coba: ['Tambah atau kurangi barang yang mau dititip.', 'Pilih “Pesan cepat”, atau bandingkan sendiri pedagangnya.', 'Kirim titipan, lalu lihat dari sisi pedagang.'],
    templat: bungkus('TitipO', '#d8ece3', ['kangkung', 'tempe', 'cabai', 'telur', 'bumbu', 'pedagang', 'gerobak', 'truk'], [
      jika('l1', layar(h1('Besok mau titip apa?') + kecil('Titip sebelum pukul 20.00. Datang besok pagi.', `color: ${D}`),
        tiap('barang', 'b', `<div style="display: flex; align-items: center; gap: 12px">${pic('{{ b.g }}')}<div style="flex: 1 1 0; min-width: 0"><div style="font-weight: 600; color: ${D}">{{ b.n }}</div><div style="font-size: 14px; color: ${G}">per {{ b.s }}</div></div>${langkahAngka('b.kurang', '{{ b.q }}', 'b.tambah', '{{ b.n }}')}</div>`, 5),
        jika('ada', kiriKanan('Perkiraan', '{{ kisaran }}', true) + tombol('kePedagang', 'Pilih pedagang')) + jika('kosong', kecil('Tambahkan minimal satu barang.', 'text-align: center; padding: 12px 0'), 'false'), '#d8ece3')),
      jika('l2', layar(kembali('keBarang', 'Ubah barang') + h1('Titip ke siapa?') + pilihan('cara', 2),
        kecil('{{ ketCara }}') + tiap('pedagang', 'p', `<button type="button" onClick="{{ p.klik }}" aria-pressed="{{ p.ya }}" style="font: inherit; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 18px; color: #33443c; background: ${KR}; border: 2px solid {{ p.tepi }}">${pic('{{ p.g }}', 60)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column"><b style="color: ${D}; font-weight: 700">{{ p.n }}</b><span style="font-size: 14px; color: ${G}">{{ p.k }}</span><span style="font-size: 14px; color: ${G}">Lewat sekitar {{ p.j }}</span></span><b style="flex: none; color: ${D}">{{ p.total }}</b></button>`, 3),
        kiriKanan('Bayar saat barang datang', '{{ total }}', true) + tombol('kirim', 'Titip ke {{ nama }}'), '#d8ece3'), 'false'),
      jika('l3', layar(h1('Titipan sudah sampai ke {{ nama }}') + kecil('Datang besok sekitar {{ jam }}.', `color: ${D}`),
        kertas(tiap('titipan', 'b', kiriKanan('{{ b.q }} {{ b.s }} {{ b.n }}', '{{ b.h }}')) + `<div style="border-top: 1px solid ${GR}; padding-top: 12px">${kiriKanan('Dibayar besok', '{{ total }}', true)}</div>`) + h2('Kalau barangnya tidak ada?') + kecil('{{ nama }} mengabari sebelum mengganti atau membatalkan. Anda yang memutuskan.'),
        tombol('keSisi', 'Lihat dari sisi pedagang') + tombolDua('ulang', 'Mulai lagi'), '#d8ece3'), 'false'),
      jika('l4', layar(kembali('kirim', 'Kembali ke sisi pembeli') + h1('Belanja subuh {{ nama }}') + kecil('Gabungan titipan Anda dan 5 rumah lain.', `color: ${D}`),
        tiap('belanja', 'b', `<button type="button" onClick="{{ b.klik }}" aria-pressed="{{ b.sudah }}" style="font: inherit; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 6px 14px 6px 8px; border: 0; border-radius: 16px; color: #33443c; background: {{ b.bg }}">${pic('{{ b.g }}', 44)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column"><b style="color: ${D}; font-weight: 600">{{ b.n }}</b><span style="font-size: 14px; color: ${G}">{{ b.t }}</span></span><b style="color: ${D}">{{ b.jml }} {{ b.s }}</b></button>`, 5),
        kecil('{{ kemajuan }}', `text-align: center; font-weight: 600; color: ${D}`) + tombolDua('ulang', 'Mulai lagi'), '#d8ece3'), 'false'),
    ].join('')),
    skrip: `${alat}
const BARANG = [['kangkung', 'Kangkung', 'ikat', [3000, 2500, 3000], 9], ['tempe', 'Tempe', 'papan', [5000, 4500, 5000], 6], ['cabai', 'Cabai rawit', 'ons', [6000, 6500, 7000], 7], ['telur', 'Telur', 'butir', [2500, 2500, 2400], 20], ['bumbu', 'Bumbu kemasan', 'bungkus', [2500, 2500, 3000], 8]]
const PEDAGANG = [['Pak Darmo', 'Sayur dan bumbu, naik motor', '06.30', 'pedagang'], ['Bu Narti', 'Sayur, tahu, dan tempe', '07.00', 'gerobak'], ['Mas Yoga', 'Sayur dan ikan, naik pikap', '07.30', 'truk']]
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.awal = { l: 1, q: [2, 1, 1, 0, 1], cara: 'cepat', v: 0, beli: [] }; this.state = this.awal }
  isiLayar() {
    const { l, q, cara, v, beli } = this.state, ke = (x) => () => this.setState(x)
    const total = (i) => BARANG.reduce((a, b, j) => a + b[3][i] * q[j], 0)
    const ubah = (j, d) => () => this.setState({ q: q.map((x, i) => i === j ? Math.max(0, Math.min(20, x + d)) : x) })
    const orang = PEDAGANG.map(([n, k, j, g], i) => ({ n, k, j, g: '#g-' + g, total: rp(total(i)), ya: i === v, tepi: i === v ? '#174b3d' : 'transparent', klik: ke({ v: i }) }))
    const sudah = BARANG.filter((b, i) => beli.includes(i)).length
    return {
      l1: l === 1, l2: l === 2, l3: l === 3, l4: l === 4, ada: q.some(Boolean), kosong: !q.some(Boolean),
      barang: BARANG.map(([g, n, s], j) => ({ g: '#g-' + g, n, s, q: q[j], kurang: ubah(j, -1), tambah: ubah(j, 1) })),
      cara: pilih([['cepat', 'Pesan cepat'], ['sendiri', 'Pilih sendiri']], cara, (x) => this.setState({ cara: x, v: x === 'cepat' ? 0 : v })),
      ketCara: cara === 'cepat' ? 'Pedagang yang lewat paling pagi, dengan harga pasti tanpa tawar-menawar.' : 'Tiap pedagang menentukan harganya sendiri. Bandingkan, lalu pilih langganan Anda.',
      pedagang: cara === 'cepat' ? orang.slice(0, 1) : orang, nama: PEDAGANG[v][0], jam: PEDAGANG[v][2], total: rp(total(v)), kisaran: rp(Math.min(total(0), total(1), total(2))) + ' sampai ' + rp(Math.max(total(0), total(1), total(2))),
      titipan: BARANG.map(([g, n, s, h], j) => ({ n: n.toLowerCase(), s, q: q[j], h: rp(h[v] * q[j]) })).filter((x) => x.q),
      belanja: BARANG.map(([g, n, s, h, lain], j) => ({ g: '#g-' + g, n, s, jml: lain + q[j], t: q[j] ? 'termasuk ' + q[j] + ' dari Anda' : 'dari rumah lain', sudah: beli.includes(j), bg: beli.includes(j) ? '#d8ece3' : '#fffcf5', klik: ke({ beli: beli.includes(j) ? beli.filter((x) => x !== j) : [...beli, j] }) })),
      kemajuan: sudah === BARANG.length ? 'Semua sudah dibeli. Siap berangkat.' : sudah ? sudah + ' dari ' + BARANG.length + ' barang sudah dibeli' : 'Ketuk barang yang sudah dibeli',
      kePedagang: ke({ l: 2 }), keBarang: ke({ l: 1 }), kirim: ke({ l: 3 }), keSisi: ke({ l: 4 }), ulang: ke(this.awal),
    }
  }
}`,
  },

  pawonee: {
    judul: 'Pilih bahan yang ada, ide masaknya menyesuaikan',
    coba: ['Ketuk bahan yang ada di dapur Anda.', 'Buka satu masakan, lalu ubah jumlah porsinya.', 'Bahan yang kurang bisa dicatat untuk dititip.'],
    templat: bungkus('Pawonee', '#f8e2c9', ['kangkung', 'tempe', 'cabai', 'telur', 'bawang', 'tomat', 'wajan', 'piring'], [
      jika('l1', layar(h1('Besok masak apa?') + kecil('Ketuk bahan yang ada di rumah.', `color: ${D}`) + `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">${tiap('bahan', 'b', `<button type="button" onClick="{{ b.klik }}" aria-pressed="{{ b.ya }}" style="font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 14px; color: ${D}; background: {{ b.bg }}; border: 2px solid {{ b.tepi }}">${pic('{{ b.g }}', 42)}{{ b.n }}</button>`, 6)}</div>`,
        `<label style="display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: 15px; color: ${D}; cursor: pointer"><input type="checkbox" checked="{{ hindari }}" onChange="{{ gantiHindari }}" style="width: 22px; height: 22px; margin: 0; accent-color: ${H}">Ada yang alergi telur</label>` + tiap('masakan', 'm', `<button type="button" onClick="{{ m.klik }}" style="font: inherit; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 14px; padding: 14px; border: 0; border-radius: 18px; color: #33443c; background: ${KR}">${pic('{{ m.g }}', 56)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column"><b style="color: ${D}; font-weight: 700">{{ m.n }}</b><span style="font-size: 14px; color: {{ m.warna }}">{{ m.k }}</span></span><span style="flex: none; font-size: 14px; color: ${G}">{{ m.w }} menit</span></button>`, 4), '', '#f8e2c9')),
      jika('l2', layar(kembali('keAwal', 'Masakan lain') + `<div style="display: flex; align-items: center; gap: 14px">${pic('{{ g }}', 88)}<div style="display: flex; flex-direction: column; gap: 4px">${h1('{{ n }}')}${kecil('Sekitar {{ w }} menit', `color: ${D}`)}</div></div>`,
        `<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">${h2('Untuk berapa orang?')}${langkahAngka('kurangPorsi', '{{ porsi }}', 'tambahPorsi', 'porsi')}</div>` + kertas(tiap('takaran', 't', `<div style="display: flex; justify-content: space-between; gap: 12px; font-size: 15px"><span><b style="font-weight: 600; color: ${D}">{{ t.jml }}</b> {{ t.n }}</span><span style="flex: none; font-weight: 600; color: {{ t.warna }}">{{ t.ket }}</span></div>`, 4)) + h2('Cara memasak') + tiap('langkah', 's', `<button type="button" onClick="{{ s.klik }}" aria-pressed="{{ s.ya }}" style="font: inherit; font-size: 15px; text-align: left; cursor: pointer; display: flex; gap: 12px; min-height: 48px; padding: 12px 14px; border: 0; border-radius: 14px; color: ${D}; background: {{ s.bg }}"><b style="flex: none; width: 18px">{{ s.no }}</b><span>{{ s.t }}</span></button>`, 3),
        jika('adaKurang', tombol('titip', 'Catat {{ kurang }} untuk dititip')) + jika('dititip', kecil('Sudah masuk catatan titipan TitipO: {{ kurang }}.', `font-weight: 600; text-align: center; color: ${D}; padding: 12px 0`), 'false') + jika('lengkap', kecil('Semua bahan sudah ada. Ketuk langkah yang sudah selesai.', `text-align: center; font-weight: 600; color: ${D}; padding: 12px 0`), 'false'), '#f8e2c9'), 'false'),
    ].join('')),
    skrip: `${alat}
const BAHAN = { kangkung: ['Kangkung', 'ikat'], tempe: ['Tempe', 'papan'], telur: ['Telur', 'butir'], cabai: ['Cabai', 'buah'], bawang: ['Bawang merah', 'siung'], tomat: ['Tomat', 'buah'] }
const RESEP = [
  ['Tumis kangkung tempe', 15, 'wajan', { kangkung: 2, tempe: 1, cabai: 6, bawang: 4 }, ['Goreng tempe sebentar sampai kecokelatan, lalu sisihkan.', 'Tumis bawang dan cabai sampai harum.', 'Masukkan kangkung dan tempe. Aduk sebentar, beri garam, lalu angkat.']],
  ['Telur dadar bawang', 10, 'telur', { telur: 4, bawang: 4, cabai: 4 }, ['Iris bawang dan cabai tipis-tipis.', 'Kocok telur bersama irisan bumbu dan sedikit garam.', 'Goreng dengan api sedang sampai kedua sisinya matang.']],
  ['Sambal goreng tempe', 25, 'tempe', { tempe: 2, cabai: 10, bawang: 6, tomat: 1 }, ['Potong tempe kecil-kecil, lalu goreng sampai kering.', 'Haluskan cabai, bawang, dan tomat, lalu tumis sampai matang.', 'Masukkan tempe dan aduk sampai bumbunya rata.']],
  ['Telur balado', 25, 'piring', { telur: 4, cabai: 10, tomat: 2, bawang: 6 }, ['Rebus telur sampai matang, lalu kupas.', 'Haluskan cabai, tomat, dan bawang, lalu tumis sampai matang.', 'Masukkan telur dan masak sampai bumbunya meresap.']],
]
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.state = { ada: ['kangkung', 'tempe', 'cabai', 'bawang'], hindari: false, r: null, porsi: 4, selesai: [], titip: false } }
  isiLayar() {
    const s = this.state, kurang = (r) => Object.keys(r[3]).filter((k) => !s.ada.includes(k)), ubah = (k) => this.setState(k)
    const r = RESEP[s.r ?? 0], kr = kurang(r), nama = (x) => x.map((k) => BAHAN[k][0].toLowerCase()).join(' dan ')
    const angka = (n) => { const x = Math.max(.5, Math.round(n * 2) / 2); return (Math.floor(x) || '') + (x % 1 ? '½' : '') }
    return {
      l1: s.r === null, l2: s.r !== null, hindari: s.hindari, gantiHindari: () => ubah({ hindari: !s.hindari }),
      bahan: Object.entries(BAHAN).map(([k, [n]]) => { const ya = s.ada.includes(k); return { n, g: '#g-' + k, ya, bg: ya ? '#fffcf5' : 'transparent', tepi: ya ? '#174b3d' : 'rgba(16, 55, 47, .2)', klik: () => ubah({ ada: ya ? s.ada.filter((x) => x !== k) : [...s.ada, k] }) } }),
      masakan: RESEP.map((x, i) => ({ x, i, k: kurang(x) })).filter(({ x }) => !(s.hindari && x[3].telur)).sort((a, b) => a.k.length - b.k.length).map(({ x, i, k }) => ({ n: x[0], w: x[1], g: '#g-' + x[2], k: !k.length ? 'Semua bahan ada' : k.length > 2 ? 'Kurang ' + k.length + ' bahan' : 'Kurang ' + nama(k), warna: k.length ? '#8a4522' : '#1f6a45', klik: () => ubah({ r: i, porsi: 4, selesai: [], titip: false }) })),
      g: '#g-' + r[2], n: r[0], w: r[1], porsi: s.porsi, keAwal: () => ubah({ r: null }),
      kurangPorsi: () => ubah({ porsi: Math.max(1, s.porsi - 1) }), tambahPorsi: () => ubah({ porsi: Math.min(8, s.porsi + 1) }),
      takaran: Object.entries(r[3]).map(([k, q]) => ({ n: BAHAN[k][1] + ' ' + BAHAN[k][0].toLowerCase(), jml: angka(q * s.porsi / 4), ket: s.ada.includes(k) ? 'Ada' : 'Kurang', warna: s.ada.includes(k) ? '#1f6a45' : '#8a4522' })),
      langkah: r[4].map((t, i) => { const ya = s.selesai.includes(i); return { t, no: ya ? '✓' : i + 1, ya, bg: ya ? '#f8e2c9' : '#fffcf5', klik: () => ubah({ selesai: ya ? s.selesai.filter((x) => x !== i) : [...s.selesai, i] }) } }),
      kurang: nama(kr), adaKurang: kr.length > 0 && !s.titip, dititip: kr.length > 0 && s.titip, lengkap: !kr.length, titip: () => ubah({ titip: true }),
    }
  }
}`,
  },

  pedaree: {
    judul: 'Isi dapur berkurang, daftar belanja terisi sendiri',
    coba: ['Lihat bahan yang perlu dipakai lebih dulu.', 'Kurangi stok sampai menipis.', 'Buka “Belanja”, lalu tandai yang sudah dibeli.'],
    templat: bungkus('Pedaree', '#e8e8d8', ['kangkung', 'tempe', 'telur', 'cabai', 'beras', 'bumbu', 'kulkas', 'rak'], [
      jika('l1', layar(h1('Isi dapur hari ini') + `<div style="display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 18px; background: ${H}; color: #ffffff"><span style="display: flex; flex: none; padding: 8px; border-radius: 14px; background: ${KR}">${pic('{{ dulu.g }}', 48)}</span><div style="flex: 1 1 0; min-width: 0"><div style="font-size: 14px">Pakai lebih dulu</div><div style="font-size: 20px; font-weight: 700">{{ dulu.n }}</div><div style="font-size: 14px">{{ dulu.k }}</div></div></div>` + pilihan('tempat', 3),
        tiap('stok', 'b', `<div style="display: flex; align-items: center; gap: 12px">${pic('{{ b.g }}')}<div style="flex: 1 1 0; min-width: 0"><div style="font-weight: 600; color: ${D}">{{ b.n }} ({{ b.s }})</div><div style="font-size: 14px; color: {{ b.warna }}">{{ b.k }}</div></div>${langkahAngka('b.kurang', '{{ b.q }}', 'b.tambah', '{{ b.n }}')}</div>`, 5), '', '#e8e8d8')),
      jika('l2', layar(h1('Perlu dibeli') + kecil('Terisi dari stok yang menipis. Tidak ada yang dipesan otomatis.', `color: ${D}`),
        tiap('belanja', 'b', `<button type="button" onClick="{{ b.klik }}" aria-pressed="{{ b.ya }}" style="font: inherit; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 14px 8px 8px; border: 0; border-radius: 16px; color: #33443c; background: {{ b.bg }}">${pic('{{ b.g }}', 44)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column"><b style="color: ${D}; font-weight: 600">{{ b.n }}</b><span style="font-size: 14px; color: ${G}">Sisa {{ b.q }}, beli {{ b.beli }} {{ b.s }}</span></span><span style="flex: none; font-size: 14px; font-weight: 600; color: ${D}">{{ b.t }}</span></button>`, 2) + jika('cukup', kertas(h2('Stok masih cukup') + kecil('Kurangi stok di “Isi dapur” untuk melihat daftar ini terisi.')), 'false') + jika('adaTanda', tombol('masuk', 'Masukkan ke stok'), 'false'), '', '#e8e8d8'), 'false'),
      menuBawah,
    ].join('')),
    skrip: `${alat}
const BAHAN = [['kangkung', 'Kangkung', 'ikat', 1, 2, 'kulkas', 1], ['tempe', 'Tempe', 'papan', 1, 2, 'kulkas', 2], ['telur', 'Telur', 'butir', 4, 10, 'kulkas', 12], ['cabai', 'Cabai rawit', 'ons', 1, 2, 'kulkas', 5], ['beras', 'Beras', 'kg', 2, 5, 'rak', 60], ['bumbu', 'Bumbu kemasan', 'bungkus', 1, 4, 'rak', 180]]
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.state = { q: [2, 2, 3, 3, 4, 3], l: 'isi', di: 'semua', tanda: [], baru: [] } }
  isiLayar() {
    const { q, l, di, tanda, baru } = this.state, ubah = (x) => this.setState(x)
    const ganti = (i, d) => () => ubah({ q: q.map((x, j) => i === j ? Math.max(0, Math.min(30, x + d)) : x) })
    const hari = (i) => baru.includes(i) ? BAHAN[i][6] + 3 : BAHAN[i][6]
    const semua = BAHAN.map(([g, n, s, min, beli, t], i) => ({ i, g: '#g-' + g, n, s, beli, t, q: q[i], tipis: q[i] <= min, h: hari(i) }))
    const dulu = semua.filter((b) => b.q).sort((a, b) => a.h - b.h)[0], perlu = semua.filter((b) => b.tipis)
    const teks = (b) => !b.q ? 'Habis' : b.tipis ? 'Mulai menipis' : b.h < 3 ? 'Baik sampai ' + (b.h === 1 ? 'besok' : 'lusa') : 'Masih cukup'
    return {
      l1: l === 'isi', l2: l === 'beli',
      dulu: dulu ? { g: dulu.g, n: dulu.n, k: dulu.h === 1 ? 'Sebaiknya dimasak besok' : 'Perkiraan masih baik ' + dulu.h + ' hari lagi' } : { g: '#g-kulkas', n: 'Dapur kosong', k: 'Isi stok lewat daftar belanja' },
      tempat: pilih([['semua', 'Semua'], ['kulkas', 'Kulkas'], ['rak', 'Rak']], di, (x) => ubah({ di: x })),
      stok: semua.filter((b) => di === 'semua' || b.t === di).map((b) => ({ ...b, k: teks(b), warna: b.tipis ? '#8a4522' : '#4f5c54', kurang: ganti(b.i, -1), tambah: ganti(b.i, 1) })),
      belanja: perlu.map((b) => { const ya = tanda.includes(b.i); return { ...b, ya, t: ya ? 'Sudah dibeli' : '', bg: ya ? '#dfe3c4' : '#fffcf5', klik: () => ubah({ tanda: ya ? tanda.filter((x) => x !== b.i) : [...tanda, b.i] }) } }),
      cukup: !perlu.length, adaTanda: perlu.some((b) => tanda.includes(b.i)),
      masuk: () => { const beli = perlu.filter((b) => tanda.includes(b.i)).map((b) => b.i); ubah({ q: q.map((x, i) => beli.includes(i) ? x + BAHAN[i][4] : x), baru: [...baru, ...beli], tanda: [], l: 'isi', di: 'semua' }) },
      menu: [['isi', 'Isi dapur'], ['beli', 'Belanja (' + perlu.length + ')']].map(([id, t]) => ({ t, ya: l === id, bg: l === id ? '#e8e8d8' : 'transparent', klik: () => ubah({ l: id }) })),
    }
  }
}`,
  },

  lumbung: {
    judul: 'Panen ditimbang, harganya terbuka, buktinya langsung jadi',
    coba: ['Pilih hasil panen dan atur beratnya.', 'Ganti mutunya dan perhatikan harganya.', 'Simpan setoran, lalu lihat stok lumbung bertambah.'],
    templat: bungkus('Lumbung', '#dcead0', ['cabai', 'bawang', 'kangkung', 'timbangan', 'surat'], [
      jika('l1', layar(h1('Terima setoran panen') + kecil('Petani: Pak Karso. Dicatat oleh pengelola lumbung.', `color: ${D}`) + `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">${tiap('hasil', 'b', `<button type="button" onClick="{{ b.klik }}" aria-pressed="{{ b.ya }}" style="font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 4px; border-radius: 14px; color: ${D}; background: {{ b.bg }}; border: 2px solid {{ b.tepi }}">${pic('{{ b.g }}', 52)}{{ b.n }}</button>`)}</div>`,
        `<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 18px; border-radius: 20px; background: ${D}; color: #ffffff">${bulat('kurang', '−', 'Kurangi berat')}<div style="text-align: center"><div style="font-family: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 52px; line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums">{{ kg }}</div><div style="font-size: 15px">kilogram</div></div>${bulat('tambah', '+', 'Tambah berat')}</div>` + h2('Mutu hasil sortir') + pilihan('mutu', 3) + kecil('{{ ketMutu }}'),
        kiriKanan('{{ harga }} per kg', '{{ total }}', true) + tombol('simpan', 'Simpan dan beri bukti'), '#dcead0')),
      jika('l2', layar(h1('Bukti timbang') + kecil('Petani menyimpan salinan yang sama.', `color: ${D}`),
        kertas(`<div style="display: flex; align-items: center; gap: 14px">${pic('{{ g }}', 64)}<div>${h2('{{ n }}')}${kecil('Lot {{ lot }}')}</div></div>` + kiriKanan('Petani', 'Pak Karso') + kiriKanan('Berat bersih', '{{ kg }} kg') + kiriKanan('Mutu', '{{ m }}') + kiriKanan('Harga per kg', '{{ harga }}') + `<div style="border-top: 1px dashed #94704c; padding-top: 12px">${kiriKanan('Diterima petani', '{{ total }}', true)}</div>`) + kecil('Biaya antar ditagih ke pembeli dan tidak memotong uang petani.'),
        tombol('keStok', 'Lihat stok lumbung') + tombolDua('lagi', 'Setoran berikutnya'), '#dcead0'), 'false'),
      jika('l3', layar(kembali('lagi', 'Setoran baru') + h1('Stok dan titipan besok') + kecil('Pedagang keliling sudah menitip sejumlah ini.', `color: ${D}`),
        tiap('stok', 'b', `<div style="display: flex; align-items: center; gap: 12px">${pic('{{ b.g }}')}<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px"><div style="display: flex; justify-content: space-between; gap: 8px"><b style="font-weight: 600; color: ${D}">{{ b.n }}</b><span style="font-size: 14px">{{ b.q }} dari {{ b.butuh }} kg</span></div><div style="height: 12px; border-radius: 6px; overflow: hidden; background: #e3d9c3"><div style="height: 12px; width: {{ b.p }}; background: ${H}"></div></div><span style="font-size: 14px; color: {{ b.warna }}">{{ b.k }}</span></div></div>`), '', '#dcead0'), 'false'),
    ].join('')),
    skrip: `${alat}
const HASIL = [['cabai', 'Cabai rawit', 32000, 12, 30], ['bawang', 'Bawang merah', 28000, 18, 25], ['kangkung', 'Kangkung', 5000, 22, 40]]
const MUTU = { A: [1, 'Segar, utuh, dan ukurannya seragam. Dibayar 100% harga papan.'], B: [.85, 'Masih segar, ukurannya campur. Dibayar 85% harga papan.'], C: [.65, 'Ada yang lecet, cocok untuk diolah. Dibayar 65% harga papan.'] }
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.state = { l: 1, i: 0, kg: 10, m: 'A', stok: HASIL.map((h) => h[3]), no: 1 } }
  isiLayar() {
    const { l, i, kg, m, stok, no } = this.state, ubah = (x) => this.setState(x), h = HASIL[i], harga = h[2] * MUTU[m][0]
    return {
      l1: l === 1, l2: l === 2, l3: l === 3, kg, m, g: '#g-' + h[0], n: h[1], harga: rp(harga), total: rp(harga * kg), lot: 'CTH-00' + no,
      hasil: HASIL.map(([g, n], j) => ({ g: '#g-' + g, n, ya: i === j, bg: i === j ? '#fffcf5' : 'transparent', tepi: i === j ? '#174b3d' : 'rgba(16, 55, 47, .2)', klik: () => ubah({ i: j }) })),
      kurang: () => ubah({ kg: Math.max(1, kg - 1) }), tambah: () => ubah({ kg: Math.min(99, kg + 1) }),
      mutu: pilih([['A', 'Mutu A'], ['B', 'Mutu B'], ['C', 'Mutu C']], m, (x) => ubah({ m: x })), ketMutu: MUTU[m][1],
      simpan: () => ubah({ l: 2, stok: stok.map((x, j) => j === i ? x + kg : x) }), keStok: () => ubah({ l: 3 }),
      lagi: () => ubah({ l: 1, i: (i + 1) % 3, kg: 10, m: 'A', no: no + 1 }),
      stok: HASIL.map(([g, n, , , butuh], j) => ({ g: '#g-' + g, n, q: stok[j], butuh, p: Math.min(100, stok[j] / butuh * 100) + '%', k: stok[j] >= butuh ? 'Titipan besok sudah terpenuhi' : 'Masih kurang ' + (butuh - stok[j]) + ' kg', warna: stok[j] >= butuh ? '#1f6a45' : '#8a4522' })),
    }
  }
}`,
  },

  pasaree: {
    judul: 'Bandingkan lapak, termasuk bagian yang diterima petani',
    coba: ['Urutkan lapak menurut harga atau bagian petani.', 'Buka satu lapak dan lihat rincian harganya.', 'Atur jumlahnya, lalu periksa total sebelum memesan.'],
    templat: bungkus('Pasaree', '#f5ded0', ['beras', 'karung', 'kios', 'gudang'], [
      jika('l1', layar(h1('Beras dari lumbung desa') + kecil('Harga yang tampil sama dengan harga yang dibayar.', `color: ${D}`) + pilihan('urut', 3),
        tiap('lapak', 'p', `<button type="button" onClick="{{ p.klik }}" style="font: inherit; text-align: left; cursor: pointer; display: flex; flex-direction: column; gap: 12px; padding: 16px; border: 0; border-radius: 18px; color: #33443c; background: ${KR}"><span style="display: flex; align-items: center; gap: 14px">${pic('{{ p.g }}', 60)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column"><b style="font-weight: 700; color: ${D}">{{ p.n }}</b><span style="font-size: 14px; color: ${G}">{{ p.k }}</span></span><span style="flex: none; text-align: right"><b style="display: block; font-size: 18px; color: ${D}">{{ p.harga }}</b><span style="font-size: 14px; color: ${G}">per kg</span></span></span><span style="font-size: 14px; font-weight: 600; color: #8a4522">Petani menerima {{ p.petani }} ({{ p.persen }})</span><span style="margin-top: -8px; font-size: 14px">Ongkir {{ p.ongkir }}</span></button>`), '', '#f5ded0')),
      jika('l2', layar(kembali('keLapak', 'Lapak lain') + `<div style="display: flex; align-items: center; gap: 14px">${pic('{{ g }}', 84)}<div style="display: flex; flex-direction: column; gap: 4px">${h1('{{ n }}')}${kecil('{{ k }}', `color: ${D}`)}</div></div>`,
        h2('Ke mana {{ harga }} per kg pergi?') + `<div style="display: flex; height: 40px; border-radius: 12px; overflow: hidden"><div style="width: {{ persen }}; background: ${H}"></div><div style="flex: 1 1 0; background: #e58a4b"></div></div>` + `<div style="display: flex; justify-content: space-between; gap: 16px; font-size: 14px"><span><b style="display: block; color: ${H}">{{ petani }}</b>diterima petani</span><span style="text-align: right"><b style="display: block; color: #8a4522">{{ sisa }}</b>giling, kemas, dan lapak</span></div>` + `<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">${h2('Jumlah (kg)')}${langkahAngka('kurang', '{{ kg }}', 'tambah', 'jumlah')}</div>` + kertas(kiriKanan('Beras {{ kg }} kg', '{{ barang }}') + kiriKanan('Ongkir', '{{ ongkir }}') + kiriKanan('Biaya layanan', '{{ layanan }}') + `<div style="border-top: 1px solid ${GR}; padding-top: 12px">${kiriKanan('Total', '{{ total }}', true)}</div>`),
        tombol('pesan', 'Pesan {{ total }}'), '#f5ded0'), 'false'),
      jika('l3', layar(h1('Pesanan diterima {{ n }}') + kecil('Ini hanya contoh. Tidak ada pesanan atau pembayaran sungguhan.', `color: ${D}`),
        kertas(kiriKanan('Beras {{ kg }} kg', '{{ barang }}') + kiriKanan('Bagian petani', '{{ bagianPetani }}') + kiriKanan('Total dibayar', '{{ total }}', true)) + h2('Berikutnya') + kecil('Lapak menyiapkan beras, lalu mengirimnya bersama perjalanan Lumbung yang sudah terjadwal.'),
        tombol('keLapak', 'Bandingkan lapak lagi'), '#f5ded0'), 'false'),
    ].join('')),
    skrip: `${alat}
const LAPAK = [['Lumbung Desa Mekar', 'Beras medium, panen bulan ini', 13500, 10300, 12000, 'gudang'], ['Lumbung Tani Jaya', 'Beras medium, giling pekan ini', 14000, 11200, 8000, 'karung'], ['Kios Bu Ratna', 'Beras pulen, kemasan 5 kg', 14800, 11100, 6000, 'kios']]
const LAYANAN = 2000
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.state = { l: 1, urut: 'harga', i: 1, kg: 5 } }
  isiLayar() {
    const { l, urut, i, kg } = this.state, ubah = (x) => this.setState(x), p = LAPAK[i], persen = (x) => Math.round(x[3] / x[2] * 100) + '%'
    const nilai = { harga: (x) => x[2], petani: (x) => -x[3] / x[2], ongkir: (x) => x[4] }[urut], total = p[2] * kg + p[4] + LAYANAN
    return {
      l1: l === 1, l2: l === 2, l3: l === 3, urut: pilih([['harga', 'Harga'], ['petani', 'Bagian petani'], ['ongkir', 'Ongkir']], urut, (x) => ubah({ urut: x })),
      lapak: LAPAK.map((x, j) => ({ x, j })).sort((a, b) => nilai(a.x) - nilai(b.x)).map(({ x, j }) => ({ n: x[0], k: x[1], harga: rp(x[2]), petani: rp(x[3]), persen: persen(x), ongkir: rp(x[4]), g: '#g-' + x[5], klik: () => ubah({ l: 2, i: j, kg: 5 }) })),
      n: p[0], k: p[1], g: '#g-' + p[5], harga: rp(p[2]), petani: rp(p[3]), sisa: rp(p[2] - p[3]), persen: persen(p), kg, barang: rp(p[2] * kg), ongkir: rp(p[4]), layanan: rp(LAYANAN), total: rp(total), bagianPetani: rp(p[3] * kg),
      kurang: () => ubah({ kg: Math.max(1, kg - 1) }), tambah: () => ubah({ kg: Math.min(50, kg + 1) }), keLapak: () => ubah({ l: 1 }), pesan: () => ubah({ l: 3 }),
    }
  }
}`,
  },

  titeny: {
    judul: 'Satu grafik harga, saran berbeda untuk tiap peran',
    coba: ['Ganti bahan yang ingin dilihat.', 'Ketuk batang untuk membaca harga hariannya.', 'Pilih peran Anda dan baca sarannya.'],
    templat: bungkus('Titeny', '#f2e8bf', ['cabai', 'bawang', 'tomat', 'grafik'],
      layar(h1('{{ kepala }}') + pilihan('bahan', 3),
        `<div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px"><div><div style="font-size: 14px; color: ${G}">{{ hari }}</div><div style="font-family: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 34px; line-height: 1.1; font-weight: 700; color: ${D}">{{ harga }}</div><div style="font-size: 14px; color: ${G}">{{ jenis }}</div></div>${pic('{{ g }}', 72)}</div>` + `<div style="display: flex; align-items: flex-end; gap: 5px; height: 170px">${tiap('batang', 'b', `<button type="button" aria-label="{{ b.label }}" aria-pressed="{{ b.ya }}" onClick="{{ b.klik }}" style="flex: 1 1 0; min-width: 0; height: 170px; padding: 0; border: 0; cursor: pointer; background: transparent; display: flex; align-items: flex-end"><span style="display: block; width: 100%; height: {{ b.t }}; border-radius: 6px 6px 0 0; background: {{ b.w }}; outline: {{ b.garis }}"></span></button>`, 10)}</div>` + `<div style="display: flex; justify-content: space-between; gap: 12px; font-size: 14px"><span style="display: flex; align-items: center; gap: 8px"><span style="width: 14px; height: 14px; border-radius: 4px; background: ${H}"></span>7 hari terakhir</span><span style="display: flex; align-items: center; gap: 8px"><span style="width: 14px; height: 14px; border-radius: 4px; background: #d79b2b"></span>Perkiraan 3 hari</span></div>` + h2('Saya seorang') + pilihan('peran', 3) + `<div style="padding: 16px; border-radius: 18px; background: #f2e8bf; color: ${D}"><p style="margin: 0; font-size: 17px; line-height: 1.45">{{ saran }}</p></div>` + kecil('Perkiraan bisa salah. Dalam contoh ini, tebakan sebelumnya meleset rata-rata {{ meleset }}. Keputusan tetap di tangan Anda.'), '', '#f2e8bf')),
    skrip: `${alat}
const DATA = {
  cabai: ['Cabai rawit', [41, 43, 46, 44, 42, 39, 38, 36, 35, 34], '9%'],
  bawang: ['Bawang merah', [30, 30, 31, 32, 33, 33, 34, 35, 35, 36], '6%'],
  tomat: ['Tomat', [12, 12, 11, 11, 12, 12, 12, 12, 12, 12], '7%'],
}
const SARAN = {
  turun: { petani: 'Harganya cenderung turun. Kalau panen sudah siap, menjual lebih awal bisa dipertimbangkan.', pedagang: 'Belanja secukupnya untuk besok. Stok yang disimpan bisa kalah murah.', ibu: 'Kalau belum mendesak, menunggu dua atau tiga hari mungkin lebih hemat.' },
  naik: { petani: 'Harganya cenderung naik. Kalau hasil panen tahan disimpan, menunggu sebentar bisa dipertimbangkan.', pedagang: 'Kabari pelanggan lebih awal bahwa harganya mungkin naik.', ibu: 'Beli secukupnya sekarang bila memang akan dipakai pekan ini.' },
  tetap: { petani: 'Harganya cenderung tetap. Pilih waktu jual menurut kesegaran panen.', pedagang: 'Belanja seperti biasa, lalu sesuaikan dengan titipan pelanggan.', ibu: 'Tidak perlu terburu-buru. Beli saat dibutuhkan.' },
}
class Component extends DCLogic {MESIN
  constructor(p) { super(p); this.state = { b: 'cabai', h: 9, r: 'petani' } }
  isiLayar() {
    const { b, h, r } = this.state, ubah = (x) => this.setState(x), [nama, data, meleset] = DATA[b], beda = data[9] - data[6], arah = beda < 0 ? 'turun' : beda > 0 ? 'naik' : 'tetap', maks = Math.max(...data)
    const hari = (i) => i === 6 ? 'Hari ini' : i < 6 ? (6 - i) + ' hari lalu' : (i - 6) + ' hari lagi'
    return {
      kepala: nama + (arah === 'tetap' ? ' diperkirakan tetap' : ' diperkirakan ' + arah), g: '#g-' + b, hari: hari(h), harga: rp(data[h] * 1000), jenis: (h > 6 ? 'Perkiraan' : 'Harga') + ' per kg', meleset,
      bahan: pilih([['cabai', 'Cabai'], ['bawang', 'Bawang'], ['tomat', 'Tomat']], b, (x) => ubah({ b: x })),
      peran: pilih([['petani', 'Petani'], ['pedagang', 'Pedagang'], ['ibu', 'Pembeli']], r, (x) => ubah({ r: x })), saran: SARAN[arah][r],
      batang: data.map((x, i) => ({ label: hari(i) + ', ' + rp(x * 1000), ya: i === h, t: Math.round(x / maks * 160) + 'px', w: i > 6 ? '#d79b2b' : '#174b3d', garis: i === h ? '3px solid #d9583b' : 'none', klik: () => ubah({ h: i }) })),
    }
  }
}`,
  },
}

const latar = { titipo: '#d8ece3', pawonee: '#f8e2c9', pedaree: '#e8e8d8', lumbung: '#dcead0', pasaree: '#f5ded0', titeny: '#f2e8bf' }
for (const [k, p] of Object.entries(purwarupa)) {
  // Warna dasar ditukar dengan palet divisi dari src/divisi.js, sama dengan situsnya.
  const { aksen, warna: w } = divisi[k], tukar = { [H]: w.utama, [D]: w.tua, [latar[k]]: aksen }
  const warnai = (t) => t.replace(/#[0-9a-f]{6}/gi, (x) => tukar[x.toLowerCase()] ?? x)
  p.templat = warnai(p.templat)
  p.skrip = warnai(p.skrip.replace('{MESIN', () => '{' + mesin(k, latar[k])))
}

/** Templat menjadi pohon: teks, atau [tag, atribut, anak]. Isi svg data-sprite dibiarkan mentah. */
export function pohon(templat) {
  const akar = ['', {}, []], tumpuk = [akar], kosong = ['input', 'img', 'br'], pola = /<\/([\w-]+)>|<([\w-]+)((?:\s+[\w-]+="[^"]*")*)\s*(\/?)>|([^<]+)/gy
  let a
  while (pola.lastIndex < templat.length) {
    const di = pola.lastIndex
    if (!(a = pola.exec(templat))) throw new Error(`Templat rusak: ${templat.slice(di, di + 80)}`)
    const [, tutup, tag, atribut, tunggal, teks] = a, atas = tumpuk.at(-1)
    if (teks) { atas[2].push(teks); continue }
    if (tutup) { if (atas[0] !== tutup) throw new Error(`Penutup salah: </${tutup}> untuk <${atas[0]}>`); tumpuk.pop(); continue }
    const simpul = [tag, Object.fromEntries([...atribut.matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]])), []]
    atas[2].push(simpul)
    if (simpul[1]['data-sprite']) {
      const akhir = templat.indexOf('</svg>', pola.lastIndex)
      simpul[1].mentah = templat.slice(pola.lastIndex, akhir)
      pola.lastIndex = akhir + 6
    } else if (!tunggal && !kosong.includes(tag)) tumpuk.push(simpul)
  }
  if (tumpuk.length > 1) throw new Error(`Belum ditutup: <${tumpuk.at(-1)[0]}>`)
  return akar[2]
}
