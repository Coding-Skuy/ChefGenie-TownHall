// Memotret satu blok artikel (visual atau tabel) menjadi kanvas, tanpa pustaka tambahan.
// Blok disalin beserta gaya jadinya ke <foreignObject> SVG, lalu SVG itu digambar ke kanvas.
const LEBAR = [380, 440, 500, 560, 640, 720]
let huruf
const jadiData = async (u) => {
  const b = await (await fetch(u)).blob()
  return new Promise((ya, tidak) => { const f = new FileReader(); f.onload = () => ya(f.result); f.onerror = tidak; f.readAsDataURL(b) })
}

/** Aturan @font-face yang sedang dipakai halaman, dengan berkas hurufnya di dalam. */
const muatHuruf = () => (huruf ??= (async () => {
  const rapi = (s) => s.replace(/["']/g, '').replace(/\s+/g, '').toLowerCase()
  const dipakai = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => rapi(f.family + f.unicodeRange)))
  const aturan = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules] } catch { return [] } })
    .filter((r) => r instanceof CSSFontFaceRule && dipakai.has(rapi(r.style.getPropertyValue('font-family') + (r.style.getPropertyValue('unicode-range') || 'U+0-10FFFF'))))
  return (await Promise.all(aturan.map(async (r) => {
    const u = r.cssText.match(/url\(["']?([^"')]+)["']?\)/)?.[1]
    return u ? r.cssText.replace(u, await jadiData(new URL(u, r.parentStyleSheet.href ?? location.href))) : r.cssText
  }))).join('\n')
})().catch((e) => { huruf = undefined; throw e }))

function salinGaya(asal, tujuan, css, akar = true) {
  const g = getComputedStyle(asal)
  // Ukuran elemen sebaris dibiarkan bebas, supaya selisih satu piksel tidak mematahkan baris.
  const bebas = !akar && g.display.startsWith('inline') && !(asal instanceof SVGElement)
  for (const k of g) if (!(bebas && /^(width|height|inline-size|block-size)$/.test(k))) tujuan.style.setProperty(k, g.getPropertyValue(k))
  tujuan.style.animation = tujuan.style.transition = 'none'
  const semu = getComputedStyle(asal, '::before')
  if (!['none', 'normal', ''].includes(semu.content)) {
    const nama = `p${css.length}`
    tujuan.classList.add(nama)
    css.push(`.${nama}::before{${[...semu].map((k) => `${k}:${semu.getPropertyValue(k)}`).join(';')}}`)
  }
  ;[...asal.children].forEach((a, i) => salinGaya(a, tujuan.children[i], css, false))
}

/** Lebar dipilih agar blok paling besar terbaca di `ruang` (piksel gambar). */
export async function potret(blok, judul, ruang) {
  const panggung = document.createElement('div')
  panggung.className = 'prosa'
  panggung.inert = true
  panggung.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:18px'
  let isi = blok.cloneNode(true)
  if (!isi.matches('.visual')) {
    const f = document.createElement('figure'), j = document.createElement('figcaption')
    f.className = 'visual'; j.textContent = judul; f.append(j, isi); isi = f
  }
  isi.querySelectorAll('.bagikan-blok').forEach((x) => x.remove())
  isi.style.margin = 0
  panggung.append(isi)
  document.body.append(panggung)
  try {
    const luber = () => [...isi.querySelectorAll('table')].some((t) => t.scrollWidth > t.clientWidth + 1)
    const ukur = LEBAR.map((w) => { panggung.style.width = `${w}px`; return { w, k: luber() ? 0 : Math.min(ruang.w / w, ruang.h / isi.offsetHeight) } })
    const w = ukur.reduce((a, b) => (b.k > a.k ? b : a), ukur.at(-1).k ? ukur[0] : { ...ukur.at(-1), k: .01 }).w
    panggung.style.width = `${w}px`
    const h = Math.ceil(isi.getBoundingClientRect().height), css = [], jadi = isi.cloneNode(true)
    salinGaya(isi, jadi, css)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2.5}" height="${h * 2.5}" viewBox="0 0 ${w} ${h}"><foreignObject width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px"><style>${await muatHuruf()}\n${css.join('\n')}</style>${new XMLSerializer().serializeToString(jadi)}</div></foreignObject></svg>`
    const img = new Image()
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    await img.decode()
    return img
  } finally { panggung.remove() }
}
