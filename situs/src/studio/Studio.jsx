// Studio posting: pilih aplikasi, jenis kiriman (video, gambar, atau teks), lalu gayanya.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Lambang, logo } from '../komponen/lambang.jsx'
import { captionAwal, GAYA_TEKS, panjang } from './caption.js'
import Pemutar from './Pemutar.jsx'
import { gambar, RUANG, TATA, UKURAN, WARNA, warnai } from './poster.js'
import { potret } from './potret.js'
import { buatVideo, gayaVideo, kodekVideo, pokok, susun } from './video.js'

const semuaFoto = import.meta.glob(['../aset/kartu-*.webp', '../aset/hero.webp'], { eager: true, import: 'default' })
const enc = encodeURIComponent
// `jenis` pertama adalah pilihan awal. `teks`: caption ikut lewat tautan. `tempel`: hanya menerima alamat, jadi caption disalin.
const APLIKASI = [
  { id: 'ig', nama: 'Instagram', jenis: ['video', 'gambar'], batas: 2200, buka: 'https://www.instagram.com/', petunjuk: 'Pilih Reels, Feed, atau Story di Instagram, lalu tempel captionnya.' },
  { id: 'tiktok', nama: 'TikTok', jenis: ['video', 'gambar'], batas: 2200, buka: 'https://www.tiktok.com/upload', petunjuk: 'Kalau deskripsinya kosong, tekan lama kolomnya lalu pilih Tempel.' },
  { id: 'youtube', nama: 'YouTube Shorts', jenis: ['video'], batas: 100, judul: true, buka: 'https://www.youtube.com/upload', petunjuk: 'Yang disalin adalah judulnya. Deskripsi boleh ditambahkan belakangan.' },
  { id: 'wa', nama: 'WhatsApp', jenis: ['video', 'gambar', 'teks'], buka: 'https://web.whatsapp.com/', teks: (t) => `https://wa.me/?text=${enc(t)}`, petunjuk: 'Bisa untuk Status, grup, atau dikirim ke satu orang.' },
  { id: 'fb', nama: 'Facebook', jenis: ['video', 'gambar', 'teks'], buka: 'https://www.facebook.com/', tempel: (u) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}`, petunjuk: 'Pilih Feed, Reels, atau Cerita di Facebook, lalu tempel captionnya.' },
  { id: 'threads', nama: 'Threads', jenis: ['gambar', 'video', 'teks'], batas: 500, buka: 'https://www.threads.net/', teks: (t) => `https://www.threads.net/intent/post?text=${enc(t)}`, petunjuk: 'Tempel captionnya, lalu lampirkan berkasnya.' },
  { id: 'linkedin', nama: 'LinkedIn', jenis: ['gambar', 'video', 'teks'], batas: 3000, buka: 'https://www.linkedin.com/feed/', tempel: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}`, petunjuk: 'Tempel captionnya, lalu lampirkan berkasnya.' },
]
const JENIS = { video: 'Video', gambar: 'Gambar', teks: 'Teks saja' }
const BENTUK = [['feed', 'Feed 4:5'], ['cerita', 'Penuh 9:16'], ['kartu', 'Melebar']]
const diPonsel = matchMedia('(pointer: coarse)').matches
const diIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
// Menu berbagi ponsel memuat aplikasi sosial. Di komputer tidak, jadi berkasnya diunduh.
const bisaKirim = (nama, type) => { try { return diPonsel && navigator.canShare({ files: [new File(['x'], nama, { type })] }) } catch { return false } }
const kirim = { gambar: bisaKirim('x.png', 'image/png'), video: bisaKirim('x.mp4', 'video/mp4') }
const salin = async (t) => { try { await navigator.clipboard.writeText(t); return true } catch { return false } }
const kanvasDari = (g) => { const c = Object.assign(document.createElement('canvas'), { width: g.width, height: g.height }); c.getContext('2d').drawImage(g, 0, 0); return c }

function Pilihan({ nama, daftar, nilai, ubah }) {
  return <fieldset className="pilihan"><legend>{nama}</legend>{daftar.map(([id, t, contoh]) => <label key={id}><input type="radio" name={`studio-${nama}`} checked={nilai === id} onChange={() => ubah(id)} />{contoh && <i style={{ background: contoh }} />}{t}</label>)}</fieldset>
}

/** `it`: { d, slug, nama, judul, ringkas, label, url, html?, kutipan?, blok?, judulBlok? } */
export default function Studio({ it, tutup }) {
  const lembar = useRef(null), aksi = useRef(null), nomor = useRef(0), waktu = useRef(0), kerja = useRef(null)
  const [aid, setAid] = useState('ig')
  const [mau, setMau] = useState(null) // jenis yang dipilih pembaca, dipakai di aplikasi lain selama bisa
  const [bentuk, setBentuk] = useState(it.blok ? 'cerita' : 'feed')
  const [tata, setTata] = useState(it.kutipan ? 'kutipan' : 'foto')
  const [warna, setWarna] = useState('krem')
  const [tulisan, setTulisan] = useState(it.kutipan || it.judul)
  const [ringkas, setRingkas] = useState(true)
  const [gayaTeks, setGayaTeks] = useState('cerita')
  const [caption, setCaption] = useState({})
  const [hasil, setHasil] = useState(null) // gambar: { url, blob, kunci, bentuk }
  const [kabar, setKabar] = useState('')
  const [bisaVideo, setBisaVideo] = useState(null)
  const [video, setVideo] = useState(null)
  const [klip, setKlip] = useState(null) // berkas video: { url, blob, musik }
  const [maju, setMaju] = useState(-1)

  const app = APLIKASI.find((x) => x.id === aid)
  const jenis = app.jenis.includes(mau) ? mau : app.jenis[0]
  const klipnya = jenis === 'video' && bisaVideo !== false
  const buntu = app.judul && bisaVideo === false // YouTube tidak menerima gambar
  // Potret blok lebih terbaca di bidang tegak daripada di kartu yang melebar.
  const daftarBentuk = it.blok ? BENTUK.slice(0, 2) : BENTUK
  const format = jenis === 'video' ? 'cerita' : bentuk
  const daftarGaya = useMemo(() => gayaVideo(it, pokok(it).length), [it])
  const [gaya, setGaya] = useState(daftarGaya[0]?.[0])
  const kunciTeks = `${aid} ${gayaTeks}`
  const teks = caption[kunciTeks] ?? captionAwal(it, app, gayaTeks)
  const jumlah = panjang(teks), lewat = app.batas && jumlah > app.batas

  const bahan = useMemo(() => ({
    sumber: it.judul, label: it.label, konfirmasi: it.konfirmasi, nama: it.nama, alamat: it.url.replace(/^https:\/\/|\/$/g, '').replace(/\/artikel\/.*/, ''),
    aksen: it.slug === 'chefgenie' ? '#DCEACD' : it.d.aksen, palet: it.d.warna, logo: logo(it.slug),
    foto: semuaFoto[`../aset/${it.slug === 'chefgenie' ? 'hero' : `kartu-${it.slug}`}.webp`],
  }), [it])
  const palet = useMemo(() => warnai(WARNA.find((w) => w.id === warna), bahan), [warna, bahan])
  // Tombol menunggu sampai gambar sesuai pilihan terakhir; gambar lama tetap terlihat selama ukurannya sama.
  const kunci = JSON.stringify([tulisan, ringkas, warna, tata, format])
  const pakaiGambar = jenis === 'gambar' || (jenis === 'video' && bisaVideo === false && !buntu)
  const berkas = klipnya ? klip : pakaiGambar && hasil?.kunci === kunci ? hasil : null

  useEffect(() => { lembar.current.showModal(); kodekVideo().then((k) => setBisaVideo(!!k)); return () => { clearTimeout(waktu.current); kerja.current?.abort() } }, [])
  useEffect(() => () => { if (hasil) URL.revokeObjectURL(hasil.url) }, [hasil])
  useEffect(() => () => { if (klip) URL.revokeObjectURL(klip.url) }, [klip])
  useEffect(() => {
    if (!pakaiGambar) return
    const n = ++nomor.current
    const t = setTimeout(async () => {
      try {
        const blob = await gambar({ ...bahan, blok: it.blok && await potret(it.blok, it.judulBlok, RUANG[format]), judul: tulisan.trim() || it.judul, sub: ringkas && !it.kutipan ? it.ringkas : '', kutipan: !!it.kutipan }, WARNA.find((w) => w.id === warna), format, tata)
        if (n === nomor.current) setHasil({ url: URL.createObjectURL(blob), blob, kunci, bentuk: format })
      } catch { if (n === nomor.current) setKabar('Gambar belum bisa dibuat di peramban ini. Caption tetap bisa disalin.') }
    }, 120)
    return () => clearTimeout(t)
  }, [kunci, it, pakaiGambar])
  const perluVideo = jenis === 'video' && bisaVideo
  useEffect(() => {
    if (!perluVideo) return
    let batal = false
    ;(async () => {
      try {
        const v = await susun(it, bahan, gaya, it.blok && kanvasDari(await potret(it.blok, it.judulBlok, { w: 820, h: 2600 })))
        if (!batal) setVideo(v)
      } catch { if (!batal) setKabar('Video belum bisa disiapkan. Coba pilih Gambar.') }
    })()
    return () => { batal = true }
  }, [it, gaya, perluVideo])
  // Gaya atau warna lain berarti video baru.
  useEffect(() => () => { kerja.current?.abort(); kerja.current = null; setMaju(-1); setKlip(null) }, [gaya, warna])

  const beri = (t) => { setKabar(t); clearTimeout(waktu.current); waktu.current = setTimeout(() => setKabar(''), 8000) }
  const salinDan = async (t, ok) => beri((await salin(t)) ? ok : 'Belum bisa menyalin otomatis. Pilih teksnya, lalu salin sendiri.')
  const macam = klipnya ? 'video' : 'gambar', apa = app.judul ? 'Judul' : 'Caption'
  const namaBerkas = `${it.nama.toLowerCase()}-${klipnya ? `${it.blok ? 'blok' : gaya}.mp4` : `${it.blok ? 'gambar' : tata}-${format}.png`}`
  const unduh = () => { Object.assign(document.createElement('a'), { href: berkas.url, download: namaBerkas }).click() }
  // Tombol yang ditekan berganti; fokusnya dipindah ke penggantinya.
  const fokus = () => requestAnimationFrame(() => { if (!lembar.current?.contains(document.activeElement) || document.activeElement === lembar.current) aksi.current?.querySelector('button, a')?.focus({ preventScroll: true }) })

  async function olah() {
    const ini = (kerja.current = new AbortController())
    setMaju(0); setKabar('Membuat video'); fokus()
    try {
      const { blob, musik } = await buatVideo(video, palet, (k) => { if (kerja.current === ini) setMaju(k) }, ini.signal)
      if (kerja.current !== ini) return
      setKlip({ url: URL.createObjectURL(blob), blob, musik }); beri(musik ? 'Video siap.' : 'Video siap, tetapi musiknya belum berhasil dibuat. Musik bisa ditambahkan di aplikasinya.')
    } catch (e) { if (kerja.current !== ini) return; if (e.name !== 'AbortError') beri('Video belum berhasil dibuat di peramban ini. Coba lagi, atau pilih Gambar.') }
    kerja.current = null; setMaju(-1); fokus()
  }
  const batalkan = () => { kerja.current?.abort(); kerja.current = null; setMaju(-1); beri('Dibatalkan.'); fokus() }

  async function bagikan() {
    const disalin = salin(teks) // dimulai tanpa ditunggu, supaya ketukan masih berlaku untuk menu berbagi
    if (kirim[macam]) {
      const isi = { files: [new File([berkas.blob], namaBerkas, { type: berkas.blob.type })] }
      // Di iOS dan aplikasi Meta, teks tambahan bisa menyembunyikan pilihan atau membuka editor yang salah.
      if (!diIOS && aid !== 'ig' && aid !== 'fb') isi.text = teks
      try { await navigator.share(isi) } catch (e) { if (e.name !== 'AbortError') beri(`Menu berbagi tidak terbuka. Coba unduh ${macam}nya.`); return }
      if (await disalin) beri(`${apa} sudah disalin, tinggal ditempel.`)
      return
    }
    unduh(); window.open(app.buka, '_blank', 'noopener')
    beri(`${JENIS[macam]} diunduh${(await disalin) ? ` dan ${apa.toLowerCase()} disalin` : ''}. Tinggal lampirkan di ${app.nama}.`)
  }
  const acak = () => {
    const lain = (d, kini) => { const s = d.filter((x) => x !== kini); return s[Math.floor(Math.random() * s.length)] ?? kini }
    setWarna(lain(WARNA.map((w) => w.id), warna))
    if (klipnya) setGaya(lain(daftarGaya.map((g) => g[0]), gaya)); else if (!it.blok) setTata(lain(TATA.map((t) => t[0]), tata))
  }
  const luar = { target: '_blank', rel: 'noopener noreferrer' }
  const tegak = jenis !== 'teks' && format === 'cerita'

  return (
    <dialog ref={lembar} className="studio" aria-labelledby="j-studio" onClose={tutup} onClick={(e) => e.target === lembar.current && lembar.current.close()}>
      <div className="studio-isi">
        <div className="studio-kepala"><h2 id="j-studio">{it.blok ? 'Bagikan bagian ini' : it.kutipan ? 'Bagikan kutipan' : `Bagikan ${it.artikel ? 'artikel' : it.nama}`}</h2><button type="button" className="tutup-laci" onClick={() => lembar.current.close()}>Tutup</button></div>
        <Pilihan nama="Bagikan ke" daftar={APLIKASI.map((x) => [x.id, x.nama])} nilai={aid} ubah={setAid} />
        <Pilihan nama="Jenis kiriman" daftar={app.jenis.map((j) => [j, JENIS[j]])} nilai={jenis} ubah={setMau} />
        <div className="studio-badan">
          <div>
            <div className="pratinjau" data-format={tegak ? 'cerita' : bentuk} aria-busy={klipnya ? !video : pakaiGambar && !berkas}>
              {!tegak && <p className="pratinjau-akun"><Lambang n={it.slug} /><span><b>{it.nama}</b>{app.nama}</span></p>}
              {jenis !== 'teks' && <div className="pratinjau-gambar" style={{ aspectRatio: UKURAN[format].join('/') }}>
                {klipnya ? video && <Pemutar video={video} warna={palet} tahan={maju >= 0} kabar={beri} /> : hasil?.bentuk === format && !buntu && <img src={hasil.url} alt={`Pratinjau gambar: ${it.judulBlok ?? tulisan}`} />}
              </div>}
              {!tegak && <p className="pratinjau-teks">{teks}</p>}
            </div>
            {jenis !== 'teks' && !buntu && <button type="button" className="tombol kedua acak" onClick={acak} disabled={maju >= 0}>Acak gaya</button>}
          </div>
          <div className="studio-atur">
            {jenis === 'video' && (bisaVideo === false
              ? <p className="petunjuk">Peramban ini belum bisa membuat video{buntu ? '' : ', jadi dipakai gambar tegak'}. Coba Chrome, Edge, atau Safari versi baru.</p>
              : <>{daftarGaya.length > 1 && <Pilihan nama="Gaya cerita" daftar={daftarGaya} nilai={gaya} ubah={setGaya} />}
                <p className="petunjuk">{video ? `${Math.round(video.dur)} detik` : 'Video'}, dengan musik latar yang dibuat di perangkat Anda. Tekan ikon suara untuk mendengarnya.</p></>)}
            {jenis === 'gambar' && <Pilihan nama="Ukuran" daftar={daftarBentuk} nilai={bentuk} ubah={setBentuk} />}
            {pakaiGambar && !it.blok && <Pilihan nama="Tata letak" daftar={TATA} nilai={tata} ubah={setTata} />}
            {jenis !== 'teks' && !buntu && <Pilihan nama="Warna" daftar={WARNA.map((w) => [w.id, w.nama, w.id === 'hutan' ? it.d.warna.utama : w.id === 'emas' ? it.d.warna.emas : w.bg || bahan.aksen])} nilai={warna} ubah={setWarna} />}
            {pakaiGambar && !it.blok && <label className="isian">Tulisan di gambar<textarea rows="3" maxLength="280" value={tulisan} onChange={(e) => setTulisan(e.target.value)} /></label>}
            {pakaiGambar && !it.kutipan && !it.blok && <label className="centang"><input type="checkbox" checked={ringkas} onChange={(e) => setRingkas(e.target.checked)} />Tampilkan ringkasan di gambar</label>}
            {!app.judul && <Pilihan nama="Gaya caption" daftar={GAYA_TEKS} nilai={gayaTeks} ubah={setGayaTeks} />}
            <label className="isian">{apa}<textarea rows={app.judul ? 2 : 6} value={teks} onChange={(e) => setCaption({ ...caption, [kunciTeks]: e.target.value })} />{app.batas && <small className={lewat ? 'lewat' : ''}>{jumlah} dari {app.batas} karakter</small>}</label>
            <div className="studio-aksi" ref={aksi}>
              {jenis === 'teks'
                ? app.teks
                  ? <a className="tombol utama" href={lewat ? undefined : app.teks(teks)} aria-disabled={lewat || undefined} {...luar}>Kirim ke {app.nama}</a>
                  : <a className="tombol utama" href={app.tempel(it.url)} onClick={() => salinDan(teks, `Caption disalin. Tempel di kotak kiriman ${app.nama}.`)} {...luar}>Buka {app.nama}</a>
                : maju >= 0
                  ? <><div className="kemajuan" role="progressbar" aria-label="Membuat video" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(maju * 100)}><i style={{ transform: `scaleX(${maju})` }} /><span>Membuat video, {Math.round(maju * 100)}%</span></div><button type="button" className="tombol kedua" onClick={batalkan}>Batal</button></>
                  : klipnya && !klip
                    ? <button type="button" className="tombol utama" disabled={!video || !bisaVideo} onClick={olah}>Buat video</button>
                    : !buntu && <><button type="button" className="tombol utama" disabled={!berkas || lewat} onClick={bagikan}>{kirim[macam] ? `Bagikan ke ${app.nama}` : `Unduh dan buka ${app.nama}`}</button><button type="button" className="tombol kedua" disabled={!berkas} onClick={unduh}>Unduh {macam}{klip && klipnya ? ` (${(klip.blob.size / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB)` : ''}</button></>}
              <button type="button" className="tombol kedua" onClick={() => salinDan(teks, `${apa} disalin.`)}>Salin {apa.toLowerCase()}</button>
              {tegak && !app.judul && aid !== 'tiktok' && <button type="button" className="tombol kedua" onClick={() => salinDan(it.url, 'Tautan disalin. Tempel di stiker Tautan pada Story.')}>Salin tautan stiker</button>}
            </div>
            <p className="petunjuk">{jenis === 'teks' ? 'Tautannya akan menampilkan gambar bawaan halaman.' : `${kirim[macam] ? `Pilih ${app.nama} di menu berbagi. ` : ''}${app.petunjuk}`}</p>
            <p className="kabar" role="status">{kabar}</p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
