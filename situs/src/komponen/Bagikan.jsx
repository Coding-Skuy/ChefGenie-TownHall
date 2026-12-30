import { useState } from 'react'
import { alamat, divisi } from '../divisi.js'
import Studio from '../studio/Studio.jsx'

const slugDari = (d) => Object.keys(divisi).find((k) => divisi[k] === d) ?? 'chefgenie'
const KONFIRMASI = 'Perlu dikonfirmasi ahli'
/** Bahan untuk studio: satu halaman divisi, atau satu artikel. `tambah`: { kutipan } atau { blok, judulBlok }. */
export const bahan = (d, artikel, tambah) => artikel
  ? { d, slug: slugDari(d), nama: d.nama, judul: artikel.judul, ringkas: artikel.ringkas, html: artikel.html, label: artikel.konfirmasi ? KONFIRMASI : artikel.kategori, konfirmasi: !!artikel.konfirmasi, url: `${alamat(d)}artikel/${artikel.id}/`, artikel: true, ...tambah }
  : { d, slug: slugDari(d), nama: d.nama, judul: d.judul, ringkas: d.ringkas, label: d.kategori, url: alamat(d) }

export default function Bagikan({ d, artikel, kelas = 'buka-bagikan', children = 'Bagikan' }) {
  const [it, setIt] = useState(null)
  return (
    <>
      <button className={kelas} type="button" onClick={() => setIt(bahan(d, artikel))}><svg className="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" /><path d="M8.3 10.7l7.4-4.4M8.3 13.3l7.4 4.4" /></svg><span>{children}</span></button>
      {it && <Studio it={it} tutup={() => setIt(null)} />}
    </>
  )
}
