import { divisi, induk as d, alamat } from './divisi.js'
import Gambar, { GambarPasar } from './Gambar.jsx'

export default function Induk() {
  return (
    <>
      <header className="pita atas">
        <div className="isi baris">
          <a className="merek" href="#awal">{d.nama}</a>
          <nav aria-label="Bagian halaman">
            <a href="#masalah">Masalah</a><a href="#usaha">Enam usaha</a><a href="#perjalanan">Cara terhubung</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="pita pembuka" id="awal">
          <div className="isi dua">
            <div>
              <p className="kategori">{d.kategori}</p>
              <h1>{d.judul}</h1>
              <p className="besar">{d.ringkas}</p>
              <a className="tombol" href="#usaha">Kenali enam usahanya</a>
            </div>
            <GambarPasar divisi={divisi} c={d.warna} label="Ilustrasi lapak pasar, gerobak sayur, dan peti hasil panen" />
          </div>
        </section>

        <section className="pita" id="masalah">
          <div className="isi">
            <h2>Masalah yang kami lihat</h2>
            <p className="besar">{d.cerita}</p>
          </div>
        </section>

        <section className="pita lembut" id="usaha">
          <div className="isi">
            <h2>Enam usaha, enam masalah</h2>
            <p className="besar">Setiap usaha punya pengguna dan masalahnya sendiri. Pilih satu untuk melihat jawabannya.</p>
            <ul className="enam">
              {Object.entries(divisi).map(([k, o]) => (
                <li key={k} style={{ '--muda': o.warna.muda, '--gelap': o.warna.gelap }}>
                  <a href={alamat(o)}>
                    <Gambar slug={k} c={o.warna} label={`Ilustrasi ${o.nama}`} />
                    <h3>{o.nama}</h3>
                    <p className="masalah">{o.jawaban[0][0]}?</p>
                    <p>{o.ringkas}</p>
                    <span>Buka halaman {o.nama}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pita tua" id="perjalanan">
          <div className="isi">
            <h2>Perjalanan seikat kangkung</h2>
            <p className="besar">Beginilah keenamnya kami rancang untuk saling terhubung.</p>
            <ol>{d.perjalanan.map(([k, a, b]) => <li key={k}><h3>{a}</h3><p>{b}</p><p className="oleh">{divisi[k].nama}</p></li>)}</ol>
          </div>
        </section>

        <section className="pita">
          <div className="isi">
            <aside>
              <h2>Sampai mana sekarang</h2>
              <p>ChefGenie masih berupa ide yang sedang kami siapkan, dan belum dibuka untuk umum. Kami mulai dari Lumbung, karena pasokan yang adil menjadi dasar usaha lainnya.</p>
              <a href={`https://github.com/Coding-Skuy/${d.repo}`}>Baca dokumen ChefGenie di GitHub</a>
            </aside>
          </div>
        </section>
      </main>
      <footer className="pita kaki"><div className="isi">ChefGenie oleh Coding Skuy</div></footer>
    </>
  )
}
