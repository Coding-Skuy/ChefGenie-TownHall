import { divisi, induk as d, alamat, dokumen, kontak } from '../divisi.js'
import { BagianAjakan, Footer, Ikon, KepalaBagian, Lencana, Navbar, Tombol } from '../komponen/dasar.jsx'
import { Diorama, Ekosistem } from '../ilustrasi/adegan.jsx'
import PerjalananPangan from './PerjalananPangan.jsx'

const nama = Object.fromEntries(Object.entries(divisi).map(([k, o]) => [k, o.nama]))

export default function Induk() {
  return (
    <>
      <Navbar nama={d.nama} ajakan={['#kolaborasi', 'Ikut membangun']} menu={[['#nilai', 'Nilai'], ['#layanan', 'Layanan'], ['#perjalanan', 'Perjalanan pangan'], ['#dampak', 'Dampak']]} />
      <main>
        <section className="hero-induk" id="awal">
          <div className="wadah">
            <div className="hero-teks">
              <h1>{d.judul}</h1>
              <p className="pembuka-teks">{d.ringkas}</p>
              <div className="deret"><Tombol href="#layanan">Jelajahi enam layanan</Tombol><Tombol jenis="kedua" href="#perjalanan">Lihat cara terhubungnya</Tombol></div>
            </div>
            <Ekosistem nama={nama} label="Peta ilustrasi enam layanan ChefGenie yang terhubung dalam satu putaran: Lumbung, Pasaree, TitipO, Pedaree, Pawonee, dan Titeny" />
          </div>
        </section>

        <section id="nilai" aria-labelledby="j-nilai">
          <div className="wadah nilai">
            <KepalaBagian id="j-nilai" judul="Adil di kebun, stabil di dapur">{d.cerita}</KepalaBagian>
            <ul>{d.nilai.map(([i, a, b]) => <li key={i}><Ikon n={i} /><h3>{a}</h3><p>{b}</p></li>)}</ul>
          </div>
        </section>

        <section className="bagian-layanan" id="layanan" aria-labelledby="j-layanan">
          <div className="wadah">
            <KepalaBagian id="j-layanan" judul="Enam layanan dalam satu ekosistem">Masing-masing menyelesaikan masalahnya sendiri, dan dirancang bisa berjalan tanpa menunggu yang lain.</KepalaBagian>
            <ul className="layanan">
              {Object.entries(divisi).map(([k, o]) => (
                <li key={k} style={{ '--accent': o.aksen }}>
                  <div className="panel"><Diorama slug={k} label={`Ilustrasi ${o.nama}`} /></div>
                  <div className="kartu-isi">
                    <Lencana>{o.kategori}</Lencana>
                    <h3>{o.nama}</h3>
                    <p>{o.ringkas}</p>
                    <p className="untuk">{o.untuk}</p>
                    <a className="tautan" href={`${alamat(o)}#cara`}>{o.cta}</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PerjalananPangan judul="Mengapa harus satu ekosistem" teks="Hasil dari satu layanan menjadi bekal layanan berikutnya. Tanpa sambungan ini, petani menebak permintaan dan dapur menebak pasokan." />

        <section id="dampak" aria-labelledby="j-dampak">
          <div className="wadah">
            <KepalaBagian id="j-dampak" judul="Dampak yang kami tuju, dan cara mengukurnya">Layanan kami belum berjalan, jadi belum ada angka yang bisa kami klaim. Inilah yang akan kami ukur dan buka hasilnya.</KepalaBagian>
            <table className="dampak">
              <thead><tr><th scope="col">Bidang</th><th scope="col">Yang ingin dicapai</th><th scope="col">Yang akan diukur</th></tr></thead>
              <tbody>{d.dampak.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td data-label="Yang akan diukur">{c}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="kolaborasi" id="kolaborasi" aria-labelledby="j-kolaborasi">
          <div className="wadah">
            <KepalaBagian id="j-kolaborasi" judul="Dibangun bersama yang menjalaninya">Kami mencari orang yang sehari-hari menanam, menjual, dan memasak untuk ikut menguji ide ini.</KepalaBagian>
            <ul>{d.mitra.map(([a, b, k]) => <li key={a} style={{ '--accent': divisi[k].aksen }}><h3>{a}</h3><p>{b}</p><a className="tautan" href={`${alamat(divisi[k])}#ajakan`}>Mulai dari {divisi[k].nama}</a></li>)}</ul>
          </div>
        </section>

        <BagianAjakan judul="Mari bangun pangan yang lebih baik" teks="Ceritakan masalah yang Anda hadapi atau peran yang ingin Anda ambil. Kiriman lewat GitHub bersifat publik dan memerlukan akun.">
          <Tombol jenis="emas" href={kontak(d)}>Sampaikan lewat GitHub</Tombol><Tombol jenis="garis" href={dokumen(d)}>Baca dokumen ChefGenie</Tombol>
        </BagianAjakan>
      </main>
      <Footer d={d} />
    </>
  )
}
