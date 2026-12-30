import { divisi, perjalanan, alamat } from '../divisi.js'
import { Ikon, KepalaBagian } from '../komponen/dasar.jsx'
import daun from '../aset/daun.webp'

const gambar = import.meta.glob('../aset/alur-*.webp', { eager: true, import: 'default' })

export default function PerjalananPangan({ aktif, judul }) {
  return (
    <section className="perjalanan" id="perjalanan" aria-labelledby="j-perjalanan">
      <img className="daun kiri" src={daun} alt="" loading="lazy" /><img className="daun kanan" src={daun} alt="" loading="lazy" />
      <div className="wadah">
        <KepalaBagian id="j-perjalanan" label="Perjalanan Pangan ChefGenie" judul={judul} />
        <ol className="alur">
          {perjalanan.map(([k, a], i) => (
            <li key={k} className={k === aktif ? 'aktif' : undefined}>
              <img src={gambar[`../aset/alur-${k}.webp`]} alt="" width="456" height="318" loading="lazy" />
              <div><h3><span className="nomor">{i + 1}</span>{k === aktif ? divisi[k].nama : <a href={alamat(divisi[k])}>{divisi[k].nama}</a>}</h3><p>{a}</p></div>
            </li>
          ))}
        </ol>
        <p className="siklus"><Ikon n="daur" /><span><b>Siklus berkelanjutan:</b> wawasan dari Titeny membantu keputusan produksi, distribusi, dan konsumsi berikutnya.</span></p>
        <p className="catatan">Ini rancangan alur. Sambungan data dan transaksi antarlayanan masih kami siapkan.</p>
      </div>
    </section>
  )
}
