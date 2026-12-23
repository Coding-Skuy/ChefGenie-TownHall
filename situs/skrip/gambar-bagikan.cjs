// Membuat gambar pratinjau (1200 x 630) dan Story (1080 x 1920) tiap situs ke bagikan/<nama>/.
// Jalankan ulang bila judul, ringkasan, atau gambar di src/ berubah. Butuh Playwright + Chromium.
const { chromium } = require('playwright')
const fs = require('node:fs'), path = require('node:path')
const akar = path.join(__dirname, '..')
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(akar, f)).toString('base64')}`
const huruf = (n, f) => `@font-face{font-family:${n};font-weight:200 800;src:url(${uri(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`, 'font/woff2')})}`

;(async () => {
  const { divisi, induk } = await import('../src/divisi.js')
  const b = await chromium.launch()
  const hal = await b.newPage()
  for (const [slug, d] of [['chefgenie', induk], ...Object.entries(divisi)]) {
    const foto = uri(`src/aset/${slug === 'chefgenie' ? 'hero' : `kartu-${slug}`}.webp`, 'image/webp')
    fs.mkdirSync(path.join(akar, 'bagikan', slug), { recursive: true })
    for (const [nama, w, h] of [['kartu', 1200, 630], ['cerita', 1080, 1920]]) {
      await hal.setViewportSize({ width: w, height: h })
      await hal.setContent(`<style>${huruf('Jakarta', 'plus-jakarta-sans')}${huruf('Inter', 'inter')}
*{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;overflow:hidden;background:#faf5e9;color:#33443c;font-family:Inter;position:relative}
.foto{position:absolute;background:url(${foto}) center/cover}
.isi{position:absolute;display:flex;flex-direction:column}
.merek{font:750 34px Jakarta;color:#174b3d}.merek small{font:500 22px Inter;color:#5a665d;margin-left:12px}
.kat{align-self:flex-start;background:${d.aksen === '#FAF5E9' ? '#DCEACD' : d.aksen};color:#10372f;font-weight:600;border-radius:99px}
h1{font-family:Jakarta;font-weight:750;color:#10372f;letter-spacing:-.025em;line-height:1.12;text-wrap:balance}
.url{color:#174b3d;font-weight:600}
.kartu .foto{right:0;top:0;width:${slug === 'chefgenie' ? 640 : 560}px;height:630px;-webkit-mask:linear-gradient(90deg,transparent,#000 24%)}
.kartu .isi{left:60px;top:52px;bottom:48px;width:610px}.kartu .kat{font-size:21px;padding:8px 20px;margin:auto 0 18px}.kartu h1{font-size:50px}.kartu p{font-size:23px;line-height:1.45;margin:18px 0 auto}.kartu .url{font-size:20px}
.cerita .foto{left:0;top:0;width:1080px;height:1000px;-webkit-mask:linear-gradient(#000 76%,transparent)}
.cerita .isi{left:84px;right:84px;top:1000px}.cerita .kat{font-size:32px;padding:12px 30px;margin:26px 0}.cerita .merek{font-size:52px}.cerita .merek small{font-size:32px}.cerita h1{font-size:78px}.cerita p{font-size:37px;line-height:1.45;margin-top:28px}.cerita .url{display:none}
${slug === 'chefgenie' ? '.kartu .foto{background-position:-100px 0;-webkit-mask:linear-gradient(90deg,transparent,#000 12%)}.kartu .isi{width:490px}.kartu h1{font-size:47px}.cerita .foto{-webkit-mask:linear-gradient(#000 90%,transparent)}' : ''}
</style><body class="${nama}"><div class="foto"></div><div class="isi"><div class="merek">${d.nama}${d === induk ? '' : '<small>oleh ChefGenie</small>'}</div><div class="kat">${d.kategori.replace('&', '&amp;')}</div><h1>${d.judul}</h1><p>${d.ringkas}</p><div class="url">coding-skuy.github.io/${d.repo}</div></div>`)
      await hal.evaluate(() => document.fonts.ready)
      const sisa = await hal.evaluate(() => { const r = document.querySelector('.isi'); return r.scrollHeight - r.clientHeight })
      const bawah = await hal.evaluate(() => document.querySelector('p').getBoundingClientRect().bottom)
      if (sisa > 0 || bawah > h - (nama === 'cerita' ? 230 : 70)) throw new Error(`Teks tidak muat: ${slug}/${nama} (${bawah})`)
      await hal.screenshot({ path: path.join(akar, 'bagikan', slug, `${nama}.jpg`), type: 'jpeg', quality: 86 })
    }
  }
  await b.close()
})().catch((e) => { console.error(e.message); process.exit(1) })
