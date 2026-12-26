// Pratinjau video: gambar yang sama dengan berkas jadinya, berulang, dengan tombol jeda dan musik.
import { useEffect, useRef, useState } from 'react'
import { LEBAR, lukis, musik, TINGGI } from './video.js'

const S = .5
const Tombol = ({ d, ...lain }) => <button type="button" {...lain}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg></button>

/** `tahan`: berhenti dulu selama perangkat dipakai membuat berkasnya. */
export default function Pemutar({ video, warna, tahan, kabar }) {
  const [main, setMain] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [bunyi, setBunyi] = useState(false)
  const [siapkan, setSiapkan] = useState(false)
  const kanvas = useRef(null), garis = useRef(null), t = useRef(0), ac = useRef(null), sumber = useRef(null)
  const jalan = main && !tahan

  // Saat diam, berhenti di isi pertama supaya gaya ceritanya terlihat.
  useEffect(() => { t.current = jalan ? 0 : video.scenes[0].dur + (video.scenes.length > 2 ? video.scenes[1].dur * .8 : 0) }, [video])
  useEffect(() => {
    const c = kanvas.current.getContext('2d', { alpha: false })
    let raf, lalu = 0
    const gambar = () => { c.setTransform(S, 0, 0, S, 0, 0); lukis(c, video, t.current, warna); garis.current.style.transform = `scaleX(${t.current / video.dur})` }
    const langkah = (kini) => {
      const s = sumber.current
      if (s && ac.current.state === 'running') t.current = Math.max(0, ac.current.currentTime - s.nol) % video.dur // suara yang memegang waktu
      else if (lalu) t.current = (t.current + Math.min(.1, (kini - lalu) / 1000)) % video.dur
      lalu = kini; gambar(); raf = requestAnimationFrame(langkah)
    }
    gambar()
    if (jalan) raf = requestAnimationFrame(langkah)
    return () => cancelAnimationFrame(raf)
  }, [video, warna, jalan])
  useEffect(() => {
    if (!bunyi || !jalan) return
    let batal = false
    ;(async () => {
      try {
        if (!video.bunyi) {
          setSiapkan(true)
          const m = await musik(video, () => new Promise((ya, tidak) => setTimeout(() => (batal ? tidak(new Error('usang')) : ya()))))
          const b = ac.current.createBuffer(2, m.left.length, 44100)
          b.copyToChannel(m.left, 0); b.copyToChannel(m.right, 1); video.bunyi = b
        }
        if (batal) return
        const s = Object.assign(ac.current.createBufferSource(), { buffer: video.bunyi, loop: true })
        s.connect(ac.current.destination); s.start(0, t.current); s.nol = ac.current.currentTime - t.current; sumber.current = s
      } catch { if (!batal) { setBunyi(false); kabar('Musiknya belum berhasil diputar.') } } finally { if (!batal) setSiapkan(false) }
    })()
    return () => { batal = true; setSiapkan(false); sumber.current?.stop(); sumber.current = null }
  }, [video, bunyi, jalan])
  useEffect(() => {
    const sembunyi = () => document.hidden && setMain(false)
    document.addEventListener('visibilitychange', sembunyi)
    return () => { document.removeEventListener('visibilitychange', sembunyi); ac.current?.close() }
  }, [])
  // Ponsel hanya mengizinkan suara yang dimulai langsung dari ketukan.
  const suara = () => { if (!bunyi) { ac.current ??= new AudioContext(); ac.current.resume(); setMain(true) } setBunyi(!bunyi) }

  return (
    <div className="pemutar">
      <canvas ref={kanvas} width={LEBAR * S} height={TINGGI * S} role="img" aria-label={`Pratinjau video: ${video.scenes.map((s) => s.title).join('. ')}`} />
      <div className="pemutar-alat">
        <Tombol disabled={tahan} onClick={() => { setMain(!main); ac.current?.resume() }} aria-label={main ? 'Jeda pratinjau' : 'Putar pratinjau'} d={main ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z'} />
        <Tombol disabled={tahan} onClick={suara} aria-pressed={bunyi} aria-busy={siapkan} aria-label="Musik pratinjau" d={`M4 9.500v5h3.500l4.500 4v-13l-4.500 4z ${bunyi ? 'M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11' : 'M16 9.500l5 5M21 9.500l-5 5'}`} />
      </div>
      <i ref={garis} />
    </div>
  )
}
