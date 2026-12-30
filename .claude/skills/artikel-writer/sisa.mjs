// Judul di rencana yang belum punya artikel: node sisa.mjs [divisi]
import { readFileSync, readdirSync } from 'node:fs'
const akar = new URL('../../../', import.meta.url)
for (const d of process.argv[2] ? [process.argv[2]] : ['lumbung', 'titipo', 'pasaree', 'pawonee', 'pedaree', 'titeny']) {
  const map = new URL(`situs/artikel/${d}/`, akar)
  const ada = new Set(readdirSync(map).map((f) => readFileSync(new URL(f, map), 'utf8').match(/^kode: (\w+)/m)?.[1]))
  let tema = '', n = 0, teks = ''
  for (const b of readFileSync(new URL(`usulan/artikel/${d}.md`, akar), 'utf8').split('\n')) {
    if (b.startsWith('## ')) tema = b
    const k = b.match(/^\| ([A-Z]\d\d) \|/)?.[1]
    if (!k || ada.has(k)) continue
    if (tema) { teks += `\n${tema}\n`; tema = '' }
    teks += `${b}\n`; n++
  }
  console.log(`\n# ${d}: ${n} judul belum ditulis\n${teks}`)
}
