import { divisi, perjalanan, alamat } from '../divisi.js'
import { Ikon, KepalaBagian } from '../komponen/dasar.jsx'

// Putaran enam layanan. Di layar lebar: tiga di atas ke kanan, tiga di bawah ke kiri.
export default function PerjalananPangan({ aktif, judul, teks }) {
  return (
    <section className="perjalanan" id="perjalanan" aria-labelledby="j-perjalanan">
      <div className="wadah">
        <KepalaBagian id="j-perjalanan" judul={judul}>{teks}</KepalaBagian>
        <ol className="putaran">
          {perjalanan.map(([k, a, b]) => (
            <li key={k} className={k === aktif ? 'aktif' : undefined}>
              <span className="simpul"><Ikon n={k} /></span>
              <h3>{k === aktif ? divisi[k].nama : <a href={alamat(divisi[k])}>{divisi[k].nama}</a>}{k === aktif && <small>Anda di sini</small>}</h3>
              <p className="tahap">{a}</p><p>{b}</p>
            </li>
          ))}
        </ol>
        <p className="kembali">Wawasan dari Titeny kembali ke Lumbung, dan membantu keputusan panen, distribusi, dan belanja pada putaran berikutnya.</p>
        <p className="catatan">Ini rancangan alur. Sambungan data dan transaksi antarlayanan masih kami siapkan.</p>
      </div>
    </section>
  )
}
