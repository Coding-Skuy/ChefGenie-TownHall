// Menggambar poster bermerek di kanvas. Setiap teks mengecil sampai muat di kotaknya.
export const UKURAN = { cerita: [1080, 1920], feed: [1080, 1350], kartu: [1200, 630] }
/** Ruang untuk potret blok artikel di tiap bentuk poster. */
export const RUANG = { cerita: { w: 960, h: 1010 }, feed: { w: 960, h: 960 } }
export const TATA = [['foto', 'Foto'], ['kartu', 'Kartu'], ['belah', 'Belah'], ['poster', 'Poster'], ['kutipan', 'Kutipan'], ['minimal', 'Minimal']]
export const WARNA = [
  { id: 'krem', nama: 'Krem', bg: '#FAF5E9', judul: '#10372F', teks: '#33443C', aksen: '#EABF62', pil: '#DCEACD', diPil: '#10372F' },
  { id: 'hutan', nama: 'Gelap', bg: '#174B3D', judul: '#FAF5E9', teks: '#E6EAD8', aksen: '#EABF62', pil: '#EABF62', diPil: '#10372F' },
  { id: 'emas', nama: 'Emas', bg: '#EABF62', judul: '#10372F', teks: '#10372F', aksen: '#174B3D', pil: '#174B3D', diPil: '#FAF5E9' },
  { id: 'divisi', nama: 'Divisi', bg: '', judul: '#10372F', teks: '#33443C', aksen: '#174B3D', pil: '#FFFCF5', diPil: '#10372F' },
]
const JUDUL = '"Plus Jakarta Sans Variable", sans-serif', TEKS = '"Inter Variable", sans-serif'
export const fJudul = (s) => `750 ${s}px ${JUDUL}`, fTeks = (s) => `400 ${s}px ${TEKS}`, fTebal = (s) => `600 ${s}px ${TEKS}`

const simpanan = {}
export const muat = (src) => (simpanan[src] ??= new Promise((ya, tidak) => { const i = new Image(); i.onload = () => ya(i); i.onerror = tidak; i.src = src }))

export function baris(c, teks, w) {
  const hasil = []
  for (const bagian of teks.split('\n')) {
    let kini = ''
    for (const kata of bagian.split(/\s+/).filter(Boolean)) {
      const coba = kini ? `${kini} ${kata}` : kata
      if (!kini || c.measureText(coba).width <= w) kini = coba
      else { hasil.push(kini); kini = kata }
    }
    if (kini) hasil.push(kini)
  }
  return hasil
}
export function potong(c, t, w) {
  if (c.measureText(t).width <= w) return t
  while (t.length > 1 && c.measureText(`${t}…`).width > w) t = t.slice(0, -1)
  return `${t.trimEnd()}…`
}
export function pas(c, teks, huruf, w, h, maks, min, jarak) {
  for (let s = Math.round(maks); s >= min; s -= 2) {
    c.font = huruf(s)
    const b = baris(c, teks, w)
    if (b.length * s * jarak <= h && b.every((x) => c.measureText(x).width <= w)) return { s, b }
  }
  c.font = huruf(min)
  const semua = baris(c, teks, w), n = Math.max(1, Math.floor(h / (min * jarak)))
  const b = semua.slice(0, n).map((x) => potong(c, x, w))
  if (semua.length > n) b[n - 1] = potong(c, `${semua[n - 1]} ${semua[n]}`, w)
  return { s: min, b }
}
export const tulis = (c, b, x, y, s, jarak) => { b.forEach((t, i) => c.fillText(t, x, y + s * .86 + i * s * jarak)); return y + b.length * s * jarak }

export function foto(c, img, x, y, w, h) {
  const k = Math.max(w / img.width, h / img.height), sw = w / k, sh = h / k
  c.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h)
}
export const kotak = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r) }

/** Pil, judul, dan ringkasan di dalam satu kotak. `rata` "bawah" menempelkan isi ke dasar kotak. */
function isi(c, o, p, k, { maks, s, min = 30, rata }) {
  const sp = 27 * s, tp = sp * 2, kutip = o.kutipan
  const judul = kutip ? `“${o.judul}”` : o.judul
  const sub = kutip ? `Dari: ${o.sumber}` : o.sub
  const ds = 33 * s, dl = 1.42
  c.font = fTeks(ds)
  const adaSub = sub ? baris(c, sub, k.w) : []
  const hSub = adaSub.length ? Math.min(adaSub.length, 4) * ds * dl + 24 * s : 0
  const ruang = k.h - tp - 26 * s
  const j = pas(c, judul, fJudul, k.w, Math.max(ruang - hSub, ruang * .6), maks, min, 1.13)
  const sisa = ruang - j.b.length * j.s * 1.13 - 24 * s
  const n = Math.min(4, adaSub.length, Math.floor(sisa / (ds * dl)))
  const tinggi = tp + 26 * s + j.b.length * j.s * 1.13 + (n > 0 ? 24 * s + n * ds * dl : 0)
  let y = rata === 'bawah' ? k.y + k.h - tinggi : rata === 'tengah' ? k.y + (k.h - tinggi) / 2 : k.y
  c.font = fTebal(sp)
  const lab = potong(c, o.label, k.w - sp * 1.8)
  c.fillStyle = p.pil; kotak(c, k.x, y, c.measureText(lab).width + sp * 1.8, tp, tp); c.fill()
  c.fillStyle = p.diPil; c.fillText(lab, k.x + sp * .9, y + tp * .5 + sp * .36)
  y += tp + 26 * s
  c.fillStyle = p.judul; c.font = fJudul(j.s); y = tulis(c, j.b, k.x, y, j.s, 1.13)
  if (n > 0) {
    const b = adaSub.slice(0, n)
    c.font = fTeks(ds); if (adaSub.length > n) b[n - 1] = potong(c, `${b[n - 1]} ${adaSub[n]}`, k.w)
    c.fillStyle = p.teks; tulis(c, b, k.x, y + 24 * s, ds, dl)
  }
}

function kaki(c, o, p, x, y, w, s) {
  const t = 62 * s
  c.drawImage(o.gambarLogo, x, y, t, t)
  c.fillStyle = p.judul; c.font = fJudul(34 * s); c.fillText(o.nama, x + 84 * s, y + 27 * s)
  c.fillStyle = p.teks; c.font = fTeks(23 * s); c.fillText(potong(c, o.alamat, w - 84 * s), x + 84 * s, y + 59 * s)
}

export const muatHuruf = () => Promise.all([fJudul(60), fTebal(30), fTeks(30)].map((f) => document.fonts.load(f)))
/** Warna pilihan untuk satu divisi: hijau dasar ditukar dengan palet divisi. */
export function warnai(warna, o) {
  const tukar = { '#174B3D': o.palet.utama, '#10372F': o.palet.tua, '#EABF62': o.palet.emas }
  return Object.fromEntries(Object.entries({ ...warna, bg: warna.bg || o.aksen }).map(([k, v]) => [k, tukar[v] ?? v]))
}

export async function gambar(o, warna, format, tata) {
  const [W, H] = UKURAN[format]
  await muatHuruf()
  const img = await muat(o.foto)
  o.gambarLogo = await muat(o.logo)
  const p = warnai(warna, o)
  const cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = cv.getContext('2d')
  const lebar = format === 'kartu', cerita = format === 'cerita'
  const s = lebar ? .74 : cerita ? 1.12 : 1, sisi = lebar ? 54 : 80
  // Di Story, 250 px teratas tertutup nama akun dan 340 px terbawah untuk stiker tautan dan balasan.
  const atas = cerita ? 260 : sisi, yKaki = cerita ? 1500 : H - sisi - 62 * s
  const A = { x: sisi, y: atas, w: W - 2 * sisi, h: yKaki - 40 * s - atas }
  const setengah = { ...A, w: W * .52 - sisi }
  const maks = lebar ? 62 : cerita ? 92 : 80
  c.fillStyle = p.bg; c.fillRect(0, 0, W, H)
  const kakiBiasa = (w = A.w) => kaki(c, o, p, sisi, yKaki, w, s)

  if (o.blok) {
    const r = RUANG[format], k = Math.min(r.w / o.blok.width, r.h / o.blok.height), w = o.blok.width * k, h = o.blok.height * k
    const y0 = atas - (cerita ? 0 : 20), x = (W - w) / 2, y = y0 + (r.h - h) / 2
    c.save(); c.shadowColor = 'rgba(16,55,47,.16)'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.fillStyle = '#FFFCF5'; kotak(c, x + 2, y + 2, w - 4, h - 4, 20 * k * 2.5); c.fill(); c.restore()
    c.drawImage(o.blok, x, y, w, h)
    const f = pas(c, `Dari: ${o.sumber}${o.konfirmasi ? ' (perlu dikonfirmasi ahli)' : ''}`, fTebal, A.w, 100 * s, 34 * s, 24, 1.3)
    c.fillStyle = p.teks; c.font = fTebal(f.s); tulis(c, f.b, sisi, y0 + r.h + 34, f.s, 1.3); kakiBiasa()
  } else if (tata === 'foto') {
    const h = cerita ? 960 : 660, x0 = W * .54
    foto(c, img, lebar ? x0 : 0, 0, lebar ? W - x0 : W, lebar ? H : h)
    const g = lebar ? c.createLinearGradient(x0, 0, x0 + 150, 0) : c.createLinearGradient(0, h - 200, 0, h)
    g.addColorStop(lebar ? 0 : 1, p.bg); g.addColorStop(lebar ? 1 : 0, `${p.bg}00`)
    c.fillStyle = g; lebar ? c.fillRect(x0 - 1, 0, 152, H) : c.fillRect(0, h - 200, W, 201)
    isi(c, o, p, lebar ? setengah : { ...A, y: h - 10, h: yKaki - 30 * s - h }, { maks, s, rata: lebar ? 'tengah' : undefined }); kakiBiasa(lebar ? setengah.w : A.w)
  } else if (tata === 'kartu') {
    foto(c, img, 0, 0, W, H)
    const m = lebar ? 34 : 44, d = lebar ? 40 : 56
    const k = lebar ? { x: m, y: m, w: 640, h: H - 2 * m } : { x: m, w: W - 2 * m, y: cerita ? 800 : 560, h: cerita ? 790 : H - 560 - m }
    c.save(); c.shadowColor = 'rgba(16,55,47,.28)'; c.shadowBlur = 50; c.shadowOffsetY = 14; c.fillStyle = p.bg; kotak(c, k.x, k.y, k.w, k.h, 44 * s); c.fill(); c.restore()
    const yk = k.y + k.h - d - 62 * s
    isi(c, o, p, { x: k.x + d, y: k.y + d, w: k.w - 2 * d, h: yk - 34 * s - k.y - d }, { maks: maks * .86, s }); kaki(c, o, p, k.x + d, yk, k.w - 2 * d, s)
  } else if (tata === 'belah') {
    if (lebar) { foto(c, img, 0, 0, W * .42, H); c.fillStyle = p.aksen; c.fillRect(W * .42, 0, 8, H); const x = W * .42 + 52, w = W - x - 46; isi(c, o, p, { ...A, x, w }, { maks, s }); kaki(c, o, p, x, yKaki, w, s) }
    else { const y = cerita ? 1080 : 760; foto(c, img, 0, y, W, H - y); c.fillStyle = p.aksen; c.fillRect(0, y - 6, W, 12); const yk = y - 62 * s - 48; isi(c, o, p, { ...A, h: yk - 36 - atas }, { maks, s }); kaki(c, o, p, sisi, yk, A.w, s) }
  } else if (tata === 'poster') {
    c.globalAlpha = .16; c.fillStyle = p.aksen
    c.beginPath(); c.arc(W, 0, H * .36, 0, 7); c.fill(); c.beginPath(); c.arc(0, H, H * .26, 0, 7); c.fill(); c.globalAlpha = 1
    isi(c, o, p, A, { maks: lebar ? 92 : 148, s, rata: 'tengah' }); kakiBiasa()
  } else if (tata === 'kutipan') {
    const t = 250 * s
    c.fillStyle = p.aksen; c.font = fJudul(t); c.fillText('“', A.x - 10 * s, A.y + t * .8)
    const teks = o.kutipan || !o.sub ? o.judul : o.sub, asal = o.kutipan ? o.sumber : o.judul
    const dari = !o.konfirmasi ? asal : asal === teks ? 'Perlu dikonfirmasi ahli' : `${asal} (perlu dikonfirmasi ahli)`
    const hD = lebar ? 74 : 150 * s, q = pas(c, teks, fJudul, A.w, A.h - t * .55 - hD - 34 * s, lebar ? 54 : 84, 28, 1.22)
    c.fillStyle = p.judul; c.font = fJudul(q.s); tulis(c, q.b, A.x, A.y + t * .55, q.s, 1.22)
    if (dari !== teks) { const y = A.y + A.h - hD; c.fillStyle = p.aksen; c.fillRect(A.x, y, 110 * s, 7 * s); const f = pas(c, dari, fTebal, A.w, hD - 26 * s, 34 * s, 22, 1.3); c.fillStyle = p.teks; c.font = fTebal(f.s); tulis(c, f.b, A.x, y + 26 * s, f.s, 1.3) }
    kakiBiasa()
  } else {
    c.fillStyle = p.aksen; kotak(c, A.x, A.y, 14 * s, A.h, 7); c.fill()
    isi(c, o, p, { ...A, x: A.x + 56 * s, w: A.w - 56 * s }, { maks: maks * 1.1, s, rata: 'tengah' }); kakiBiasa()
  }
  return new Promise((ya, tidak) => cv.toBlob((b) => (b ? ya(b) : tidak(new Error('gambar kosong'))), 'image/png'))
}
