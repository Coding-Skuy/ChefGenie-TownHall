import { useEffect, useRef, useState } from 'react'
import semua, { seri } from 'virtual:artikel'
import { alamat, divisi, induk } from '../divisi.js'
import Bagikan, { bahan } from '../komponen/Bagikan.jsx'
import { BagianAjakan, Footer, KepalaBagian, Lencana, Navbar, Tautan, Tombol } from '../komponen/dasar.jsx'
import Studio from '../studio/Studio.jsx'

const tanggal = (t) => new Date(`${t}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
const pemilik = (a) => divisi[a.situs] ?? induk
export const adaArtikel = semua.length > 0

const tautan = (a, d) => (pemilik(a) === d ? `./artikel/${a.id}/` : `${alamat(pemilik(a))}artikel/${a.id}/`)
const PER_HALAMAN = 12
const Ilustrasi = ({ a, ...lain }) => <img className="ilustrasi" src={`./ilustrasi/${a.situs}-${a.id}.svg`} alt="" width="720" height="320" {...lain} />

const Kartu = ({ a, d, Judul = 'h3' }) => (
  <li style={{ '--accent': pemilik(a).aksen }}>
    <Ilustrasi a={a} loading="lazy" />
    <p className="artikel-info"><b>{a.kategori}</b>{d === induk && a.situs !== 'chefgenie' ? `${pemilik(a).nama}, ` : ''}{tanggal(a.tanggal)}</p>
    {a.seri && <p className="artikel-seri">Seri, bagian {a.bagian} dari {seri[a.seri].length}</p>}
    {a.konfirmasi && <p className="tanda-konfirmasi">Perlu dikonfirmasi ahli</p>}
    <Judul>{a.judul}</Judul><p>{a.ringkas}</p>
    <Tautan href={tautan(a, d)} aria-label={`Baca: ${a.judul}`}>Baca artikel</Tautan>
  </li>
)

/** Cuplikan artikel di beranda dan di akhir artikel. Tidak tampil selama belum ada artikel yang terbit. */
export function BagianArtikel({ d, kecuali }) {
  const daftar = semua.filter((a) => a !== kecuali && !(kecuali?.seri && a.seri === kecuali.seri)).slice(0, d === induk && !kecuali ? 6 : 3)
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

/** Artikel yang ditonjolkan di beranda divisi. Kepala artikel `sorot: nama-peraga | adegan` menampilkan peraganya langsung. */
export function Sorotan({ d }) {
  const a = semua.find((x) => x.sorot && pemilik(x) === d)
  if (!a) return null
  const [peraga, adegan] = a.sorot.split('|').map((x) => x.trim())
  return (
    <section className="sorotan" id="sorotan" aria-labelledby="j-sorotan">
      <div className="wadah">
        <div className="sorotan-teks">
          <KepalaBagian id="j-sorotan" label="Sorotan prototipe" judul={a.judul} />
          <p>{a.ringkas}</p>
          <Tombol href={tautan(a, d)}>Baca dan lihat cara kerjanya</Tombol>
        </div>
        <div className="sorotan-gambar"><iframe src={`./peraga/${peraga}/?adegan=${adegan}`} title={`Peraga bergerak: ${a.judul}`} loading="lazy" /></div>
      </div>
    </section>
  )
}

const menu = [['./artikel/', 'Artikel'], ['#perjalanan', 'Ekosistem']]
const ajakan = (d) => ['#ajakan', d === induk ? 'Ikut Membangun' : 'Beri Masukan']
const Penutup = ({ d }) => <BagianAjakan d={d} judul={d === induk ? 'Bergabung dengan Ekosistem ChefGenie' : d.ajakan[0]} teks={d === induk ? 'Mari bersama membangun masa depan pangan Indonesia yang lebih baik.' : d.ajakan[1]} />

/** Bagian sebelum, sesudah, dan daftar isi seri. Bagiannya boleh tersebar di beberapa situs. */
function Seri({ a, d }) {
  const bagian = seri[a.seri], i = a.bagian - 1, lalu = bagian[i - 1], lanjut = bagian[i + 1]
  return (
    <nav className="seri" aria-labelledby="j-seri">
      <div className="seri-langkah">
        {lalu && <a href={tautan(lalu, d)} rel="prev"><small>Bagian {lalu.bagian}, sebelumnya</small>{lalu.judul}</a>}
        {lanjut && <a className="lanjut" href={tautan(lanjut, d)} rel="next"><small>Bagian {lanjut.bagian}, berikutnya</small>{lanjut.judul}</a>}
      </div>
      <h2 id="j-seri">Seri: {a.seri}</h2>
      <ol>{bagian.map((b) => <li key={b.id}>{b.id === a.id ? <b aria-current="page">{b.judul}</b> : <a href={tautan(b, d)}>{b.judul}</a>} <small>{pemilik(b).nama}</small></li>)}</ol>
    </nav>
  )
}

/** Halaman /artikel/: semua artikel. Di situs induk, pembaca bisa menyaring menurut divisi. */
export function SemuaArtikel({ d }) {
  // Saringan dan nomor halaman ikut di alamat, sehingga tetap sama setelah kembali dari artikel.
  const awal = new URLSearchParams(location.search)
  const [saring, setSaring] = useState(divisi[awal.get('divisi')] && d === induk ? awal.get('divisi') : null)
  const [hal, setHal] = useState(Math.max(1, Math.trunc(awal.get('hal')) || 1))
  const atas = useRef(null)
  const situs = Object.keys(divisi).filter((k) => semua.some((a) => a.situs === k))
  const daftar = saring ? semua.filter((a) => a.situs === saring) : semua
  const banyak = Math.ceil(daftar.length / PER_HALAMAN), kini = Math.min(hal, banyak), mulai = (kini - 1) * PER_HALAMAN
  const pindah = (k, n) => {
    setSaring(k); setHal(n)
    const u = new URL(location.href)
    k ? u.searchParams.set('divisi', k) : u.searchParams.delete('divisi')
    n > 1 ? u.searchParams.set('hal', n) : u.searchParams.delete('hal')
    history.replaceState(null, '', u)
  }
  const kunjungi = (n) => { pindah(saring, n); atas.current.focus({ preventScroll: true }); atas.current.scrollIntoView() }
  return (
    <>
      <Navbar d={d} kini="./artikel/" ajakan={ajakan(d)} menu={menu} />
      <main style={{ '--accent': d.aksen }}>
        <section className="artikel-daftar semua" aria-labelledby="j-semua">
          <div className="wadah">
            <div className="kepala-bagian"><h1 id="j-semua">Semua artikel {d.nama}</h1><p className="pembuka-teks">{d === induk ? 'Cerita dan pengetahuan dari keenam divisi, dari kebun sampai dapur.' : d.ringkas}</p></div>
            {d === induk && situs.length > 1 && (
              <div className="saring" role="group" aria-label="Saring menurut divisi">
                {[null, ...situs].map((k) => <button key={k ?? 'semua'} type="button" aria-pressed={saring === k} onClick={() => pindah(k, 1)}>{k ? divisi[k].nama : 'Semua'}</button>)}
              </div>
            )}
            <p className="artikel-jumlah" role="status" ref={atas} tabIndex={-1}>{daftar.length} artikel{banyak > 1 && `, halaman ${kini} dari ${banyak}`}</p>
            <ul>{daftar.slice(mulai, mulai + PER_HALAMAN).map((a) => <Kartu key={a.situs + a.id} a={a} d={d} Judul="h2" />)}</ul>
            {banyak > 1 && (
              <nav className="saring halaman" aria-label="Halaman artikel">
                <button type="button" disabled={kini === 1} onClick={() => kunjungi(kini - 1)}>Sebelumnya</button>
                {Array.from({ length: banyak }, (_, i) => <button key={i} type="button" aria-label={`Halaman ${i + 1}`} aria-current={kini === i + 1 ? 'page' : undefined} onClick={() => kunjungi(i + 1)}>{i + 1}</button>)}
                <button type="button" disabled={kini === banyak} onClick={() => kunjungi(kini + 1)}>Berikutnya</button>
              </nav>
            )}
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
      if (s.isCollapsed || !isi.current?.contains(s.anchorNode) || !isi.current.contains(s.focusNode) || teks.length < 12) return setPilih(null)
      const r = s.getRangeAt(0).getBoundingClientRect()
      setPilih({ teks, x: Math.min(Math.max(r.left + r.width / 2, 100), innerWidth - 100) + scrollX, y: r.bottom + scrollY + 12 })
    }
    document.addEventListener('selectionchange', cek)
    return () => document.removeEventListener('selectionchange', cek)
  }, [])
  const bagikanBlok = (e) => {
    const blok = e.target.closest('.bagikan-blok')?.parentElement
    if (!blok) return
    if (blok.matches('blockquote')) return setStudio(bahan(d, a, { kutipan: blok.querySelector('p').innerText.trim() }))
    let j = blok
    if (!blok.matches('.visual')) while (j && !/^H[23]$/.test(j.tagName)) j = j.previousElementSibling
    setStudio(bahan(d, a, { blok: blok.querySelector('table') ?? blok, judulBlok: (j === blok ? blok.querySelector('figcaption') : j)?.innerText ?? a.judul }))
  }
  return (
    <>
      <Navbar d={d} artikel={a} kini="./artikel/" ajakan={ajakan(d)} menu={menu} />
      <main style={{ '--accent': d.aksen }}>
        <article className="artikel">
          <header>
            <Lencana ikon={d === induk ? 'hemat' : a.situs}>{a.kategori}</Lencana>
            {a.seri && <p className="artikel-seri">{a.seri}, bagian {a.bagian} dari {seri[a.seri].length}</p>}
            <h1>{a.judul}</h1>
            <p className="pembuka-teks">{a.ringkas}</p>
            <div className="artikel-alat"><p>{tanggal(a.tanggal)}, {a.menit} menit baca</p><Bagikan d={d} artikel={a} kelas="tombol kedua">Bagikan artikel</Bagikan></div>
          </header>
          <Ilustrasi a={a} />
          <p className="petunjuk">Sorot satu kalimat untuk membagikannya sebagai gambar, atau tekan Bagikan di bawah gambar, tabel, dan kutipan.</p>
          <div className="prosa" ref={isi} onClick={bagikanBlok} dangerouslySetInnerHTML={{ __html: a.html }} />
          {a.seri && <Seri a={a} d={d} />}
          {semua.length > 1 || <Tautan href="#awal">Kembali ke {d.nama}</Tautan>}
        </article>
        <BagianArtikel d={d} kecuali={a} />
        <Penutup d={d} />
      </main>
      <Footer d={d} />
      {pilih && !studio && <button type="button" className="tombol utama sorot" style={{ left: pilih.x, top: pilih.y }} onMouseDown={(e) => e.preventDefault()} disabled={pilih.teks.length > 280} onClick={() => setStudio(bahan(d, a, { kutipan: pilih.teks }))}>{pilih.teks.length > 280 ? 'Terlalu panjang, paling banyak 280 huruf' : 'Bagikan kutipan'}</button>}
      {studio && <Studio it={studio} tutup={() => { setStudio(null); setPilih(null) }} />}
    </>
  )
}
