import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import './gaya.css'
import { divisi, induk, alamat } from './divisi.js'
import Gambar from './Gambar.jsx'
import Induk from './Induk.jsx'

const slug = __DIVISI__
const adalahInduk = slug === 'chefgenie'
const d = adalahInduk ? induk : divisi[slug]
for (const [k, v] of Object.entries(d.warna)) document.documentElement.style.setProperty(`--${k}`, v)

function Situs() {
  return (
    <>
      <header className="pita atas">
        <div className="isi baris">
          <a className="merek" href="#awal">{d.nama}</a>
          <nav aria-label="Bagian halaman">
            <a href="#masalah">Masalah</a><a href="#cara">Cara kerja</a><a href="#pengguna">Untuk siapa</a>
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
              <a className="tombol" href="#masalah">Lihat masalah yang kami selesaikan</a>
            </div>
            <Gambar slug={slug} c={d.warna} label={`Ilustrasi ${d.nama}: ${d.ringkas}`} />
          </div>
        </section>

        <section className="pita" id="masalah">
          <div className="isi">
            <h2>Masalah yang kami lihat</h2>
            <p className="besar">{d.cerita}</p>
            <div className="pasangan">
              <div className="kepala" aria-hidden="true"><span>Masalahnya</span><span>Jawaban kami</span></div>
              {d.jawaban.map(([m, j]) => (
                <div className="satu" key={m}>
                  <h3>{m}</h3><p>{j}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pita tua" id="cara">
          <div className="isi">
            <h2>Cara kerjanya</h2>
            <ol>{d.langkah.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
          </div>
        </section>

        <section className="pita" id="pengguna">
          <div className="isi dua rata">
            <div>
              <h2>Untuk siapa</h2>
              <dl>{d.pengguna.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <aside>
              <h2>Sampai mana sekarang</h2>
              <p>{d.nama} masih berupa ide yang sedang kami siapkan, dan belum dibuka untuk umum.</p>
              <p>{d.mulai}</p>
              <a href={`https://github.com/Coding-Skuy/${d.repo}`}>Baca dokumen {d.nama} di GitHub</a>
            </aside>
          </div>
        </section>

        <section className="pita lembut">
          <div className="isi">
            <h2>Bagian dari <a href={alamat(induk)}>ChefGenie</a></h2>
            <p className="besar">ChefGenie terdiri dari enam usaha. Masing-masing menyelesaikan masalahnya sendiri, dan makin kuat saat terhubung.</p>
            <ul className="saudara">
              {Object.entries(divisi).filter(([k]) => k !== slug).map(([k, o]) => (
                <li key={k}><a href={alamat(o)}>{o.nama}</a><span>{o.ringkas.replace(/^\S+ (adalah )?/, '').replace(/^./, (h) => h.toUpperCase())}</span></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="pita kaki"><div className="isi">{d.nama}, bagian dari <a href={alamat(induk)}>ChefGenie</a> oleh Coding Skuy</div></footer>
    </>
  )
}
createRoot(document.getElementById('root')).render(adalahInduk ? <Induk /> : <Situs />)
