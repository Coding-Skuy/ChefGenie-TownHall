// Komponen bersama ketujuh halaman.
import { useEffect, useRef, useState } from 'react'
import { divisi, induk, alamat, dokumen, kontak } from '../divisi.js'
import Bagikan from './Bagikan.jsx'
import bakul from '../aset/bakul.webp'

export const Lambang = () => (
  <svg className="lambang" viewBox="0 0 48 44" aria-hidden="true">
    <path d="M24 2c8 7 8 17 0 25-8-8-8-18 0-25Z" fill="var(--daun-1)" />
    <path d="M7 11c9 0 15 6 15 17C12 28 6 21 7 11Z" fill="var(--daun-2)" /><path d="M41 11c-9 0-15 6-15 17 10 0 16-7 15-17Z" fill="var(--daun-2)" />
    <path d="M1 26c11-3 19 2 22 15C11 44 2 38 1 26Z" fill="var(--cg-gold)" /><path d="M47 26c-11-3-19 2-22 15 12 3 21-3 22-15Z" fill="var(--daun-3)" />
  </svg>
)
const Panah = () => <svg className="panah" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h17M13 1l5 5-5 5" /></svg>
export const Tombol = ({ jenis = 'utama', panah = true, children, ...p }) => <a className={`tombol ${jenis}`} {...p}>{children}{panah && <Panah />}</a>
export const Tautan = ({ children, ...p }) => <a className="tautan" {...p}>{children}<Panah /></a>
export const Lencana = ({ children, ikon = 'hemat' }) => <p className="lencana"><Ikon n={ikon} />{children}</p>
export const KepalaBagian = ({ judul, label, children, id }) => <div className="kepala-bagian">{label && <p className="label">{label}</p>}<h2 id={id}>{judul}</h2>{children && <p className="pembuka-teks">{children}</p>}</div>

export function Navbar({ d, menu, ajakan }) {
  const { nama } = d
  const laci = useRef(null), solusi = useRef(null)
  const [turun, setTurun] = useState(false)
  useEffect(() => {
    const lebar = matchMedia('(min-width: 941px)')
    const ubah = () => lebar.matches && laci.current?.close()
    const gulir = () => setTurun(scrollY > 12)
    const luar = (e) => { if (e.key === 'Escape' || (e.type === 'click' && !solusi.current?.contains(e.target))) solusi.current?.removeAttribute('open') }
    gulir()
    lebar.addEventListener('change', ubah); addEventListener('scroll', gulir, { passive: true }); addEventListener('click', luar); addEventListener('keydown', luar)
    return () => { lebar.removeEventListener('change', ubah); removeEventListener('scroll', gulir); removeEventListener('click', luar); removeEventListener('keydown', luar) }
  }, [])
  const tutup = () => laci.current.close()
  const layanan = Object.entries(divisi).map(([k, o]) => <a key={k} href={alamat(o)} aria-current={o.nama === nama ? 'page' : undefined}><Ikon n={k} />{o.nama}</a>)
  return (
    <header className={`navbar${turun ? ' turun' : ''}${nama === 'ChefGenie' ? '' : ' padat'}`}>
      <div className="wadah">
        <a className="merek" href="#awal"><Lambang />{nama === 'ChefGenie' ? nama : <span>{nama}<small>oleh ChefGenie</small></span>}</a>
        <nav aria-label="Navigasi utama">
          <a href="#awal" className="kini">Beranda</a>
          <details ref={solusi}><summary>Layanan</summary><div className="menu-layanan">{layanan}</div></details>
          {menu.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        </nav>
        <Bagikan d={d} />
        <Tombol href={ajakan[0]}>{ajakan[1]}</Tombol>
        <button className="buka-laci" type="button" onClick={() => laci.current.showModal()}>Menu</button>
      </div>
      <dialog ref={laci} className="laci" aria-label="Menu" onClick={(e) => e.target === laci.current && tutup()}>
        <div>
          <button type="button" className="tutup-laci" onClick={tutup}>Tutup</button>
          <nav aria-label="Navigasi seluler">{menu.map(([h, t]) => <a key={h} href={h} onClick={tutup}>{t}</a>)}<div className="laci-layanan">{layanan}</div></nav>
          <Tombol href={ajakan[0]} onClick={tutup}>{ajakan[1]}</Tombol>
        </div>
      </dialog>
    </header>
  )
}

export const BagianAjakan = ({ judul, teks, d }) => (
  <section className="ajakan" id="ajakan" aria-labelledby="j-ajakan">
    <div className="wadah"><div className="spanduk">
      <img src={bakul} alt="" width="786" height="468" loading="lazy" />
      <div><h2 id="j-ajakan">{judul}</h2><p>{teks}</p><p className="kecil">Kiriman lewat GitHub bersifat publik dan memerlukan akun.</p></div>
      <Tombol jenis="emas" href={kontak(d)}>Ikut Membangun</Tombol>
    </div></div>
  </section>
)

export const Footer = ({ d }) => (
  <footer>
    <div className="wadah footer-isi">
      <a className="merek" href={d === induk ? '#awal' : alamat(induk)}><Lambang />ChefGenie</a>
      <nav aria-label="Tautan bawah">{d !== induk && <a href={alamat(induk)}>Beranda ChefGenie</a>}<a href={dokumen(d)}>Dokumen {d.nama}</a><a href="https://github.com/Coding-Skuy">Coding Skuy di GitHub</a></nav>
    </div>
    <div className="wadah"><p className="kaki">© 2026 ChefGenie. Semua layanan masih dalam tahap persiapan.</p></div>
  </footer>
)

const gambarIkon = {
  hemat: <><path d="M12 21C5 17 5 9 12 3c7 6 7 14 0 18Z" /><path d="M12 21V10M12 15l3-3" /></>,
  jabat: <><path d="M2 7l4-2 5 2 3-1.5 4 1L22 6M2 15l3 1 4 4c1 1 2.5 0 2.5-1 1 1 2.7.5 2.7-1 1.5.6 2.6-.4 2.4-1.7 1.4.2 2.200-1.3 1.4-2.3L13 9.5l-3 2.3c-1.4 1-3-.6-2-2L11 7M22 15l-3.5 1" /></>,
  daur: <><path d="M8 7l3-4.5h2L16 7M14 7.5l2.5-.2L17 5M18.5 10.5l3 5-1 2.5h-6M16.5 16l-2 2 2 2M10 18H3.5l-1-2.5 3-5M3.3 11.5l2.4-1 1 2.5" /></>,
  perisai: <><path d="M12 2.5l8 3v6c0 5-3.3 8.3-8 10-4.7-1.7-8-5-8-10v-6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  harga: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /><path d="M11 14l3-3" /></>,
  lumbung: <><path d="M3 10h18l-2 10H5z" /><path d="M8 10C6 5 9 3 12 3c0 4 0 5-1 7M13 10c0-4 2-6 6-5 0 3-2 5-4 5M4 15h16" /></>,
  pasaree: <><path d="M4 11v9h16v-9" /><path d="M4 4h16l2 5a3.3 3.3 0 0 1-6.7 0 3.3 3.3 0 0 1-6.6 0A3.3 3.3 0 0 1 2 9z" /></>,
  titipo: <><path d="M2 5h3l2 10h12l2-7H6" /><circle cx="9" cy="19" r="1.8" /><circle cx="17" cy="19" r="1.8" /></>,
  pedaree: <><path d="M7 3h10v3H7zM6 9c0-2 1-3 2-3h8c1 0 2 1 2 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /><path d="M6 13h12" /></>,
  pawonee: <><path d="M2 11h16c0 6-3 9-8 9s-8-3-8-9zM18 12l4-3" /><path d="M7 7c-1-2 1-2 0-4M12 7c-1-2 1-2 0-4" /></>,
  titeny: <><path d="M3 3v18h18" /><path d="M7 15l4-5 4 3 5-7" /></>,
}
export const Ikon = ({ n }) => <svg className="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{gambarIkon[n]}</svg>
