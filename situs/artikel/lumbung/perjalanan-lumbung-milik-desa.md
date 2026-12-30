---
judul: Dari satu gudang besar ke lumbung milik tiap desa
ringkas: Rencana kami berubah setelah melihat ribuan penggilingan kecil yang mesinnya sudah ada tetapi menganggur.
kategori: Wawasan
tanggal: 2026-12-24
ilustrasi: sawah | gudang, giling, petani
urut: 0
---

Gambar pertama Lumbung di kepala kami adalah bangunan besar. Truk masuk dari satu sisi membawa panen, keluar dari sisi lain membawa barang yang sudah disortir. Rapi, modern, dan mudah digambar.

Gambar itu bertahan cukup lama, sampai kami bertanya siapa yang setiap pagi membuka pintunya.

## Titik mulanya: petani tidak menentukan harganya

Kegelisahan awalnya sederhana. Petani membeli bibit, mengolah tanah, dan memupuk dengan harga yang ditentukan orang lain. Saat panen, harganya sering ditaksir orang lain juga. Padahal hasil panen itulah yang harus menutup semua biaya tadi sekaligus menjadi modal musim berikutnya.

Kami ingin membalik keadaan itu: petani yang memutuskan harga, dengan data sebagai pendamping. [Lumbung](https://coding-skuy.github.io/Lumbung-TownHall/) dibayangkan sebagai tempat ia menjual tanpa harus menjadi ahli pemasaran.

Kesulitan pertama langsung muncul. Harga yang diputuskan petani tetap memerlukan pembeli yang sanggup membayarnya. Lumbung yang membeli mahal dan menjual murah akan tutup, lalu petaninya kembali ke titik awal. Jadi yang bisa kami perjuangkan adalah harga yang alasannya kelihatan, bukti timbang yang dipegang kedua pihak, dan kebebasan petani untuk menjual ke tempat lain.

## Kesulitan kedua: lumbung punya dua wajah

Semula kami hanya membicarakan petani. Belakangan kami sadar bahwa yang memakai Lumbung setiap hari ada dua pihak.

```banding
judul: Dua orang di dua sisi timbangan
- sprout | Petani | Perlu modal dan saran bibit; Ingin panennya terjual dengan harga sepadan; Ingin belajar mengelola usaha taninya
- warehouse | Pengelola lumbung | Perlu mencatat masuk dan keluar; Mengolah padi menjadi beras, bekatul, dan sekam; Perlu tahu siapa yang akan membeli
```

Kepentingan keduanya bisa berlawanan. Petani ingin mutunya dinilai tinggi, sedangkan pengelola takut menerima barang yang sulit dijual. Kalau aplikasinya hanya memihak salah satu, yang lain akan berhenti memakainya. Itulah sebabnya ukuran mutu harus dijelaskan sebelum panen datang, dan hasil timbangnya sama di kedua tangan.

## Mesinnya sudah ada, dan sebagian menganggur

Lalu kami membaca angka yang mengubah gambar gedung besar tadi.

Pada Agustus 2025, Menteri Pertanian menyebut ada sekitar 161.000 penggilingan padi kecil di Indonesia. Kapasitas gilingnya sekitar 116 juta ton per tahun, sementara produksi padi nasional sekitar 65 juta ton.

```batang
judul: Kemampuan menggiling dan padi yang ada
catatan: Juta ton per tahun. Sumber: keterangan Menteri Pertanian di detikFinance, Agustus 2025.
- Kapasitas penggilingan kecil | 116 | 116 juta ton
- Produksi padi nasional | 65 | 65 juta ton
```

Seandainya seluruh padi Indonesia digiling di penggilingan kecil saja, kapasitasnya baru terpakai sekitar 56 persen. Kenyataannya mereka masih berbagi dengan penggilingan sedang dan besar. Menurut keterangan yang sama, banyak mesin menganggur, dan yang kecil kalah bersaing karena yang besar berani membeli gabah lebih mahal. Contoh yang disebut adalah Rp6.500 dibanding Rp6.700 per kilogram.

Selisih Rp200 itu tampak kecil. Untuk satu ton gabah, jumlahnya Rp200.000, cukup untuk membuat petani membawa panennya ke tempat lain.

Membangun gedung baru di tengah keadaan ini berarti menambah satu mesin lagi ke barisan yang menunggu padi. Yang kurang di desa sering kali bukan bangunannya.

> Sebelum membangun gudang baru, tanyakan dulu mengapa yang lama sepi.

## Satu desa, satu lumbung, warga yang mengelola

Dari sana gagasannya bergeser. Bagaimana kalau lumbungnya ada di masing-masing desa, memakai tempat yang sudah tersedia, dan dikelola warga yang bergabung? ChefGenie menyediakan aplikasi dan panduan mutu yang sama. Lumbungnya tetap milik desa.

Keuntungannya terasa masuk akal. Jarak dari kebun lebih dekat, sehingga sayur lebih cepat sampai. Pengelolanya dikenal, jadi keluhan bisa disampaikan langsung. Kalau satu lumbung gagal, yang lain tetap berjalan.

Kesulitannya juga nyata, dan kami menuliskannya supaya tidak terlupa:

- **Pengelola bisa berganti.** Lumbung yang bergantung pada satu orang rajin akan goyah saat orang itu pindah.
- **Uang warga harus terlihat.** Kepercayaan di desa sulit dibangun dan cepat hilang kalau catatannya tertutup.
- **Mutu antar-desa bisa berbeda.** Mutu A di satu tempat harus berarti sama di tempat lain.
- **Isinya musiman.** Menteri Pertanian menyebut sekitar 70 persen produksi padi nasional terjadi pada Januari sampai Juni. Setelah itu lumbung perlu punya pekerjaan lain.

## Mengapa dimulai dari sayur

Karena alasan musim itu pula, lumbung pertama kami bayangkan mengurus sayur lebih dulu. Panennya lebih sering, dan pembelinya bisa dikenal sejak malam sebelumnya lewat titipan pedagang keliling di [TitipO](https://coding-skuy.github.io/TitipO-TownHall/). Lumbung padi menyusul, bekerja sama dengan penggilingan desa yang sudah ada.

```alur
judul: Urutan yang ingin kami coba
- notebook-pen | Titipan terkumpul | Pedagang tahu kebutuhan pelanggannya untuk besok
- scale | Panen ditimbang | Petani mendapat bukti berat dan mutunya
- truck | Sayur diambil pagi | Pedagang membawa yang memang sudah dicari
- wheat | Padi menyusul | Setelah catatan dan kepercayaannya terbentuk
```

Kami sudah membuat [purwarupa Lumbung](https://coding-skuy.github.io/Lumbung-TownHall/#purwarupa). Di sana Anda bisa mencoba menerima setoran, memilih mutu, dan melihat bukti timbangnya. Nama, harga, dan potongan mutunya hanya contoh.

## Orang yang memegang kunci pintu

Pertanyaan di awal tulisan ini belum terjawab: siapa yang setiap pagi membuka pintunya? Kami sekarang tahu bahwa jawabannya harus nama seseorang di desa, bukan nama perusahaan.

Selebihnya masih terbuka. Apakah lumbung membeli putus atau menerima titipan jual? Siapa yang menanggung cabai yang busuk pada hari ketiga? Bagaimana pengelolanya dibayar sebelum lumbung ramai? Persoalan ini terlalu besar untuk diputuskan sendirian oleh pembuat aplikasi. ChefGenie kami maksudkan sebagai meja tempat petani, pemilik penggilingan, dan warga desa menyusun jawabannya. Lumbung belum dibuka, dan kuncinya memang belum kami serahkan kepada siapa pun.

## Sumber bacaan

- [detikFinance: penyebab penggilingan padi kecil tutup, keterangan Menteri Pertanian (2025)](https://finance.detik.com/berita-ekonomi-bisnis/d-8064834/mentan-ungkap-penyebab-penggilingan-padi-kecil-tutup)
