# Situs divisi ChefGenie

Halaman ide bisnis ChefGenie dan enam divisinya. React + Vite, satu kode untuk
tujuh situs.

## ChefGenie Design System v1.1: Modern Nusantara

- Token: `src/tokens/` (`warna.css`, `tipografi.css`, `ruang.css`). Ubah nilai di
  sini, jangan menulis warna baru di komponen.
- Komponen bersama: `src/komponen/dasar.jsx`. Susunan halaman: `src/bagian/`.
- Gambar: `src/aset/`, dipotong dari rancangan visual pemilik proyek
  (dibuat dengan AI) lalu dipertajam 4x. Untuk mengganti, simpan berkas dengan
  nama yang sama. Ukuran asli yang disarankan: hero 2064 x 1350, kartu minimal
  1400 x 1400.
- Isi teks, aksen divisi, dan tautan kontak: `src/divisi.js`.
- Hijau hutan untuk tombol dan judul, krem untuk latar, emas untuk sorotan.
  Aksen divisi hanya untuk bidang latar, bukan warna teks. Satu komponen
  memakai satu aksen.

React dipakai khusus untuk situs ini. Aplikasi web divisi tetap mengikuti stack
di dokumen divisi.

```sh
npm ci
DIVISI=pawonee npm run dev   # lihat satu divisi (atau DIVISI=chefgenie)
npm run build                # hasil: dist/<nama>/
```

## Bagikan

`src/komponen/Bagikan.jsx` memuat tombol Instagram, Threads, LinkedIn, dan
WhatsApp. Gambarnya ada di `bagikan/<nama>/`: `kartu.jpg` untuk pratinjau tautan
dan `cerita.jpg` untuk Story. Buat ulang setelah judul, ringkasan, atau gambar
berubah: `node skrip/gambar-bagikan.cjs` (butuh Playwright), lalu bangun ulang.

Instagram tidak menyediakan tautan untuk mengisi kiriman dari web. Di HP yang
mendukung, tombolnya membuka menu berbagi; selain itu gambarnya diunduh.

## Menerbitkan

Tanpa workflow CI/CD. Salin isi `dist/<divisi>/` ke folder `docs/` di TownHall
divisi, lalu di **Settings → Pages** pilih branch `main` dan folder `/docs`.
Alamatnya `https://coding-skuy.github.io/<Divisi>-TownHall/`.

GitHub menerbitkan ulang situs setiap ada push ke `main` di repo tersebut.

## Aturan isi

Jangan menulis testimoni, hasil, atau angka yang belum terjadi. Bagian "Sampai
mana sekarang" harus selalu sesuai keadaan sebenarnya.
