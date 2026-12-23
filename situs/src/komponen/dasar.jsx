// Komponen bersama ketujuh halaman.
import { useEffect, useRef } from 'react'
import { divisi, induk, alamat, dokumen } from '../divisi.js'

const kelopak = [0, 60, 120, 180, 240, 300]
export const Lambang = () => (
  <svg className="lambang" viewBox="-20 -20 40 40" aria-hidden="true">
    {kelopak.map((r) => <path key={r} transform={`rotate(${r})`} d="M0-3.5C-6.5-8-6-15.5 0-19 6-15.5 6.5-8 0-3.5Z" fill={r === 60 ? 'var(--cg-gold)' : 'currentColor'} />)}
  </svg>
)
export const Tombol = ({ jenis = 'utama', ...p }) => <a className={`tombol ${jenis}`} {...p} />
export const Lencana = ({ children }) => <span className="lencana">{children}</span>
export const KepalaBagian = ({ judul, children, id }) => <div className="kepala-bagian"><h2 id={id}>{judul}</h2>{children && <p className="pembuka-teks">{children}</p>}</div>

export function Navbar({ nama, menu, ajakan }) {
  const laci = useRef(null)
  useEffect(() => {
    const lebar = matchMedia('(min-width: 861px)'), tutup = () => lebar.matches && laci.current?.close()
    lebar.addEventListener('change', tutup)
    return () => lebar.removeEventListener('change', tutup)
  }, [])
  const tautan = (f) => menu.map(([h, t]) => <a key={h} href={h} onClick={f}>{t}</a>)
  const Merek = <a className="merek" href="#awal"><Lambang />{nama === 'ChefGenie' ? nama : <span>{nama}<small>oleh ChefGenie</small></span>}</a>
  return (
    <header className="navbar">
      <div className="wadah">
        {Merek}
        <nav aria-label="Navigasi utama">{tautan()}</nav>
        <Tombol href={ajakan[0]}>{ajakan[1]}</Tombol>
        <button className="buka-laci" type="button" onClick={() => laci.current.showModal()}>Menu</button>
      </div>
      <dialog ref={laci} className="laci" aria-label="Menu" onClick={(e) => e.target === laci.current && laci.current.close()}>
        <div>
          <button type="button" className="tutup-laci" onClick={() => laci.current.close()}>Tutup</button>
          <nav aria-label="Navigasi seluler">{tautan(() => laci.current.close())}</nav>
          <Tombol href={ajakan[0]} onClick={() => laci.current.close()}>{ajakan[1]}</Tombol>
        </div>
      </dialog>
    </header>
  )
}

export const BagianAjakan = ({ judul, teks, children }) => (
  <section className="ajakan" id="ajakan" aria-labelledby="j-ajakan">
    <div className="wadah"><div className="ajakan-isi"><h2 id="j-ajakan">{judul}</h2><p>{teks}</p><div className="deret">{children}</div></div></div>
  </section>
)

export const Footer = ({ d }) => (
  <footer>
    <div className="wadah footer-isi">
      <div><a className="merek" href={d === induk ? '#awal' : alamat(induk)}><Lambang />ChefGenie</a><p>Better Food, Better Future.</p></div>
      <nav aria-label="Enam layanan"><h2>Enam layanan</h2><ul className="dua-kolom">{Object.entries(divisi).map(([k, o]) => <li key={k}><a href={alamat(o)} aria-current={o === d ? 'page' : undefined}>{o.nama}</a></li>)}</ul></nav>
      <nav aria-label="Dokumentasi"><h2>Dokumentasi</h2><ul><li><a href={dokumen(d)}>Dokumen {d.nama}</a></li>{d !== induk && <li><a href={dokumen(induk)}>Dokumen ChefGenie</a></li>}<li><a href="https://github.com/Coding-Skuy">Coding Skuy di GitHub</a></li></ul></nav>
    </div>
    <div className="wadah kaki">ChefGenie dikembangkan oleh Coding Skuy. Semua layanan masih dalam tahap persiapan.</div>
  </footer>
)

const gambarIkon = {
  adil: <><path d="M12 4v16M7 20h10M5 7h14" /><path d="M5 7l-3 7h6zM19 7l-3 7h6z" /></>,
  hemat: <><path d="M12 21C5 17 5 9 12 3c7 6 7 14 0 18Z" /><path d="M12 21V10M12 15l3-3" /></>,
  lokal: <><path d="M4 10v10h16V10" /><path d="M3 5h18l1 5H2zM10 20v-6h4v6" /></>,
  inklusif: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-8 12-8 12 0M15.5 14.5c4-1 6.5 2 6.5 5.5" /></>,
  lumbung: <><path d="M3 10h18l-2 10H5z" /><path d="M8 10C6 5 9 3 12 3c0 4 0 5-1 7M13 10c0-4 2-6 6-5 0 3-2 5-4 5M4 15h16" /></>,
  pasaree: <><path d="M4 11v9h16v-9" /><path d="M4 4h16l2 5a3.3 3.3 0 0 1-6.7 0 3.3 3.3 0 0 1-6.6 0A3.3 3.3 0 0 1 2 9z" /></>,
  titipo: <><path d="M2 5h3l2 10h12l2-7H6" /><circle cx="9" cy="19" r="1.8" /><circle cx="17" cy="19" r="1.8" /></>,
  pedaree: <><path d="M7 3h10v3H7zM6 9c0-2 1-3 2-3h8c1 0 2 1 2 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /><path d="M6 13h12" /></>,
  pawonee: <><path d="M2 11h16c0 6-3 9-8 9s-8-3-8-9zM18 12l4-3" /><path d="M7 7c-1-2 1-2 0-4M12 7c-1-2 1-2 0-4" /></>,
  titeny: <><path d="M3 3v18h18" /><path d="M7 15l4-5 4 3 5-7" /></>,
}
export const Ikon = ({ n }) => <svg className="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{gambarIkon[n]}</svg>
