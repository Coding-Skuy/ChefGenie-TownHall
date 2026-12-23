import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/inter'
import './tokens/warna.css'
import './tokens/tipografi.css'
import './tokens/ruang.css'
import './gaya.css'
import Induk from './bagian/Induk.jsx'
import Divisi from './bagian/Divisi.jsx'

const slug = __DIVISI__
createRoot(document.getElementById('root')).render(slug === 'chefgenie' ? <Induk /> : <Divisi slug={slug} />)
