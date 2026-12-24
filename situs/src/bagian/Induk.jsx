import { divisi, induk as d, alamat } from '../divisi.js'
import { BagianAjakan, Footer, Ikon, KepalaBagian, Lencana, Navbar, Tautan, Tombol } from '../komponen/dasar.jsx'
import { adaArtikel, BagianArtikel } from './Artikel.jsx'
import PerjalananPangan from './PerjalananPangan.jsx'
import Temuan from './Temuan.jsx'
import hero from '../aset/hero.webp'
import sawah from '../aset/sawah.webp'

const gambar = import.meta.glob('../aset/kartu-*.webp', { eager: true, import: 'default' })
// Letak kartu nama di dalam gambar hero, dalam piksel gambar asli 688 x 450: kiri, atas, lebar, tinggi.
const titik = { lumbung: [131, 128, 84, 84], pasaree: [258, 63, 85, 84], titipo: [394, 123, 86, 85], pawonee: [139, 325, 85, 85], pedaree: [265, 351, 82, 83], titeny: [386, 325, 84, 84] }

export default function Induk() {
  return (
    <>
      <Navbar d={d} ajakan={['#ajakan', 'Ikut Membangun']} menu={[['#perjalanan', 'Ekosistem'], ['#dampak', 'Dampak'], ...(adaArtikel ? [['#artikel', 'Artikel']] : []), ['#tanya', 'FAQ']]} />
      <main>
        <section className="hero" id="awal">
          <div className="hero-foto">
            <div>
              <img src={hero} width="2064" height="1350" fetchPriority="high" alt="Petani membawa peti sayur, dikelilingi enam layanan ChefGenie, sementara seorang ibu dan anaknya melihat lewat ponsel" />
              {Object.entries(titik).map(([k, [x, y, w, h]]) => <a key={k} href={alamat(divisi[k])} aria-label={`Buka ${divisi[k].nama}`} style={{ left: `${x / 6.88}%`, top: `${y / 4.5}%`, width: `${w / 6.88}%`, height: `${h / 4.5}%` }} />)}
            </div>
          </div>
          <div className="wadah"><div className="hero-teks">
            <Lencana>{d.kategori}</Lencana>
            <h1>{d.judul} <em>ChefGenie</em></h1>
            <p className="pembuka-teks">{d.ringkas}</p>
            <div className="deret"><Tombol href="#layanan">Jelajahi Ekosistem</Tombol><Tombol jenis="kedua" panah={false} href="#perjalanan">Lihat Cara Terhubung</Tombol></div>
          </div></div>
        </section>
        <div className="wadah"><ul className="nilai">{d.nilai.map(([i, t]) => <li key={i}><Ikon n={i} /><span>{t}</span></li>)}</ul></div>

        <section className="bagian-layanan" id="layanan" aria-labelledby="j-layanan">
          <div className="wadah">
            <KepalaBagian id="j-layanan" label="Enam Layanan dalam Satu Ekosistem" judul="Solusi Lengkap untuk Rantai Pangan Indonesia" />
            <ul className="layanan">
              {Object.entries(divisi).map(([k, o]) => (
                <li key={k} style={{ '--accent': o.aksen }}>
                  <img src={gambar[`../aset/kartu-${k}.webp`]} alt="" width="680" height="700" loading="lazy" />
                  <div><h3><span className="bulat"><Ikon n={k} /></span>{o.nama}</h3><p>{o.kartu}</p><Tautan href={alamat(o)}>Buka {o.nama}</Tautan><Tautan href={`${alamat(o)}#purwarupa`} aria-label={`Coba purwarupa ${o.nama}`}>Coba purwarupa</Tautan></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Temuan />

        <PerjalananPangan judul="Dari Ladang ke Meja Makan, dalam Satu Ekosistem" />

        <section className="dampak" id="dampak" aria-labelledby="j-dampak">
          <img className="sawah" src={sawah} alt="" loading="lazy" />
          <div className="wadah">
            <div><Lencana ikon="perisai">Dampak yang Dituju</Lencana><h2 id="j-dampak">Bersama ChefGenie, kita wujudkan ekosistem pangan yang lebih baik untuk Indonesia.</h2><Tombol href="#tanya">Lihat Cara Kami Mengukur</Tombol></div>
            <ul>{d.dampak.map(([i, t]) => <li key={i}><Ikon n={i} /><span>{t}</span></li>)}</ul>
          </div>
        </section>

        <BagianArtikel d={d} />

        <section className="tanya" id="tanya" aria-labelledby="j-tanya">
          <div className="wadah">
            <KepalaBagian id="j-tanya" judul="Yang sering ditanyakan" />
            <div>{d.tanya.map(([t, [j, daftar]], i) => <details key={t} open={i === 0 || i === 2}><summary>{t}</summary><p>{j}</p>{daftar && <ul>{daftar.map((x) => <li key={x}>{x}</li>)}</ul>}</details>)}</div>
          </div>
        </section>

        <BagianAjakan d={d} judul="Bergabung dengan Ekosistem ChefGenie" teks="Mari bersama membangun masa depan pangan Indonesia yang lebih baik." />
      </main>
      <Footer d={d} />
    </>
  )
}
