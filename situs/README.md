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

## Artikel

Satu artikel adalah satu berkas `artikel/<nama>/<judul-pendek>.md`, dengan kepala
`judul`, `ringkas`, `kategori`, `tanggal` (2026-12-23), dan `draf`. Halamannya terbit
di `<alamat situs>/artikel/<judul-pendek>/`. Bagian Artikel di beranda baru muncul
setelah ada artikel yang terbit; beranda divisi menampilkan tiga artikel dan beranda
ChefGenie enam terbaru dari semua divisi. Daftar lengkapnya ada di `/artikel/`, jadi bangun dan terbitkan juga ChefGenie setiap ada artikel baru.

- `urut` (angka, boleh kosong) mengatur urutan artikel yang tanggalnya sama.
- `seri` dan `bagian` (1, 2, 3, ...) merangkai artikel menjadi seri. Bagiannya boleh
  tersebar di beberapa divisi; bangun dan terbitkan semua situs bila seri berubah.
- `ilustrasi: latar | benda, benda, benda` menggambar pembuka artikel. Pilihan latar dan
  benda ada di `skrip/ilustrasi.mjs`.
- Visual ditulis sebagai blok kode. Ada 18 jenis; bentuk tiap jenis tertulis di
  `artikel/PANDUAN.md` dan `skrip/visual.mjs`. Contoh:

  ````
  ```batang
  judul: Untung per botol
  catatan: Angka contoh.
  - Tanpa diskon | 5760 | Rp5.760
  - Diskon 10 persen | 3184 | Rp3.184
  ```
  ````

  Penutup artikel: kembali ke adegan atau pertanyaan awal, tunjukkan simpul yang sulit
  diurai sendirian, lalu ChefGenie sebagai ruang mencari jalan keluarnya. Judul dan susunannya
  berbeda di tiap artikel, dan status layanan tetap ditulis jujur.

  Tiap visual, tabel, dan kutipan otomatis mendapat tombol Bagikan yang memotretnya
  menjadi poster (`src/studio/potret.js`).

  Bentuk isi tiap jenis tertulis di `skrip/visual.mjs`. Ikon memakai nama dari lucide.dev.
- `draf: true` menahan artikel dari situs. Lihat draf dengan `DRAF=1 npm run build`.
- Hapus baris `draf` untuk menerbitkan, setelah isinya disetujui.
- Jalankan `node skrip/gambar-bagikan.cjs` agar pratinjau tautannya ikut dibuat.

## Studio posting

`src/studio/` mengubah halaman, artikel, kutipan, atau satu blok visual menjadi kiriman.
Pembaca memilih aplikasi (Instagram, TikTok, YouTube Shorts, WhatsApp, Facebook, Threads, LinkedIn),
lalu video, gambar, atau teks, lalu gayanya. Semuanya dibuat di perangkat pembaca, tanpa server.

- `video.js`: menyusun dan menggambar adegan video 1080×1920. Gaya: poin, hitung mundur, kata demi kata,
  obrolan, nota belanja, dan kutipan. Isinya diambil dari judul bagian artikel dan kalimat awalnya.
- `music.ts`, `aac.ts`, `mp4.ts`: musik latar, suara AAC, dan berkas MP4. Berasal dari studio posting
  roiskhoiron.github.io, jadi perbaikan di sana bisa disalin ke sini.
- `poster.js`: gambar diam dengan enam tata letak, empat warna, dan tiga ukuran.
- `caption.js`: menulis caption dari isi artikel. Tidak menambahkan fakta.
- `Pemutar.jsx`: pratinjau video dengan tombol jeda dan musik.

Video memerlukan WebCodecs dengan H.264 (Chrome, Edge, atau Safari baru). Tanpa itu, studio memakai gambar tegak.
Di ponsel, berkas dikirim lewat menu berbagi. Di komputer, berkas diunduh dan caption disalin.
Halaman tidak bisa mengunggah sendiri ke media sosial.

Tautan yang dibagikan menampilkan gambar pratinjau halaman dari `bagikan/<nama>/`, bukan gambar dari studio.

## Menerbitkan

Tanpa workflow CI/CD. Salin isi `dist/<divisi>/` ke folder `docs/` di TownHall
divisi, lalu di **Settings → Pages** pilih branch `main` dan folder `/docs`.
Alamatnya `https://coding-skuy.github.io/<Divisi>-TownHall/`.

GitHub menerbitkan ulang situs setiap ada push ke `main` di repo tersebut.

## Aturan isi

Jangan menulis testimoni, hasil, atau angka yang belum terjadi. Bagian "Sampai
mana sekarang" harus selalu sesuai keadaan sebenarnya.

## Purwarupa

`skrip/purwarupa.mjs` adalah satu-satunya sumber purwarupa keenam divisi. Situs membacanya lewat
`vite.config.js` dan menampilkannya di bagian Purwarupa (`src/bagian/Purwarupa.jsx`).
`node skrip/kanvas.mjs <folder>` menulis berkas yang sama untuk kanvas Claude Design. Perubahan yang
dibuat langsung di kanvas tidak ikut ke situs, jadi pindahkan dulu ke sumber ini. Semua isinya data
contoh dan tidak ada yang dikirim atau disimpan.

Purwarupa berjalan sendiri sebagai peraga: layar pembuka berlogo, dua kartu perkenalan (`kenalan`), lalu tombol
ditekan satu per satu (`langkah`) dan diulang. Peraga berhenti saat dijeda, saat tidak terlihat, dan saat layarnya
diketuk orang. Perangkat yang meminta gerak dikurangi mulai dari kartu perkenalan. Logonya dari profil tim GitHub,
lihat `logo/README.md`.

## Warna dan logo tiap divisi

Palet ada di `src/divisi.js`: `aksen` untuk latar lembut dan `warna` (utama, tua, terang, daun, emas). Rona utamanya dari logo tim,
dengan terang dan kepekatan yang sama di semua divisi. Situs, purwarupa, kanvas, gambar pratinjau, dan studio posting memakai palet ini.
Setelah mengubahnya, jalankan `node skrip/gambar-bagikan.cjs`, lalu `npm run build`.

## Artikel yang perlu dikonfirmasi ahli

Tambahkan `konfirmasi: <siapa yang tepat ditanya>` di kepala artikel, misalnya `konfirmasi: dokter hewan atau petugas dinas peternakan`. Tandanya muncul di kartu, awal artikel, gambar pratinjau tautan, serta teks, gambar, dan video dari studio posting. Setelah ahli memeriksa, hapus baris itu dan kalimat "belum diperiksa ahli" di isinya, lalu jalankan ulang `node skrip/gambar-bagikan.cjs`.

## Peraga bergerak

Folder `peraga/<nama>/` berisi gambar yang dihitung dari detik ke-t dan diputar oleh `peraga/pemutar.js`. Di artikel, tulis blok `peraga` (lihat `artikel/PANDUAN.md`). Kepala artikel `sorot: <nama> | <adegan>` menampilkannya di beranda divisi. Di layar sempit, tulisan filmnya disembunyikan dan daerah `fokus` tiap adegan diperbesar. Adegan `mesin-tanam-padi` disalin dari film "Mesin Tanam Padi v1"; perubahan di film tidak ikut otomatis.
