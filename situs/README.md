# Situs divisi ChefGenie

Halaman ide bisnis ChefGenie dan enam divisinya. React + Vite, satu kode untuk
tujuh situs.

## ChefGenie Design System v1.0: Modern Nusantara

- Token: `src/tokens/` (`warna.css`, `tipografi.css`, `ruang.css`). Ubah nilai di
  sini, jangan menulis warna baru di komponen.
- Komponen bersama: `src/komponen/dasar.jsx`. Susunan halaman: `src/bagian/`.
- Ilustrasi isometrik: `src/ilustrasi/iso.jsx` (alat gambar) dan `adegan.jsx`
  (enam adegan). Semua asli dan berupa SVG, tanpa foto atau aset pihak lain.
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

## Menerbitkan

Tanpa workflow CI/CD. Salin isi `dist/<divisi>/` ke folder `docs/` di TownHall
divisi, lalu di **Settings → Pages** pilih branch `main` dan folder `/docs`.
Alamatnya `https://coding-skuy.github.io/<Divisi>-TownHall/`.

GitHub menerbitkan ulang situs setiap ada push ke `main` di repo tersebut.

## Aturan isi

Jangan menulis testimoni, hasil, atau angka yang belum terjadi. Bagian "Sampai
mana sekarang" harus selalu sesuai keadaan sebenarnya.
