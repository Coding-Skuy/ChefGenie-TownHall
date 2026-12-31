// Pemutar kecil untuk peraga: tiap adegan adalah gambar yang dihitung dari detik ke-t.
const jepit = (x) => Math.min(1, Math.max(0, x))
const bersama = {
  seg: (t, a, b) => jepit((t - a) / (b - a)),
  lerp: (a, b, p) => a + (b - a) * p,
  ei: (x) => x ** 3,
  eo: (x) => 1 - (1 - x) ** 3,
  eio: (x) => (x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2),
  eob: (x, o = 1.4) => 1 + (o + 1) * (x - 1) ** 3 + o * (x - 1) ** 2,
  rng: (s) => () => { s = (s + 0x6D2B79F5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296 },
  h: (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.children.length === 1 ? d.firstElementChild : d },
  TextFx: {
    fadeFromRight(el, t, t0, { stagger = .1, dur = .5, dx = 26 } = {}) {
      el.kata ??= (() => { const k = el.textContent.split(/\s+/).filter(Boolean).map((x) => Object.assign(document.createElement('span'), { textContent: x, style: 'display:inline-block' })); el.replaceChildren(...k.flatMap((x, i) => (i ? [' ', x] : [x]))); return k })()
      el.kata.forEach((x, i) => { const p = bersama.eo(bersama.seg(t, t0 + i * stagger, t0 + i * stagger + dur)); x.style.opacity = p; x.style.transform = `translateX(${(1 - p) * dx}px)` })
    },
  },
}
const adegan = {}, kitUntuk = {}
const kit = { ...bersama, scene: (id, a) => { adegan[id] = a } }
window.kit = kit

window.mulaiPeraga = (daftar) => {
  const pilih = new URLSearchParams(location.search).get('adegan'), utuh = !daftar.some((x) => x.id === pilih)
  const urut = utuh ? daftar : daftar.filter((x) => x.id === pilih)
  const $ = (s) => document.querySelector(s), bingkai = $('#bingkai'), panggung = $('#stage'), tombol = $('#main'), geser = $('#waktu'), judul = $('#nama')
  const total = urut.reduce((n, x) => (x.mulai = n, n + x.dur), 0)
  let t = 0, jalan = false, lalu = 0, kini, sempit
  document.body.classList.toggle('utuh', utuh)
  for (const x of urut) {
    x.el = document.createElement('div'); x.el.className = 'adegan'; panggung.append(x.el)
    const k = { ...bersama, stage: x.el }
    adegan[x.id].init(k); x.gambar = (d) => adegan[x.id].render(d)
  }
  const ukur = () => {
    const w = bingkai.clientWidth
    sempit = w < 640
    document.body.classList.toggle('sempit', sempit)
    tampil()
  }
  const tampil = () => {
    const x = urut.findLast((y) => t >= y.mulai) ?? urut[0]
    if (x !== kini) { kini = x; for (const y of urut) y.el.hidden = y !== x; judul.textContent = x.nama; document.querySelectorAll('[data-ke]').forEach((b) => b.setAttribute('aria-current', b.dataset.ke === x.id)) }
    // Di layar sempit tulisan film terlalu kecil, jadi bagian pentingnya diperbesar dan namanya ditulis di bawah.
    const [fx, fy, fw] = sempit ? x.fokus : [0, 0, 1920], s = bingkai.clientWidth / fw
    panggung.style.transform = `scale(${s}) translate(${-fx}px,${-fy}px)`
    x.gambar(Math.min(t - x.mulai, x.dur - .001))
    geser.value = t / total * 1000
  }
  const putar = (ya) => { jalan = ya; tombol.setAttribute('aria-label', ya ? 'Jeda' : 'Putar'); document.body.classList.toggle('jeda', !ya); lalu = 0; if (ya) requestAnimationFrame(langkah) }
  const langkah = (n) => { if (!jalan) return; if (lalu) t = (t + Math.min(.1, (n - lalu) / 1000)) % total; lalu = n; tampil(); requestAnimationFrame(langkah) }
  let mau = !matchMedia('(prefers-reduced-motion: reduce)').matches
  const klik = () => { mau = !jalan; putar(mau) }
  tombol.onclick = klik; bingkai.onclick = klik
  geser.oninput = () => { mau = false; putar(false); t = Math.min(geser.value / 1000 * total, total - .01); tampil() }
  if (utuh) $('#pilihan').append(...daftar.map((x) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: x.nama, onclick: () => { t = x.mulai; mau = true; tampil(); putar(true) } }); b.dataset.ke = x.id; return b }))
  if (!mau) t = urut[0].dur * .8
  new ResizeObserver(ukur).observe(bingkai)
  new IntersectionObserver(([e]) => putar(e.isIntersecting && mau), { threshold: .25 }).observe(bingkai)
  window.keDetik = (d) => { mau = false; putar(false); t = d; tampil() } // dipakai saat uji dan membuat gambar diam
}
