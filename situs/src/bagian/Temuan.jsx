import { alamat, divisi, temuan as t } from '../divisi.js'
import { KepalaBagian, Tautan } from '../komponen/dasar.jsx'

/** Temuan masalah dari desa: yang terjadi sekarang dan gagasan yang ingin diuji, menurut waktunya. */
export default function Temuan({ kecuali }) {
  return (
    <section className="temuan" id="temuan" aria-labelledby="j-temuan">
      <div className="wadah">
        <KepalaBagian id="j-temuan" label={t.label} judul={t.judul}>{t.cerita}</KepalaBagian>
        <ol>{t.waktu.map(([jam, kini, nanti]) => (
          <li key={jam}>
            <h3>{jam}</h3>
            <p><b>Sekarang</b>{kini}</p>
            <p className="nanti"><b>Yang ingin kami coba</b>{nanti}</p>
          </li>
        ))}</ol>
        <div className="temuan-ibu">
          <h3>Kebutuhan tiap ibu berbeda</h3>
          <dl>{t.ibu.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
        <p className="temuan-catatan">{t.catatan}</p>
        <div className="deret">{['pawonee', 'titipo'].filter((k) => k !== kecuali).map((k) => <Tautan key={k} href={alamat(divisi[k])}>Kenali {divisi[k].nama}</Tautan>)}</div>
      </div>
    </section>
  )
}
