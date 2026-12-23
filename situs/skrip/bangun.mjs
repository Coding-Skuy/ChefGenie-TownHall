// Membangun situs ChefGenie dan enam situs divisi ke dist/<nama>/.
import { execFileSync } from 'node:child_process'
import { cpSync, writeFileSync } from 'node:fs'
import { divisi } from '../src/divisi.js'

for (const slug of ['chefgenie', ...Object.keys(divisi)]) {
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], {
    stdio: 'inherit',
    env: { ...process.env, DIVISI: slug },
  })
  cpSync(`bagikan/${slug}`, `dist/${slug}/bagikan`, { recursive: true })
  writeFileSync(`dist/${slug}/.nojekyll`, '') // sajikan apa adanya, tanpa Jekyll
  console.log(`selesai: dist/${slug}`)
}
