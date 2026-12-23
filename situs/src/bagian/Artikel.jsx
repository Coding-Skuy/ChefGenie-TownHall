import { useEffect, useRef, useState } from 'react'
import semua from 'virtual:artikel'
import { alamat, divisi, induk } from '../divisi.js'
import Bagikan, { bahan } from '../komponen/Bagikan.jsx'
import { BagianAjakan, Footer, KepalaBagian, Lencana, Navbar, Tautan, Tombol } from '../komponen/dasar.jsx'
import Studio from '../studio/Studio.jsx'

const tanggal = (t) => new Date(`${t}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
const pemilik = (a) => divisi[a.situs] ?? induk
export const adaArtikel = semua.length > 0

const Kartu = ({ a, d, Judul = 'h3' }) => (
  <li style={{ '--accent': pemilik(a).aksen }}>
    <p className="artikel-info"><b>{a.kategori}</b>{d === induk && a.situs !== 'chefgenie' ? `${pemilik(a).nama}, ` : ''}{tanggal(a.tanggal)}</p>
    <Judul>{a.judul}</Judul><p>{a.ringkas}</p>
    <Tautan href={pemilik(a) === d ? `./artikel/${a.id}/` : `${alamat(pemilik(a))}artikel/${a.id}/`} aria-label={`Baca: ${a.judul}`}>Baca artikel</Tautan>
  </li>
)

/** Cuplikan artikel di beranda dan di akhir artikel. Tidak tampil selama belum ada artikel yang terbit. */
export function BagianArtikel({ d, kecuali }) {
  const daftar = semua.filter((a) => a !== kecuali).slice(0, d === induk && !kecuali ? 6 : 3)
  if (!daftar.length) return null
  return (
    <section className="artikel-daftar" id={kecuali ? undefined : 'artikel'} aria-labelledby="j-artikel">
      <div className="wadah">
        <KepalaBagian id="j-artikel" judul={kecuali ? 'Baca juga' : d === induk ? 'Cerita dan pengetahuan dari ekosistem' : `Artikel ${d.nama}`} />
        <ul>{daftar.map((a) => <Kartu key={a.situs + a.id} a={a} d={d} />)}</ul>
        <p className="artikel-semua"><Tombol href="./artikel/">Lihat semua artikel ({semua.length})</Tombol></p>
      </div>
    </section>
  )
}

const menu = [['./artikel/', 'Artikel'], ['#perjalanan', 'Ekosistem']]
const ajakan = (d) => ['#ajakan', d === induk ? 'Ikut Membangun' : 'Beri Masukan']
const Penutup = ({ d }) => <BagianAjakan d={d} judul={d === induk ? 'Bergabung dengan Ekosistem ChefGenie' : d.ajakan[0]} teks={d === induk ? 'Mari bersama membangun masa depan pangan Indonesia yang lebih baik.' : d.ajakan[1]} />

/** Halaman /artikel/: semua artikel. Di situs induk, pembaca bisa menyaring menurut divisi. */
export function SemuaArtikel({ d }) {
  const [saring, setSaring] = useState(null)
  const situs = Object.keys(divisi).filter((k) => semua.some((a) => a.situs === k))
  const daftar = saring ? semua.filter((a) => a.situs === saring) : semua
  return (
    <>
      <Navbar d={d} kini="./artikel/" ajakan={ajakan(d)} menu={menu} />
      <main style={{ '--accent': d.aksen }}>
        <section className="artikel-daftar semua" aria-labelledby="j-semua">
          <div className="wadah">
            <div className="kepala-bagian"><h1 id="j-semua">Semua artikel {d.nama}</h1><p className="pembuka-teks">{d === induk ? 'Cerita dan pengetahuan dari keenam divisi, dari kebun sampai dapur.' : d.ringkas}</p></div>
            {d === induk && situs.length > 1 && (
              <div className="saring" role="group" aria-label="Saring menurut divisi">
                {[null, ...situs].map((k) => <button key={k ?? 'semua'} type="button" aria-pressed={saring === k} onClick={() => setSaring(k)}>{k ? divisi[k].nama : 'Semua'}</button>)}
              </div>
            )}
            <p className="artikel-jumlah" role="status">{daftar.length} artikel</p>
            <ul>{daftar.map((a) => <Kartu key={a.situs + a.id} a={a} d={d} Judul="h2" />)}</ul>
            {d !== induk && <p className="artikel-semua"><Tombol jenis="kedua" href={`${alamat(induk)}artikel/`}>Artikel dari semua divisi</Tombol></p>}
          </div>
        </section>
        <Penutup d={d} />
      </main>
      <Footer d={d} />
    </>
  )
}

export default function Artikel({ d, id }) {
  const a = semua.find((x) => x.id === id && pemilik(x) === d)
  const isi = useRef(null)
  const [pilih, setPilih] = useState(null) // teks yang disorot pembaca: { teks, x, y }
  const [studio, setStudio] = useState(null)
  useEffect(() => {
    const cek = () => {
      const s = getSelection(), teks = s.toString().replace(/\s+/g, ' ').trim()
      if (s.isCollapsed || !isi.current?.contains(s.anchorNode) || !isi.current.contains(s.focusNode) || teks.length < 12 || teks.length > 280) return setPilih(null)
      const r = s.getRangeAt(0).getBoundingClientRect()
      setPilih({ teks, x: Math.min(Math.max(r.left + r.width / 2, 100), innerWidth - 100) + scrollX, y: r.bottom + scrollY + 12 })
    }
    document.addEventListener('selectionchange', cek)
    return () => document.removeEventListener('selectionchange', cek)
  }, [])
  return (
    <>
      <Navbar d={d} artikel={a} kini="./artikel/" ajakan={ajakan(d)} menu={menu} />
      <main style={{ '--accent': d.aksen }}>
        <article className="artikel">
          <header>
            <Lencana ikon={d === induk ? 'hemat' : a.situs}>{a.kategori}</Lencana>
            <h1>{a.judul}</h1>
            <p className="pembuka-teks">{a.ringkas}</p>
            <div className="artikel-alat"><p>{tanggal(a.tanggal)}, {a.menit} menit baca</p><Bagikan d={d} artikel={a} kelas="tombol kedua">Bagikan artikel</Bagikan></div>
          </header>
          <div className="prosa" ref={isi} dangerouslySetInnerHTML={{ __html: a.html }} />
          <p className="petunjuk">Sorot satu kalimat untuk membagikannya sebagai gambar.</p>
          {semua.length > 1 || <Tautan href="#awal">Kembali ke {d.nama}</Tautan>}
        </article>
        <BagianArtikel d={d} kecuali={a} />
        <Penutup d={d} />
      </main>
      <Footer d={d} />
      {pilih && !studio && <button type="button" className="tombol utama sorot" style={{ left: pilih.x, top: pilih.y }} onMouseDown={(e) => e.preventDefault()} onClick={() => setStudio(bahan(d, a, pilih.teks))}>Bagikan kutipan</button>}
      {studio && <Studio it={studio} tutup={() => { setStudio(null); setPilih(null) }} />}
    </>
  )
}
