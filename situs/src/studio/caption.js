// Menulis caption dari isi artikel. Yang ditambahkan hanya ajakan dan tagar, bukan fakta baru.
import { pokok } from './video.js'

export const GAYA_TEKS = [['cerita', 'Cerita'], ['poin', 'Daftar'], ['tanya', 'Ajak diskusi'], ['singkat', 'Singkat']]
export const panjang = (s) => [...s].length
const TANYA = ['Kalau di tempat Anda, bagaimana?', 'Anda pernah mengalaminya juga?', 'Punya cara lain? Ceritakan di komentar.']

export function captionAwal(it, app, gaya) {
  if (app.judul) {
    const tag = `${it.konfirmasi ? ' (perlu dikonfirmasi ahli)' : ''} #${it.nama}`, inti = (it.kutipan ? `“${it.kutipan}”` : it.judulBlok ?? it.judul).replace(/[<>]/g, ''), maks = app.batas - tag.length
    return (panjang(inti) > maks ? `${[...inti].slice(0, maks - 1).join('').replace(/\s+\S*$/, '')}…` : inti) + tag
  }
  const catatan = it.konfirmasi && 'Catatan: isi artikel ini perlu dikonfirmasi ahli.'
  const kepala = it.blok ? `${it.judulBlok}\n\nDari artikel: ${it.judul}` : it.kutipan ? `“${it.kutipan}”\n\nDari: ${it.judul}` : it.judul
  const poin = it.kutipan || it.blok ? [] : pokok(it)
  const tanya = TANYA[panjang(it.judul) % TANYA.length]
  const tagar = app.id === 'wa' ? '' : `#ChefGenie #${it.nama === 'ChefGenie' ? 'PanganIndonesia' : it.nama}`
  const tautan = app.id === 'wa' || app.id === 'threads' ? it.url : `Selengkapnya: ${it.url}`
  const daftar = (penuh) => poin.map((p, i) => `${i + 1}. ${p.judul.replace(/[.:]$/, '')}${penuh ? `\n${p.teks}` : ''}`).join(penuh ? '\n\n' : '\n')
  const ringkas = it.kutipan || it.blok ? '' : it.ringkas
  const susunan = {
    cerita: [[kepala, ringkas, tautan, tagar]],
    poin: [[kepala, daftar(true), tautan, tagar], [kepala, daftar(false), tautan, tagar], [kepala, ringkas, tautan, tagar]],
    tanya: [[kepala, ringkas, tanya, tautan, tagar], [kepala, tanya, tautan, tagar]],
    singkat: [[kepala, tautan]],
  }[gaya].concat([[kepala, tautan]]).map((b) => [b[0], catatan, ...b.slice(1)].filter(Boolean).join('\n\n'))
  return susunan.find((s) => !app.batas || panjang(s) <= app.batas) ?? susunan.at(-1)
}
