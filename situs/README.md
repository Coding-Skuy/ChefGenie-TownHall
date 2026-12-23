# Situs divisi ChefGenie

Halaman ide bisnis untuk enam divisi. React + Vite, satu kode untuk enam situs.

- Isi teks dan warna: `src/divisi.js` (sumber: VISI-MISI dan BRD 00 v1.0.1).
- Gambar: `src/Gambar.jsx`. Tampilan: `src/gaya.css`.

```sh
npm ci
DIVISI=pawonee npm run dev   # lihat satu divisi
npm run build                # hasil: dist/<divisi>/
```

## Menerbitkan

Tanpa workflow CI/CD. Salin isi `dist/<divisi>/` ke folder `docs/` di TownHall
divisi, lalu di **Settings → Pages** pilih branch `main` dan folder `/docs`.
Alamatnya `https://coding-skuy.github.io/<Divisi>-TownHall/`.

GitHub menerbitkan ulang situs setiap ada push ke `main` di repo tersebut.

## Aturan isi

Jangan menulis testimoni, hasil, atau angka yang belum terjadi. Bagian "Sampai
mana sekarang" harus selalu sesuai keadaan sebenarnya.
