import { arah } from '../divisi.js'
import { KepalaBagian } from '../komponen/dasar.jsx'

/** Arah pengembangan satu divisi: yang didahulukan, lalu gagasan sesudahnya. */
export default function Arah({ slug }) {
  const a = arah[slug]
  if (!a) return null
  const [nama, isi, butir] = a.awal
  return (
    <section className="arah" id="arah" aria-labelledby="j-arah">
      <div className="wadah">
        <KepalaBagian id="j-arah" label="Arah pengembangan" judul={a.judul}>{a.cerita}</KepalaBagian>
        <div className="arah-isi">
          <div className="arah-awal"><p>Kami dahulukan</p><h3>{nama}</h3><p>{isi}</p><ul>{butir.map((b) => <li key={b}>{b}</li>)}</ul></div>
          <div className="arah-nanti"><h3>Gagasan sesudahnya</h3><dl>{a.nanti.map(([x, y]) => <div key={x}><dt>{x}</dt><dd>{y}</dd></div>)}</dl></div>
        </div>
        {a.cara && <div className="arah-cara"><h3>{a.cara[0]}</h3><dl>{a.cara[1].map(([x, y]) => <div key={x}><dt>{x}</dt><dd>{y}</dd></div>)}</dl></div>}
        <p className="arah-catatan">Semua yang tertulis di bagian ini masih rencana. Belum ada yang bisa dipakai, dan urutannya bisa berubah sesuai hasil uji coba.</p>
      </div>
    </section>
  )
}
