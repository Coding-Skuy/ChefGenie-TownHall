// Bandingkan jumlah artikel dan halaman yang tayang dengan sumbernya: node cek-halaman.cjs [situs ...]
const { chromium } = require('playwright'), path = require('node:path'), { pathToFileURL } = require('node:url')
const muat = (f) => import(pathToFileURL(path.join(__dirname, '../../../situs', f)))
;(async () => {
  const { divisi, induk } = await muat('src/divisi.js'), { bacaArtikel } = await muat('skrip/artikel.mjs')
  const nama = Object.keys(divisi), jumlah = Object.fromEntries(nama.map((k) => [k, bacaArtikel(k, false).length]))
  jumlah.chefgenie = nama.reduce((n, k) => n + jumlah[k], 0)
  const b = await chromium.launch(), batas = Date.now() + 120e3
  const hasil = await Promise.all((process.argv.length > 2 ? process.argv.slice(2) : ['chefgenie', ...nama]).map(async (k) => {
    const n = jumlah[k], h = Math.ceil(n / 12), harap = `${n} artikel${h > 1 ? `, halaman ${h} dari ${h}` : ''}`, p = await b.newPage()
    for (let tayang = ''; ;) {
      try {
        await p.goto(`https://coding-skuy.github.io/${(k === 'chefgenie' ? induk : divisi[k]).repo}/artikel/?hal=${h}&t=${Date.now()}`, { timeout: 30e3 })
        tayang = await p.locator('.artikel-jumlah').innerText({ timeout: 10e3 })
        const kartu = await p.locator('.artikel-daftar > .wadah > ul > li').count()
        if (tayang === harap && kartu === n - (h - 1) * 12) { console.log(`OK ${k}: ${tayang}, ${kartu} di halaman terakhir`); return true }
      } catch (e) { tayang = e.message.split('\n')[0] }
      if (Date.now() > batas) { console.log(`BELUM ${k}: tayang "${tayang}", seharusnya "${harap}"`); return false }
      await new Promise((r) => setTimeout(r, 8e3))
    }
  }))
  await b.close()
  process.exit(hasil.every(Boolean) ? 0 : 1)
})()
