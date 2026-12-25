// Studio posting: pilih platform, tata letak, warna, dan tulisan, lalu bagikan.
import { useEffect, useRef, useState } from 'react'
import { Lambang, logo } from '../komponen/lambang.jsx'
import { gambar, RUANG, TATA, UKURAN, WARNA } from './poster.js'
import { potret } from './potret.js'

const semuaFoto = import.meta.glob(['../aset/kartu-*.webp', '../aset/hero.webp'], { eager: true, import: 'default' })
const enc = encodeURIComponent
// `teks`: caption ikut terkirim lewat tautan. `tempel`: platform hanya menerima alamat, jadi caption disalin.
const PLATFORM = [
  { id: 'cerita', nama: 'IG Story', format: 'cerita' },
  { id: 'feed', nama: 'IG Post', format: 'feed', batas: 2200 },
  { id: 'wa', nama: 'WhatsApp', format: 'feed', teks: (t) => `https://wa.me/?text=${enc(t)}` },
  { id: 'threads', nama: 'Threads', format: 'feed', batas: 500, teks: (t) => `https://www.threads.net/intent/post?text=${enc(t)}` },
  { id: 'fb', nama: 'Facebook', format: 'kartu', tempel: (u) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}` },
  { id: 'linkedin', nama: 'LinkedIn', format: 'kartu', batas: 3000, tempel: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}` },
]
const bisaKirimBerkas = (() => { try { return navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] }) } catch { return false } })()
const salin = async (t) => { try { await navigator.clipboard.writeText(t); return true } catch { return false } }

function captionAwal(it, id) {
  const inti = it.blok ? `${it.judulBlok}\n\nDari artikel: ${it.judul}` : it.kutipan ? `“${it.kutipan}”\n\nDari: ${it.judul}` : `${it.judul}\n\n${it.ringkas}`
  if (id === 'feed') return `${inti}\n\nSelengkapnya: ${it.url}\n\n#ChefGenie #${it.nama === 'ChefGenie' ? 'PanganIndonesia' : it.nama}`
  if (id === 'linkedin' || id === 'fb') return `${inti}\n\nSelengkapnya: ${it.url}\n\n#ChefGenie`
  return `${inti}\n\n${it.url}`
}

function Pilihan({ nama, daftar, nilai, ubah }) {
  return <fieldset className="pilihan"><legend>{nama}</legend>{daftar.map(([id, t, contoh]) => <label key={id}><input type="radio" name={`studio-${nama}`} checked={nilai === id} onChange={() => ubah(id)} />{contoh && <i style={{ background: contoh }} />}{t}</label>)}</fieldset>
}

/** `it`: { d, slug, nama, judul, ringkas, label, url, kutipan?, blok?, judulBlok? } */
export default function Studio({ it, tutup }) {
  const lembar = useRef(null), nomor = useRef(0), waktu = useRef(0)
  const [pid, setPid] = useState('cerita')
  const [tata, setTata] = useState(it.kutipan ? 'kutipan' : 'foto')
  const [warna, setWarna] = useState('krem')
  const [tulisan, setTulisan] = useState(it.kutipan || it.judul)
  const [ringkas, setRingkas] = useState(true)
  const [caption, setCaption] = useState({})
  const [hasil, setHasil] = useState(null) // { url, blob, kunci, format }
  const [kabar, setKabar] = useState('')
  const pilihan = PLATFORM.find((x) => x.id === pid)
  // Potret blok lebih terbaca di bidang tegak daripada di kartu yang melebar.
  const p = it.blok && pilihan.format === 'kartu' ? { ...pilihan, format: 'feed' } : pilihan
  const teks = caption[pid] ?? captionAwal(it, pid)
  const jumlah = [...teks].length, lewat = p.batas && jumlah > p.batas
  // Tombol menunggu sampai gambar sesuai pilihan terakhir; gambar lama tetap terlihat selama ukurannya sama.
  const kunci = JSON.stringify([tulisan, ringkas, warna, tata, p.format])
  const siap = hasil?.kunci === kunci, tampil = hasil?.format === p.format

  useEffect(() => { lembar.current.showModal(); return () => clearTimeout(waktu.current) }, [])
  useEffect(() => () => { if (hasil) URL.revokeObjectURL(hasil.url) }, [hasil])
  useEffect(() => {
    const n = ++nomor.current
    const t = setTimeout(async () => {
      try {
        const blob = await gambar({
          blok: it.blok && await potret(it.blok, it.judulBlok, RUANG[p.format]),
          judul: tulisan.trim() || it.judul, sub: ringkas && !it.kutipan ? it.ringkas : '', kutipan: !!it.kutipan, sumber: it.judul,
          label: it.label, nama: it.nama, alamat: it.url.replace(/^https:\/\/|\/$/g, '').replace(/\/artikel\/.*/, ''),
          aksen: it.slug === 'chefgenie' ? '#DCEACD' : it.d.aksen,
          palet: it.d.warna, logo: logo(it.slug),
          foto: semuaFoto[`../aset/${it.slug === 'chefgenie' ? 'hero' : `kartu-${it.slug}`}.webp`],
        }, WARNA.find((w) => w.id === warna), p.format, tata)
        if (n === nomor.current) setHasil({ url: URL.createObjectURL(blob), blob, kunci, format: p.format })
      } catch { if (n === nomor.current) setKabar('Gambar belum bisa dibuat di peramban ini. Tautan dan caption tetap bisa dibagikan.') }
    }, 120)
    return () => clearTimeout(t)
  }, [kunci, it])

  const beri = (t) => { setKabar(t); clearTimeout(waktu.current); waktu.current = setTimeout(() => setKabar(''), 6000) }
  const salinDan = async (t, ok) => beri((await salin(t)) ? ok : 'Belum bisa menyalin otomatis. Pilih teksnya, lalu salin sendiri.')
  const namaBerkas = `${it.nama.toLowerCase()}-${it.blok ? 'gambar' : tata}-${p.format}.png`
  const unduh = () => { Object.assign(document.createElement('a'), { href: hasil.url, download: namaBerkas }).click() }

  async function kirimGambar() {
    const disalin = salin(pid === 'cerita' ? it.url : teks)
    const apa = pid === 'cerita' ? 'Tautan' : 'Caption'
    if (bisaKirimBerkas) {
      try { await navigator.share({ files: [new File([hasil.blob], namaBerkas, { type: 'image/png' })] }) } catch (e) { if (e.name !== 'AbortError') beri('Menu berbagi tidak terbuka. Coba unduh gambarnya.'); return }
      if (await disalin) beri(`${apa} sudah disalin, tinggal ditempel.`)
    } else { unduh(); beri((await disalin) ? `Gambar diunduh dan ${apa.toLowerCase()} disalin.` : 'Gambar diunduh.') }
  }
  const luar = { target: '_blank', rel: 'noopener noreferrer' }
  const kelas = (utama) => `tombol ${utama ? 'utama' : 'kedua'}`

  return (
    <dialog ref={lembar} className="studio" aria-labelledby="j-studio" onClose={tutup} onClick={(e) => e.target === lembar.current && lembar.current.close()}>
      <div className="studio-isi">
        <div className="studio-kepala"><h2 id="j-studio">{it.blok ? 'Bagikan gambar' : it.kutipan ? 'Bagikan kutipan' : `Bagikan ${it.artikel ? 'artikel' : it.nama}`}</h2><button type="button" className="tutup-laci" onClick={() => lembar.current.close()}>Tutup</button></div>
        <Pilihan nama="Platform" daftar={PLATFORM.map((x) => [x.id, x.nama])} nilai={pid} ubah={setPid} />
        <div className="studio-badan">
          <div className="pratinjau" data-format={p.format} aria-busy={!siap}>
            {pid !== 'cerita' && <p className="pratinjau-akun"><Lambang n={it.slug} /><span><b>{it.nama}</b>{p.nama}</span></p>}
            <div className="pratinjau-gambar" style={{ aspectRatio: UKURAN[p.format].join('/') }}>{tampil && <img src={hasil.url} alt={`Pratinjau gambar: ${it.judulBlok ?? tulisan}`} />}{pid === 'cerita' && <span className="stiker">Stiker tautan di sini</span>}</div>
            {pid !== 'cerita' && <p className="pratinjau-teks">{teks}</p>}
          </div>
          <div className="studio-atur">
            {!it.blok && <Pilihan nama="Tata letak" daftar={TATA} nilai={tata} ubah={setTata} />}
            <Pilihan nama="Warna" daftar={WARNA.map((w) => [w.id, w.nama, w.id === 'hutan' ? it.d.warna.utama : w.id === 'emas' ? it.d.warna.emas : w.bg || (it.slug === 'chefgenie' ? '#DCEACD' : it.d.aksen)])} nilai={warna} ubah={setWarna} />
            {!it.blok && <label className="isian">Tulisan di gambar<textarea rows="3" maxLength="280" value={tulisan} onChange={(e) => setTulisan(e.target.value)} /></label>}
            {!it.kutipan && !it.blok && <label className="centang"><input type="checkbox" checked={ringkas} onChange={(e) => setRingkas(e.target.checked)} />Tampilkan ringkasan di gambar</label>}
            {pid === 'cerita'
              ? <p className="petunjuk">Setelah gambar masuk ke Story, tambahkan stiker Tautan dan tempel alamatnya.</p>
              : <label className="isian">Caption<textarea rows="6" value={teks} onChange={(e) => setCaption({ ...caption, [pid]: e.target.value })} />{p.batas && <small className={lewat ? 'lewat' : ''}>{jumlah} dari {p.batas} karakter</small>}</label>}
            <div className="studio-aksi">
              {p.teks && <a className={kelas(true)} href={lewat ? undefined : p.teks(teks)} aria-disabled={lewat || undefined} {...luar}>Kirim ke {p.nama}</a>}
              {p.tempel && <a className={kelas(true)} href={p.tempel(it.url)} onClick={() => salinDan(teks, `Caption disalin. Tempel di kotak kiriman ${p.nama}.`)} {...luar}>Buka {p.nama}</a>}
              <button type="button" className={kelas(!p.teks && !p.tempel)} disabled={!siap} onClick={kirimGambar}>{bisaKirimBerkas ? 'Bagikan gambar' : 'Unduh gambar'}</button>
              <button type="button" className={kelas()} onClick={() => (pid === 'cerita' ? salinDan(it.url, 'Tautan disalin.') : salinDan(teks, 'Caption disalin.'))}>{pid === 'cerita' ? 'Salin tautan' : 'Salin caption'}</button>
            </div>
            {(p.teks || p.tempel) && <p className="petunjuk">Tautan saja menampilkan gambar bawaan halaman. Agar gambar ini yang tampil, {bisaKirimBerkas ? 'pilih Bagikan gambar' : 'unduh lalu lampirkan'}.</p>}
            <p className="kabar" role="status">{kabar}</p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
