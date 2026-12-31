import { divisi, dokumen } from '../divisi.js'
import { BagianAjakan, Footer, Ikon, KepalaBagian, Lencana, Navbar, Tautan, Tombol } from '../komponen/dasar.jsx'
import { adaArtikel, BagianArtikel, Sorotan } from './Artikel.jsx'
import PerjalananPangan from './PerjalananPangan.jsx'
import Arah from './Arah.jsx'
import Purwarupa from './Purwarupa.jsx'
import Temuan from './Temuan.jsx'

const gambar = import.meta.glob('../aset/kartu-*.webp', { eager: true, import: 'default' })

export default function Divisi({ slug }) {
  const d = divisi[slug]
  return (
    <>
      <Navbar d={d} ajakan={['#ajakan', 'Beri Masukan']} menu={[['#masalah', 'Masalah'], ['#cara', 'Cara Kerja'], ['#purwarupa', 'Purwarupa'], ['#perjalanan', 'Ekosistem'], ...(adaArtikel ? [['#artikel', 'Artikel']] : [])]} />
      <main style={{ '--accent': d.aksen }}>
        <section className="hero hero-divisi" id="awal">
          <div className="hero-foto"><img src={gambar[`../aset/kartu-${slug}.webp`]} width="680" height="700" fetchPriority="high" alt={`Ilustrasi ${d.nama}`} /></div>
          <div className="wadah"><div className="hero-teks">
            <Lencana ikon={slug}>{d.kategori}</Lencana>
            <h1>{d.judul}</h1>
            <p className="pembuka-teks">{d.ringkas}</p>
            <div className="deret"><Tombol href="#cara">{d.cta}</Tombol><Tombol jenis="kedua" panah={false} href="#purwarupa">Coba Purwarupa</Tombol></div>
          </div></div>
        </section>

        {['pawonee', 'titipo'].includes(slug) && <Temuan kecuali={slug} />}

        <section className="masalah" id="masalah" aria-labelledby="j-masalah">
          <div className="wadah">
            <KepalaBagian id="j-masalah" label="Masalah dan Jawaban" judul="Masalah yang kami lihat">{d.cerita}</KepalaBagian>
            <ul>{d.jawaban.map(([m, j]) => <li key={m}><h3>{m}</h3><p><b>Jawaban {d.nama}</b>{j}</p></li>)}</ul>
          </div>
        </section>

        <section className="cara" id="cara" aria-labelledby="j-cara">
          <div className="wadah">
            <KepalaBagian id="j-cara" judul="Cara kerjanya" />
            <ol>{d.langkah.map(([a, b], i) => <li key={a}><span className="nomor">{i + 1}</span><h3>{a}</h3><p>{b}</p></li>)}</ol>
          </div>
        </section>

        <Purwarupa slug={slug} />
        <Sorotan d={d} />

        <section className="pengguna" aria-labelledby="j-pengguna">
          <div className="wadah">
            <div><h2 id="j-pengguna">Untuk siapa</h2><dl>{d.pengguna.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
            <aside><h2><span className="bulat"><Ikon n={slug} /></span>Sampai mana sekarang</h2><p>{d.nama} masih berupa ide yang sedang kami siapkan, dan belum dibuka untuk umum.</p><p>{d.mulai}</p><Tautan href={dokumen(d)}>Baca dokumen {d.nama}</Tautan></aside>
          </div>
        </section>

        <Arah slug={slug} />
        <PerjalananPangan aktif={slug} judul={`${d.nama} dalam Ekosistem ChefGenie`} />
        <BagianArtikel d={d} />
        <BagianAjakan d={d} judul={d.ajakan[0]} teks={d.ajakan[1]} />
      </main>
      <Footer d={d} />
    </>
  )
}
