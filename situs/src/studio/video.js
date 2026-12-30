// Mengubah artikel, kutipan, atau blok menjadi video tegak: pembuka, isi, lalu penutup.
// `lukis` menggambar saat mana pun, jadi pratinjau dan berkas jadinya memakai gambar yang sama.
// Diadaptasi dari studio posting roiskhoiron.github.io. Berkas mp4.ts, aac.ts, dan music.ts diambil dari sana.
import { baris, fJudul, foto, fTebal, fTeks, kotak, muat, muatHuruf, pas, potong, tulis } from './poster.js'
import { mp4 } from './mp4.ts'

export const LEBAR = 1080, TINGGI = 1920
const FPS = 30, MASUK = .5 // detik yang dipakai satu adegan untuk menutup adegan sebelumnya
// Bidang yang tidak tertutup tombol dan caption milik aplikasi.
const X = 80, Y = 300, W = 820, H = 960
// Saat di dalam adegan yang diikuti gambar dan musik, dalam detik.
export const AT = MASUK * .6, REPLY = 1.5, WORD = .22, TYPE_AT = AT + .3, TYPE_SPEED = 34
/** Musik tiap gaya: suasana, detik per ketukan, dan kelipatan ketukan untuk panjang adegan. */
const MUSIK = { poin: ['hangat', .7, 2], kutipan: ['kutipan', .8, 1], hitung: ['tegang', .6, 2], kata: ['lofi', WORD * 3, 1], obrolan: ['riang', .56, 2], nota: ['malam', .62, 2] }

/** Gaya bercerita yang cocok. Blok artikel hanya punya satu cara: ditampilkan apa adanya. */
export const gayaVideo = (it, n) => it.blok ? []
  : it.kutipan ? [['kutipan', 'Kutipan'], ['kata', 'Kata demi kata']]
  : [n && ['poin', 'Poin'], n > 1 && ['hitung', 'Hitung mundur'], ['kata', 'Kata demi kata'], n && ['obrolan', 'Obrolan'], n && ['nota', 'Nota belanja']].filter(Boolean)

const rapi = (s) => s.replace(/\s+/g, ' ').trim()
const banyakKata = (s) => s.split(/\s+/).filter(Boolean).length
const lama = (...s) => Math.min(6.5, Math.max(3, 1.3 + banyakKata(s.filter(Boolean).join(' ')) * .27))
// Titik di dalam angka, seperti 1.200, bukan akhir kalimat.
const kalimat = (s) => rapi(s).match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*\s*/g)?.map((x) => x.trim()) ?? []
// Kalimat yang menunjuk ke daftar atau gambar di bawahnya tidak berarti apa-apa di luar artikel, begitu juga kalimat sesudahnya.
const menggantung = (k) => /:$|\bberikut\b|di bawah ini|di atas|\b(seperti|semua) (ini|itu)\b|\btabel\b|\btadi\b|(pada|dalam) contoh|\bbagian ke/i.test(k)
/** Kalimat utuh sampai `maks` huruf. */
function singkat(s, maks = 130) {
  let j = ''
  for (const k of kalimat(s)) { if (menggantung(k)) break; if (j && `${j} ${k}`.length > maks) break; j = j ? `${j} ${k}` : k }
  return j
}

/** Paling banyak tiga pokok: judul bagian artikel dengan kalimat awalnya, atau langkah layanan di halaman divisi. */
export function pokok(it) {
  if (it.html) {
    return [...new DOMParser().parseFromString(it.html, 'text/html').querySelectorAll('h2')].filter((h) => !/^(sumber|referensi|bacaan|penutup|catatan)/i.test(h.textContent.trim())).map((h) => {
      let e = h.nextElementSibling, teks = ''
      for (; e && e.tagName !== 'H2' && !teks; e = e.nextElementSibling) if (e.tagName === 'P' && e.textContent.length > 30) { const k = singkat(e.textContent.replace(/^\d+\. /, '')); if (k.length > 24) teks = k }
      return { judul: rapi(h.textContent), teks }
    }).filter((p) => p.teks).slice(0, 3)
  }
  return (it.d.langkah ?? []).slice(0, 3).map(([judul, teks]) => ({ judul, teks }))
}

function penggal(s, maks = 8) {
  const j = []
  for (const q of rapi(s).match(/\S.*?(?:[.!?,:;]+(?=\s|$)|$)/g) ?? []) {
    const k = q.trim().split(/\s+/), akhir = j.at(-1)
    if (akhir && banyakKata(akhir) + k.length <= maks && !/[.!?]$/.test(akhir)) { j[j.length - 1] = `${akhir} ${k.join(' ')}`; continue }
    const isi = Math.ceil(k.length / Math.ceil(k.length / maks))
    for (let i = 0; i < k.length; i += isi) j.push(k.slice(i, i + isi).join(' '))
  }
  return j
}

/** `o`: bahan poster (label, nama, alamat, foto, logo). `potretan`: gambar blok artikel. */
export async function susun(it, o, gaya, potretan) {
  const s = [], poin = pokok(it)
  if (it.blok) {
    s.push({ kind: 'hook', title: it.judulBlok, text: it.judulBlok === it.judul ? '' : `Dari: ${it.judul}` })
    s.push({ kind: 'block', title: it.judulBlok, gambar: potretan, dur: Math.max(6, 4 + geser(potretan).jauh / 230) })
  } else if (gaya === 'kutipan') {
    s.push({ kind: 'quote', title: it.kutipan, text: `Dari: ${it.judul}`, dur: Math.max(4, Math.min(12, 1.5 + banyakKata(it.kutipan) * .32)) })
  } else {
    s.push({ kind: 'hook', title: it.judul })
    if (gaya === 'kata') {
      const ucap = it.kutipan ? penggal(it.kutipan) : poin.length ? [] : penggal(singkat(it.ringkas))
      if (!it.kutipan) for (const p of poin) { const b = [...penggal(p.judul), ...penggal(singkat(p.teks, 60))]; if (!ucap.length || ucap.length + b.length <= 13) ucap.push(...b) }
      ucap.forEach((t, n) => s.push({ kind: 'word', title: t, n, dur: .75 + banyakKata(t) * .26 }))
    } else if (gaya === 'hitung') poin.toReversed().forEach((p, i) => s.push({ kind: 'count', n: poin.length - i, title: p.judul, text: p.teks, dur: lama(p.judul, p.teks) }))
    else if (gaya === 'obrolan') poin.forEach((p, n) => s.push({ kind: 'chat', n, title: p.judul, text: p.teks, dur: lama(p.judul, p.teks) + 1 }))
    else if (gaya === 'nota') poin.forEach((p, i) => s.push({ kind: 'term', n: i + 1, dari: poin.length, title: p.judul, text: p.teks, dur: Math.min(14, 2 + (p.judul.length + p.teks.length) / 26) }))
    else poin.forEach((p, i) => s.push({ kind: 'point', n: i + 1, title: p.judul, text: p.teks, dur: lama(p.judul, p.teks) }))
  }
  s.push({ kind: 'end', title: it.artikel ? 'Baca lengkapnya' : `Kenali ${it.nama}`, text: it.artikel ? it.judul : it.slug === 'chefgenie' ? 'Keenam layanannya sedang kami siapkan.' : 'Layanan ini sedang kami siapkan.', dur: 3.5 })
  const [mood, beat, lipat] = MUSIK[it.blok ? 'poin' : gaya]
  for (const a of s) a.dur = a.kind === 'hook' ? Math.round(2.3 / beat) * beat : Math.ceil(a.dur / (beat * lipat) - .15) * beat * lipat
  const seed = [...it.url + gaya].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261)
  const [img, logo] = await Promise.all([muat(o.foto), muat(o.logo), muatHuruf()])
  return { o, scenes: s, mood, beat, seed, dur: s.reduce((n, x) => n + x.dur, 0), logo, latar: Object.assign(document.createElement('canvas'), { width: LEBAR, height: 860 }), img }
}

const KERTAS = '#FFFCF5'
const jepit = (x) => Math.min(1, Math.max(0, x))
const halus = (x) => 1 - (1 - jepit(x)) ** 3
const pental = (x) => { const y = jepit(x) - 1; return 1 + 2.4 * y ** 3 + 1.4 * y * y }
/** Tinta yang terbaca di atas warna `w`. */
const tinta = (w, v) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(w.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 > 150 ? v.tua : KERTAS }

function geser(g) {
  const ruang = H - 90, k = Math.max(Math.min(W / g.width, ruang / g.height), Math.min(W / g.width, (ruang + 2600) / g.height))
  return { k, ruang, jauh: Math.max(0, g.height * k - ruang) }
}
function muncul(c, t, mulai, f, dy = 50) {
  const k = halus((t - mulai) / .45)
  if (k <= 0) return
  c.save(); c.globalAlpha *= k; c.translate(0, (1 - k) * dy); f(); c.restore()
}
function letup(c, t, mulai, x, y, f) {
  if (t <= mulai) return
  const k = pental((t - mulai) / .45)
  c.save(); c.translate(x, y); c.scale(k, k); c.translate(-x, -y); f(); c.restore()
}
/** Teks sebaris demi sebaris. Mengembalikan batas bawahnya. */
function deret(c, t, mulai, f, huruf, warna, x, y, jarak) {
  f.b.forEach((b, i) => muncul(c, t, mulai + i * .1, () => { c.fillStyle = warna; c.font = huruf(f.s); tulis(c, [b], x, y + i * f.s * jarak, f.s, jarak) }))
  return y + f.b.length * f.s * jarak
}
function kartu(c, x, y, w, h, warna = KERTAS, r = 44) {
  c.save(); c.shadowColor = 'rgba(16,55,47,.2)'; c.shadowBlur = 44; c.shadowOffsetY = 14; c.fillStyle = warna; kotak(c, x, y, w, h, r); c.fill(); c.restore()
}
function pil(c, teks, x, y, s, bg, fg) {
  c.font = fTebal(s); const t = potong(c, teks, W - s * 1.8)
  c.fillStyle = bg; kotak(c, x, y, c.measureText(t).width + s * 1.8, s * 2, s); c.fill()
  c.fillStyle = fg; c.fillText(t, x + s * .9, y + s * 1.36)
}
function merek(c, r, x, y, t, warna, sub) {
  c.drawImage(r.logo, x, y, t, t)
  c.fillStyle = warna; c.font = fJudul(t * .5); c.fillText(r.o.nama, x + t * 1.3, y + t * (sub ? .46 : .68))
  if (sub) { c.font = fTeks(t * .31); c.fillText(potong(c, sub, W - 68 - t * 1.3), x + t * 1.3, y + t * .9) }
}
/** Foto divisi di bagian atas, memudar ke warna latar. */
function fotoAtas(c, r, bg, t) {
  const l = r.latar.getContext('2d')
  if (!r.siap) { foto(l, r.img, 0, 0, LEBAR, 860); r.siap = true }
  const k = 1.02 + t * .008
  c.save(); c.beginPath(); c.rect(0, 0, LEBAR, 860); c.clip(); c.drawImage(r.latar, LEBAR * (1 - k) / 2, 860 * (1 - k) / 2, LEBAR * k, 860 * k); c.restore()
  const g = c.createLinearGradient(0, 560, 0, 861)
  g.addColorStop(0, `${bg}00`); g.addColorStop(1, bg); c.fillStyle = g; c.fillRect(0, 559, LEBAR, 303)
}

function adegan(c, r, s, t, p) {
  const v = r.o.palet, at = AT, ayun = Math.sin(t * .8) * 30
  if (s.kind === 'word') return kata(c, r, s, t, p)
  c.fillStyle = p.bg; c.fillRect(0, 0, LEBAR, TINGGI)
  if (s.kind === 'hook' || s.kind === 'end') fotoAtas(c, r, p.bg, t)
  c.save(); c.globalAlpha = p.aksen === v.utama ? .07 : .16; c.fillStyle = p.aksen
  c.beginPath(); c.arc(LEBAR, 1560 + ayun, 400, 0, 7); c.fill()
  if (s.kind !== 'hook' && s.kind !== 'end') { c.beginPath(); c.arc(20, 150 - ayun, 280, 0, 7); c.fill() }
  c.restore()
  const diAksen = tinta(p.aksen, v)

  if (s.kind === 'hook') {
    // Foto induk sudah penuh ikon layanan, jadi namanya cukup di pil.
    const induk = r.o.nama === 'ChefGenie'
    if (!induk) muncul(c, t, at, () => { c.font = fJudul(42); kartu(c, X, 200, 84 * 1.3 + c.measureText(r.o.nama).width + 60, 116, KERTAS, 58); merek(c, r, X + 18, 216, 84, v.tua) })
    muncul(c, t, at, () => pil(c, induk || r.o.konfirmasi ? r.o.nama : r.o.label, X, 790, 32, p.pil, p.diPil))
    const f = pas(c, s.title, fJudul, W, s.text ? 380 : 480, 108, 48, 1.1)
    const b = deret(c, t, at + .1, f, fJudul, p.judul, X, 890, 1.1)
    if (s.text) deret(c, t, at + .5, pas(c, s.text, fTeks, W, 110, 40, 30, 1.35), fTeks, p.teks, X, b + 28, 1.35)
  } else if (s.kind === 'point') {
    const j = pas(c, s.title, fJudul, W - 110, 330, 80, 46, 1.14), d = pas(c, s.text, fTeks, W - 110, 330, 46, 36, 1.42)
    const hj = j.b.length * j.s * 1.14, h = 150 + hj + 36 + d.b.length * d.s * 1.42 + 60, y = Y + 90 + Math.max(0, (H - 90 - h) / 3)
    letup(c, t, at, X + W / 2, y + h / 2, () => kartu(c, X, y, W, h))
    letup(c, t, at + .15, X + 120, y, () => { c.save(); c.translate(X + 125, y); c.rotate(-.06); c.fillStyle = p.aksen; kotak(c, -75, -75, 150, 150, 42); c.fill(); c.lineWidth = 8; c.strokeStyle = KERTAS; c.stroke(); c.fillStyle = diAksen; c.font = fJudul(92); c.textAlign = 'center'; c.fillText(s.n, 0, 33); c.restore() })
    const b = deret(c, t, at + .25, j, fJudul, v.tua, X + 55, y + 130, 1.14)
    deret(c, t, at + .55, d, fTeks, '#33443C', X + 55, b + 36, 1.42)
  } else if (s.kind === 'quote') {
    muncul(c, t, at, () => { c.fillStyle = p.aksen; c.font = fJudul(300); c.fillText('“', X - 12, Y + 240) })
    const f = pas(c, s.title, fJudul, W, H - 330, 92, 40, 1.22), b = deret(c, t, at + .1, f, fJudul, p.judul, X, Y + 180, 1.22)
    muncul(c, t, at + .8, () => { c.fillStyle = p.aksen; kotak(c, X, b + 40, 120, 9, 5); c.fill() })
    deret(c, t, at + .9, pas(c, s.text, fTebal, W, 110, 38, 28, 1.35), fTebal, p.teks, X, b + 74, 1.35)
  } else if (s.kind === 'block') {
    const g = s.gambar, { k, ruang, jauh } = geser(g), m = jepit((t - 1.6) / (s.dur - 2.6)), w = g.width * k, h = g.height * k, y = Y + 90
    muncul(c, t, at, () => merek(c, r, X, Y - 20, 76, p.judul))
    muncul(c, t, at + .15, () => {
      c.beginPath(); c.rect(0, y - 10, LEBAR, ruang + 20); c.clip()
      const gy = y + (jauh ? -jauh * m * m * (3 - 2 * m) : (ruang - h) / 3)
      c.fillStyle = KERTAS; kotak(c, X + (W - w) / 2 + 1, gy + 1, w - 2, h - 2, 44); c.fill()
      c.drawImage(g, X + (W - w) / 2, gy, w, h)
    }, 90)
  } else if (s.kind === 'count') {
    letup(c, t, at, X + W / 2, Y + 210, () => {
      c.fillStyle = p.aksen; c.beginPath(); c.arc(X + W / 2, Y + 210, 210, 0, 7); c.fill()
      c.save(); c.translate(X + W / 2, Y + 210); c.rotate(Math.sin(t * 2) * .03); c.fillStyle = diAksen; c.font = fJudul(300); c.textAlign = 'center'; c.fillText(s.n, 0, 108); c.restore()
    })
    const b = deret(c, t, at + .35, pas(c, s.title, fJudul, W, 260, 80, 44, 1.12), fJudul, p.judul, X, Y + 480, 1.12)
    deret(c, t, at + .7, pas(c, s.text, fTeks, W, Y + H - b - 24, 44, 34, 1.4), fTeks, p.teks, X, b + 24, 1.4)
  } else if (s.kind === 'chat') {
    const f = pas(c, s.title, fJudul, W * .86 - 100, 340, 68, 42, 1.16)
    c.font = fJudul(f.s)
    const w = Math.max(...f.b.map((b) => c.measureText(b).width)) + 100, h = f.b.length * f.s * 1.16 + 84
    const gelembung = (x, y, lw, lh, warna, kiri) => { c.fillStyle = warna; c.beginPath(); c.roundRect(x, y, lw, lh, kiri ? [44, 44, 44, 10] : [44, 44, 10, 44]); c.fill() }
    const d = pas(c, s.text, fTeks, W * .9 - 100, H - h - 56 - 90, 46, 34, 1.42), jawab = at + REPLY
    c.font = fTeks(d.s)
    const lw = Math.max(...d.b.map((b) => c.measureText(b).width)) + 100, lh = d.b.length * d.s * 1.42 + 80
    const y0 = Y + (H - h - 56 - lh) / 2.4, y = y0 + h + 56
    letup(c, t, at, X, y0 + h, () => { gelembung(X, y0, w, h, KERTAS, true); c.fillStyle = v.tua; c.font = fJudul(f.s); tulis(c, f.b, X + 50, y0 + 42, f.s, 1.16) })
    if (t < jawab) letup(c, t, at + .6, X + W, y + 110, () => { gelembung(X + W - 210, y, 210, 110, p.aksen); c.fillStyle = diAksen; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(X + W - 155 + i * 50, y + 55 - Math.max(0, Math.sin(t * 9 - i)) * 14, 12, 0, 7); c.fill() } })
    else letup(c, t, jawab, X + W, y + lh, () => { gelembung(X + W - lw, y, lw, lh, p.aksen); c.fillStyle = diAksen; c.font = fTeks(d.s); tulis(c, d.b, X + W - lw + 50, y + 40, d.s, 1.42) })
  } else if (s.kind === 'term') {
    // Nota kertas yang ditulis huruf demi huruf. Tata letaknya dihitung dulu, jadi tidak ada yang bergeser.
    const w = W - 120, j = pas(c, s.title, fJudul, w, 300, 68, 42, 1.18), d = pas(c, s.text, fTeks, w, 330, 44, 34, 1.45)
    const h = Math.max(700, 330 + j.b.length * j.s * 1.18 + d.b.length * d.s * 1.45 + 90), y = Y + Math.max(0, H - h) / 2.4
    muncul(c, t, at, () => {
      c.save(); c.shadowColor = 'rgba(16,55,47,.22)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = KERTAS; c.beginPath(); c.moveTo(X, y); c.lineTo(X + W, y)
      const n = 20, g = W / n
      for (let i = 0; i <= n; i++) { c.lineTo(X + W - i * g, y + h); if (i < n) c.lineTo(X + W - (i + .5) * g, y + h - 24) }
      c.closePath(); c.fill(); c.restore()
      merek(c, r, X + 60, y + 50, 84, v.tua)
      c.fillStyle = '#5A6A61'; c.font = fTebal(32); c.textAlign = 'right'; c.fillText(`Catatan ${s.n} dari ${s.dari}`, X + W - 60, y + 104); c.textAlign = 'left'
      c.strokeStyle = v.daun; c.lineWidth = 4; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(X + 60, y + 170); c.lineTo(X + W - 60, y + 170); c.stroke(); c.setLineDash([])
    })
    let sisa = Math.floor((t - TYPE_AT) * TYPE_SPEED), px = X + 60, py = y + 220, ph = j.s
    const ketik = (f, huruf, jarak, y0, warna) => {
      c.font = huruf(f.s); c.fillStyle = warna
      f.b.forEach((b, i) => { if (sisa <= 0) return; const q = b.slice(0, sisa); sisa -= b.length; tulis(c, [q], X + 60, y0 + i * f.s * jarak, f.s, jarak); px = X + 64 + c.measureText(q).width; py = y0 + i * f.s * jarak; ph = f.s })
      return y0 + f.b.length * f.s * jarak
    }
    ketik(d, fTeks, 1.45, ketik(j, fJudul, 1.18, y + 220, v.tua) + 40, '#33443C')
    if (t > TYPE_AT && (sisa <= 0 || Math.floor(t * 2.5) % 2 === 0)) { c.fillStyle = v.terang; c.fillRect(px + 4, py + ph * .06, 6, ph * 1.02) }
  } else {
    const j = pas(c, s.title, fJudul, W, 220, 108, 60, 1.1)
    const b = deret(c, t, at + .1, j, fJudul, p.judul, X, 800, 1.1)
    const d = pas(c, s.text, fTeks, W, 180, 42, 32, 1.4), b2 = deret(c, t, at + .4, d, fTeks, p.teks, X, b + 26, 1.4)
    c.font = fTebal(36)
    letup(c, t, at + .6, X + W / 2, b2 + 130, () => { kartu(c, X, b2 + 44, W, 168, KERTAS, 40); merek(c, r, X + 34, b2 + 78, 100, v.tua, r.o.alamat) })
  }
}

/** Kata besar, satu per satu, masing-masing mendarat di atas blok warna. */
function kata(c, r, s, t, p) {
  const v = r.o.palet, w = [v.utama, p.bg, v.emas, r.o.aksen][s.n % 4], warna = tinta(w, v), blok = w === v.emas ? v.utama : v.emas
  c.fillStyle = w; c.fillRect(0, 0, LEBAR, TINGGI)
  const f = pas(c, s.title, fJudul, W, H * .85, 150, 60, 1.14), spasi = c.measureText(' ').width, atas = Y + (H - f.b.length * f.s * 1.14) / 2, kini = Math.floor(t / WORD) - 1
  let i = 0
  f.b.forEach((b, n) => {
    let x = X
    const y = atas + (n + .5) * f.s * 1.14
    for (const q of b.split(' ')) {
      const l = c.measureText(q).width, k = pental((t - (i + 1) * WORD) / .3)
      if (i <= kini) {
        c.save(); c.translate(x + l / 2, y); c.scale(k, k)
        if (i === kini) { c.fillStyle = blok; kotak(c, -l / 2 - 14, -f.s * .56, l + 28, f.s * 1.14, 22); c.fill() }
        c.textAlign = 'center'; c.fillStyle = i === kini ? tinta(blok, v) : warna; c.fillText(q, 0, f.s * .34); c.restore()
      }
      x += l + spasi; i++
    }
  })
}

/** Menggambar video pada detik `t`, dalam ukuran 1080×1920. Adegan pertama langsung lengkap, karena dipakai aplikasi sebagai sampul. */
/** Tanda yang tetap terlihat di semua adegan, supaya potongan videonya pun tidak kehilangan statusnya. */
export function lukis(c, r, t, p) {
  adeganKe(c, r, t, p)
  if (!r.o.konfirmasi) return
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = fTebal(34)
  const teks = 'Perlu dikonfirmasi ahli', w = c.measureText(teks).width + 60
  kotak(c, X + W - w, 222, w, 72, 36); c.fillStyle = '#FFE3A3'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#6B4300'; c.stroke()
  c.fillStyle = '#6B4300'; c.fillText(teks, X + W - w + 30, 270)
}
function adeganKe(c, r, t, p) {
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'
  let i = 0, mulai = 0
  while (i < r.scenes.length - 1 && t >= mulai + r.scenes[i].dur) mulai += r.scenes[i++].dur
  const kini = t - mulai
  if (!i) return adegan(c, r, r.scenes[0], kini + 2, p)
  const k = halus(kini / MASUK)
  if (k < 1) adegan(c, r, r.scenes[i - 1], r.scenes[i - 1].dur + (i === 1 ? 2 : 0) + kini, p)
  c.save(); c.translate(0, (1 - k) * TINGGI); c.beginPath(); c.rect(0, 0, LEBAR, TINGGI); c.clip(); adegan(c, r, r.scenes[i], kini, p); c.restore()
}

const atur = (codec) => ({ codec, width: LEBAR, height: TINGGI, framerate: FPS, bitrate: 6_000_000, avc: { format: 'avc' } })
let kodek
/** Profil H.264 yang bisa dibuat peramban ini, atau null. */
export const kodekVideo = () => (kodek ??= (async () => {
  if (typeof VideoEncoder === 'undefined') return null
  for (const k of ['avc1.42002A', 'avc1.42E028', 'avc1.4D0028', 'avc1.640028']) { try { if ((await VideoEncoder.isConfigSupported(atur(k))).supported) return k } catch { /* coba profil berikutnya */ } }
  return null
})())

const berhenti = () => new DOMException('dibatalkan', 'AbortError')
/** Musik latar yang ditulis di perangkat, bebas hak cipta orang lain. */
export const musik = async (r, jeda) => (await import('./music.ts')).compose(r, jeda)

/** Membuat berkas MP4 di perangkat pembaca. Tanpa musik masih lebih baik daripada tanpa video. */
export async function buatVideo(r, p, maju, sinyal) {
  const cv = Object.assign(document.createElement('canvas'), { width: LEBAR, height: TINGGI }), c = cv.getContext('2d', { alpha: false })
  const suara = (async () => {
    const jeda = () => new Promise((ya, tidak) => setTimeout(() => (sinyal.aborted ? tidak(berhenti()) : ya())))
    const { encodeAac } = await import('./aac.ts'), b = await musik(r, jeda)
    return encodeAac(b.left, b.right, jeda)
  })().catch(() => null)
  const bingkai = [], n = Math.round(r.dur * FPS)
  let avcC, salah
  const ve = new VideoEncoder({
    output(k, meta) {
      const d = meta?.decoderConfig?.description
      if (d && !avcC) avcC = (ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : new Uint8Array(d)).slice()
      const data = new Uint8Array(k.byteLength); k.copyTo(data); bingkai.push({ data, key: k.type === 'key' })
    },
    error: (e) => { salah = e },
  })
  try {
    ve.configure(atur(await kodekVideo()))
    for (let i = 0; i < n; i++) {
      if (sinyal.aborted) throw berhenti()
      if (salah) throw salah
      lukis(c, r, i / FPS, p)
      const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) })
      ve.encode(f, { keyFrame: i % (FPS * 2) === 0 }); f.close()
      do await new Promise((ya) => setTimeout(ya)); while (ve.encodeQueueSize > 4 && !salah && !sinyal.aborted)
      maju((i + 1) / n)
    }
    await ve.flush()
    if (salah) throw salah
    if (!avcC || bingkai.length !== n) throw new Error('video tidak lengkap')
    const m = await suara
    if (sinyal.aborted) throw berhenti()
    return { blob: mp4(bingkai, avcC, LEBAR, TINGGI, FPS, m), musik: !!m }
  } finally { if (ve.state !== 'closed') ve.close(); cv.width = 0 }
}
