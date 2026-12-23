// Membangun satu situs statis per divisi ke dist/<divisi>/.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { divisi } from '../src/divisi.js'

for (const slug of Object.keys(divisi)) {
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], {
    stdio: 'inherit',
    env: { ...process.env, DIVISI: slug },
  })
  writeFileSync(`dist/${slug}/.nojekyll`, '') // sajikan apa adanya, tanpa Jekyll
  console.log(`selesai: dist/${slug}`)
}
