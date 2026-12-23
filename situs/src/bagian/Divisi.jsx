import { divisi, dokumen, kontak } from '../divisi.js'
import { BagianAjakan, Footer, KepalaBagian, Lencana, Navbar, Tombol } from '../komponen/dasar.jsx'
import { Diorama } from '../ilustrasi/adegan.jsx'
import PerjalananPangan from './PerjalananPangan.jsx'

export default function Divisi({ slug }) {
  const d = divisi[slug]
  return (
    <>
      <Navbar nama={d.nama} ajakan={['#ajakan', 'Beri masukan']} menu={[['#masalah', 'Masalah'], ['#cara', 'Cara kerja'], ['#pengguna', 'Untuk siapa'], ['#perjalanan', 'Ekosistem']]} />
      <main style={{ '--accent': d.aksen }}>
        <section className="hero-divisi" id="awal">
          <div className="wadah">
            <div className="hero-teks">
              <Lencana>{d.kategori}</Lencana>
              <h1>{d.judul}</h1>
              <p className="pembuka-teks">{d.ringkas}</p>
              <div className="deret"><Tombol href="#cara">{d.cta}</Tombol><Tombol jenis="kedua" href="#masalah">Masalah yang diselesaikan</Tombol></div>
            </div>
            <div className="panel"><Diorama slug={slug} label={`Ilustrasi ${d.nama}. ${d.ringkas}`} /></div>
          </div>
        </section>

        <section id="masalah" aria-labelledby="j-masalah">
          <div className="wadah masalah">
            <KepalaBagian id="j-masalah" judul="Masalah yang kami lihat">{d.cerita}</KepalaBagian>
            <ul>{d.jawaban.map(([m, j]) => <li key={m}><h3>{m}</h3><p><b>Jawaban {d.nama}</b>{j}</p></li>)}</ul>
          </div>
        </section>

        <section className="cara" id="cara" aria-labelledby="j-cara">
          <div className="wadah">
            <KepalaBagian id="j-cara" judul="Cara kerjanya" />
            <ol>{d.langkah.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
          </div>
        </section>

        <section id="pengguna" aria-labelledby="j-pengguna">
          <div className="wadah pengguna">
            <div><KepalaBagian id="j-pengguna" judul="Untuk siapa" /><dl>{d.pengguna.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
            <aside><h2>Sampai mana sekarang</h2><p>{d.nama} masih berupa ide yang sedang kami siapkan, dan belum dibuka untuk umum.</p><p>{d.mulai}</p><a className="tautan" href={dokumen(d)}>Baca dokumen {d.nama}</a></aside>
          </div>
        </section>

        <PerjalananPangan aktif={slug} judul={`${d.nama} dalam ekosistem ChefGenie`} teks="Enam layanan saling meneruskan, dari panen sampai keputusan berikutnya." />

        <BagianAjakan judul={d.ajakan[0]} teks={`${d.ajakan[1]} Kiriman lewat GitHub bersifat publik dan memerlukan akun.`}>
          <Tombol jenis="emas" href={kontak(d)}>Sampaikan lewat GitHub</Tombol><Tombol jenis="garis" href={dokumen(d)}>Baca dokumen {d.nama}</Tombol>
        </BagianAjakan>
      </main>
      <Footer d={d} />
    </>
  )
}
