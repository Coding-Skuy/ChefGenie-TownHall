// Tombol dan lembar "Bagikan". Gambarnya dibuat oleh skrip/gambar-bagikan.cjs.
import { useRef, useState } from 'react'
import { alamat } from '../divisi.js'

const Ikon = ({ children }) => <svg className="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
const cerita = './bagikan/cerita.jpg'

async function salin(teks) {
  try { await navigator.clipboard.writeText(teks); return true } catch { return false }
}

export default function Bagikan({ d }) {
  const lembar = useRef(null), berkas = useRef(null)
  const [kabar, setKabar] = useState('')
  const [siapBerkas, setSiapBerkas] = useState(false)
  const url = alamat(d), u = encodeURIComponent(url)
  const teks = `${d.judul}\n\n${d.ringkas}\n\n${url}`

  function buka() {
    setKabar('')
    lembar.current.showModal()
    // Gambar diambil lebih dulu: menu berbagi HP harus dibuka tepat saat tombol ditekan.
    if (!berkas.current && navigator.canShare) {
      fetch(cerita).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => {
        const f = new File([b], `${d.nama.toLowerCase()}-cerita.jpg`, { type: 'image/jpeg' })
        if (navigator.canShare({ files: [f] })) { berkas.current = f; setSiapBerkas(true) }
      }).catch(() => {})
    }
  }
  const tutup = () => lembar.current.close()
  const salinLalu = async (isi, berhasil) => setKabar((await salin(isi)) ? berhasil : `Belum bisa menyalin otomatis. Alamatnya: ${url}`)

  async function instagram(e) {
    if (berkas.current) {
      e.preventDefault()
      const disalin = salin(url)
      try { await navigator.share({ files: [berkas.current] }) } catch (g) { if (g.name !== 'AbortError') setKabar('Menu berbagi tidak terbuka. Simpan gambar di atas, lalu unggah ke Instagram.'); return }
      if (await disalin) setKabar('Tautan sudah disalin. Tempel sebagai stiker tautan di Story.')
    } else salinLalu(url, 'Gambar diunduh dan tautan disalin. Unggah ke Story, lalu tempel tautannya sebagai stiker.')
  }

  const luar = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <>
      <button className="buka-bagikan" type="button" onClick={buka}><Ikon><circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" /><path d="M8.3 10.700l7.4-4.400M8.3 13.300l7.4 4.4" /></Ikon><span>Bagikan</span></button>
      <dialog ref={lembar} className="lembar" aria-labelledby="j-bagikan" onClick={(e) => e.target === lembar.current && tutup()}>
        <div>
          <div className="lembar-kepala"><h2 id="j-bagikan">Bagikan {d.nama}</h2><button type="button" className="tutup-laci" onClick={tutup}>Tutup</button></div>
          <img src="./bagikan/kartu.jpg" width="1200" height="630" loading="lazy" alt={`Gambar pratinjau ${d.nama}: ${d.judul}`} />
          <ul>
            <li><a href={cerita} download={`${d.nama.toLowerCase()}-cerita.jpg`} onClick={instagram}><Ikon><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M16.8 7.200v0" /></Ikon>Instagram<small>{siapBerkas ? 'Kirim gambar Story' : 'Unduh gambar Story'}</small></a></li>
            <li><a href={`https://www.threads.net/intent/post?text=${encodeURIComponent(teks)}`} {...luar}><Ikon><path d="M16 12a4 4 0 1 0-4 4c2.5 0 4-1.5 4-4zm0-3.500V13c0 3.5 4.5 3 4.5-1A8.5 8.5 0 1 0 16 19.5" /></Ikon>Threads<small>Teks sudah terisi</small></a></li>
            <li><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} onClick={() => salinLalu(teks, 'Teks sudah disalin. Tempel di kiriman LinkedIn Anda.')} {...luar}><Ikon><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 11v5M8 7.800v0M12 16v-5M12 13.200c0-3 4.2-3 4.2 0V16" /></Ikon>LinkedIn<small>Teks ikut disalin</small></a></li>
            <li><a href={`https://wa.me/?text=${encodeURIComponent(teks)}`} {...luar}><Ikon><path d="M3.5 20.500l1.2-4.200A8.5 8.5 0 1 1 8 19.500z" /><path d="M9 8.500c0 4 2.5 6.5 6.5 6.500l.5-2-2-1-1 1c-1-.5-1.7-1.2-2.2-2.200l1-1-1-2z" /></Ikon>WhatsApp<small>Teks sudah terisi</small></a></li>
          </ul>
          <button type="button" className="tombol kedua" onClick={() => salinLalu(url, 'Tautan sudah disalin.')}>Salin tautan</button>
          <p className="kabar" role="status">{kabar}</p>
        </div>
      </dialog>
    </>
  )
}
