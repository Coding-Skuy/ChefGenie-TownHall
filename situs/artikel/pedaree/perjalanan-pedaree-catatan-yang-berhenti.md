---
judul: Mengapa catatan dapur selalu berhenti di minggu kedua
ringkas: Pedaree bermula sebagai buku stok. Kesulitan terbesarnya ternyata membuat orang tidak perlu mencatat.
kategori: Wawasan
tanggal: 2026-12-24
ilustrasi: dapur | kulkas, buku, toples
urut: 0
---

Hari pertama, semua isi kulkas dicatat. Telur sepuluh butir, wortel lima, tempe dua papan. Hari keempat, telur dipakai dua dan lupa dikurangi. Hari kesepuluh, catatannya sudah berbeda jauh dari isi kulkas, lalu bukunya dipakai untuk menulis nomor telepon.

Cerita ini contoh, tetapi hampir semua orang yang pernah mencoba mencatat stok dapur mengenalnya. Saat merancang [Pedaree](https://coding-skuy.github.io/Pedaree-TownHall/), buku yang berhenti di hari kesepuluh inilah lawan kami yang sebenarnya.

## Mengapa stok dapur layak dipikirkan

Ada alasan yang lebih besar daripada kerapian. Data Sistem Informasi Pengelolaan Sampah Nasional untuk 2025, yang dilaporkan 244 kabupaten dan kota, menunjukkan sisa makanan sebagai jenis sampah terbesar, sekitar 40,76 persen. Dilihat dari sumbernya, rumah tangga menyumbang paling banyak, yaitu 56,7 persen dari seluruh sampah.

```batang
judul: Jenis sampah terbesar di Indonesia, 2025
catatan: Persen dari timbulan sampah yang dilaporkan. Sumber: SIPSN lewat GoodStats, 2026.
- Sisa makanan | 40.76 | 40,76%
- Plastik | 20.49 | 20,49%
- Kayu dan ranting | 13.29 | 13,29%
- Kertas dan karton | 11.25 | 11,25%
```

Dua angka itu tidak boleh digabung sembarangan. Keduanya tidak mengatakan bahwa 40 persen sampah rumah Anda adalah makanan. Yang bisa dikatakan: makanan terbuang adalah persoalan besar, dan rumah tangga adalah tempat yang penting untuk memulainya.

Sebagian makanan terbuang karena lupa. Bayam tertutup kotak lain di kulkas. Santan dibeli lagi karena tidak ada yang ingat masih ada satu. Untuk soal lupa, catatan memang bisa menolong, asalkan catatannya benar.

## Rancangan pertama terlalu mirip gudang

Gagasan awal kami meminjam cara toko: setiap barang masuk dicatat, setiap barang keluar dicatat, lalu dihitung ulang secara berkala. Dalam usaha, ini disebut stok opname.

Untuk warung, cara itu masuk akal. Ada uang yang harus dicocokkan dan ada orang yang bertugas. Di rumah, tidak ada yang digaji untuk mencatat pemakaian tiga siung bawang. Memindahkan cara gudang ke dapur keluarga berarti menambah pekerjaan pada orang yang sudah paling sibuk di rumah itu.

> Aplikasi stok yang baik diukur dari sedikitnya hal yang harus Anda catat.

## Dari mana catatannya bisa terisi sendiri

Lalu pertanyaannya kami balik. Kapan sebenarnya isi dapur berubah? Hanya ada dua saat yang besar: ketika belanjaan datang dan ketika seseorang memasak.

Kalau belanjaan dititipkan lewat [TitipO](https://coding-skuy.github.io/TitipO-TownHall/), daftar barangnya sudah ada. Kalau masakannya dipilih lewat [Pawonee](https://coding-skuy.github.io/Pawonee-TownHall/), bahan yang terpakai juga sudah diketahui. Pedaree cukup menawarkan perubahan itu, lalu Anda membenarkan atau memperbaikinya.

```alur
judul: Catatan yang mengikuti kegiatan
catatan: Rancangan, belum berjalan.
- shopping-basket | Belanjaan datang | Barang dari titipan ditawarkan masuk ke stok
- cooking-pot | Memasak | Bahan dari resep ditawarkan untuk dikurangi
- bell | Mulai menipis | Masuk ke daftar yang perlu dibeli
- check | Anda memutuskan | Tidak ada yang dipesan secara otomatis
```

Cara ini tetap punya lubang. Belanja mendadak di warung tidak ikut tercatat. Anak yang menggoreng telur sepulang sekolah tidak akan melapor. Maka kami tidak mengejar catatan yang sempurna. Untuk rumah, mengetahui bahan mana yang harus dimakan lebih dulu sudah jauh lebih berguna daripada mengetahui jumlah bawang secara tepat.

## Warung datang membawa kebutuhan lain

Gagasan Pedaree kemudian melebar ke pelaku usaha kecil. Penjual nasi atau katering rumahan juga punya dapur, dan bagi mereka setiap penjualan mengurangi bahan. Kalau ada fitur kasir sederhana, satu catatan penjualan bisa sekaligus mengurangi stok.

```banding
judul: Dapur yang sama, tujuan yang berbeda
- house | Rumah | Memakai bahan sebelum layu; Belanja sesuai anggaran bulanan; Menyesuaikan selera anggota keluarga
- store | Usaha kecil | Mencatat penjualan dan stok; Tahu kapan harus membeli lagi; Memilih pemasok yang cocok
```

Di sini kami belajar bahwa satu layar tidak bisa melayani keduanya. Pemilik warung ingin angka yang tepat karena menyangkut uang. Ibu di rumah ingin segera selesai karena masih ada pekerjaan lain. Kami memilih memulai dari rumah, sementara kasir dicatat sebagai arah berikutnya.

## Batas yang kami buat untuk diri sendiri

Ada pula gagasan tentang anggaran, selera, dan gizi. Pedaree kelak bisa membantu menyusun belanja sebulan sesuai kemampuan dan umur anggota keluarga. Bagian anggaran cukup jelas. Bagian gizi harus lebih hati-hati, karena saran yang keliru bisa merugikan kesehatan. Kalau dibuat, acuannya harus pedoman resmi dan disusun bersama ahli gizi, serta tidak menggantikan nasihat tenaga kesehatan.

Isi dapur juga bercerita banyak tentang sebuah rumah: kapan uangnya menipis, siapa yang sedang sakit, makanan apa yang dihindari. Data seperti itu milik keluarganya. Membagikannya ke layanan lain harus menjadi pilihan, bukan syarat.

## Uji tujuh hari, tanpa aplikasi

Sebelum memercayai rancangan kami, coba versi kertasnya:

1. Tempel satu lembar kertas di pintu kulkas.
2. Tulis hanya bahan yang bisa rusak dalam seminggu. Abaikan garam, gula, dan beras.
3. Coret saat habis. Lingkari saat terbuang.
4. Pada hari ketujuh, hitung lingkarannya.

Kalau lembar itu masih dipakai pada hari ketujuh, catatannya cukup ringan. Kalau sudah dilupakan pada hari ketiga, itu juga temuan yang berharga. Bentuk digitalnya bisa Anda lihat di [purwarupa Pedaree](https://coding-skuy.github.io/Pedaree-TownHall/#purwarupa): kurangi telur, lalu perhatikan daftar belanjanya terisi. Isinya contoh dan tidak ada yang disimpan.

## Lembar kosong di halaman kesebelas

Buku stok tadi berhenti di hari kesepuluh, dan mudah sekali menyalahkan pemiliknya yang kurang disiplin. Kami memilih membaca halaman kosong itu sebagai kritik terhadap bukunya.

Bagi kami, soal yang belum selesai adalah seberapa banyak yang boleh kami minta dari orang yang sedang memasak. Satu ketukan? Tiga? Jawabannya berbeda antara rumah berisi dua orang dan rumah berisi tujuh orang. Pedaree belum dibuka, dan bagian ini hanya bisa dipecahkan bersama pemilik dapurnya. Lewat ChefGenie kami ingin mengumpulkan kisah catatan yang gagal, karena dari sanalah catatan yang bertahan bisa dirancang.

## Sumber bacaan

- [GoodStats: sampah Indonesia didominasi sisa makanan pada 2025, data SIPSN (2026)](https://goodstats.id/article/sampah-indonesia-didominasi-sisa-makanan-pada-2025-Yttj3)
- [GoodStats: sumber sampah Indonesia 2025, data SIPSN (2026)](https://goodstats.id/article/persentase-sumber-sampah-indonesia-2025-rumah-tangga-dominasi-timbulan-nasional-GR9A5)
