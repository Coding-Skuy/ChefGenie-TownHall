import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/inter'
import './tokens/warna.css'
import './tokens/tipografi.css'
import './tokens/ruang.css'
import './gaya.css'
import Induk from './bagian/Induk.jsx'
import Divisi from './bagian/Divisi.jsx'
import Artikel, { SemuaArtikel } from './bagian/Artikel.jsx'
import { divisi, induk } from './divisi.js'

const slug = __DIVISI__
const { artikel } = document.documentElement.dataset // diisi skrip/bangun.mjs; "semua" untuk halaman daftar
const d = divisi[slug] ?? induk
createRoot(document.getElementById('root')).render(artikel === 'semua' ? <SemuaArtikel d={d} /> : artikel ? <Artikel d={d} id={artikel} /> : slug === 'chefgenie' ? <Induk /> : <Divisi slug={slug} />)
