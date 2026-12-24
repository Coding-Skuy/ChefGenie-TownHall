---
judul: Besok masak apa? Pertanyaan kecil yang melahirkan Pawonee
ringkas: Ide masakan sering baru muncul saat tukang sayur tiba. Kisah gagasan Pawonee dan godaan fiturnya.
kategori: Cerita Dapur
tanggal: 2026-12-24
ilustrasi: dapur | wajan, sayur, buku
urut: 0
---

Tukang sayur sudah berhenti di depan pagar. Seorang ibu keluar membawa dompet, melihat isi gerobak, lalu baru berpikir: hari ini masak apa, ya?

Ia teringat sayur asem. Sayangnya, jagung manisnya sudah habis diambil tetangga. Akhirnya ia membeli yang tersisa dan memikirkan masakannya sambil berjalan pulang.

Adegan ini hanya contoh, tetapi mungkin terasa akrab bagi Anda. Dari situlah gagasan [Pawonee](https://coding-skuy.github.io/Pawonee-TownHall/) mulai kami ceritakan ulang.

## Masalahnya datang lebih awal dari yang kami kira

Semula kami mengira persoalannya ada pada resep. Orang bingung memasak, maka berikan resep. Internet sudah penuh dengan resep, tetapi pertanyaan "besok masak apa" tetap muncul setiap sore.

Setelah dibicarakan lebih pelan, urutannya terlihat berbeda. Ide masakan sering baru muncul ketika pedagang sudah datang. Pada saat itu isi gerobak tidak bisa diubah lagi. Bahan yang dicari bisa ada, bisa tinggal sedikit, bisa juga sudah laku. Untung-untungan.

Bagi pedagang, ini juga serba salah. Barang yang mahal dan cepat rusak jarang ia bawa tanpa kepastian. Penelitian Universitas Muhammadiyah Surakarta tentang pedagang sayur keliling di Boyolali pada 2020 mencatat bahwa daging umumnya baru dibawa kalau ada yang memesan. Jadi ide yang terlambat bisa berarti bahannya memang tidak pernah berangkat dari pasar.

```alur
judul: Ide yang sama, dua waktu yang berbeda
catatan: Contoh alur, bukan hasil penelitian.
- moon | Muncul malam sebelumnya | Bahan bisa dititip, pedagang membawanya dari pasar
- sunrise | Muncul saat gerobak tiba | Tergantung sisa, masakan menyesuaikan
- utensils | Muncul saat perut lapar | Biasanya memakai yang ada atau membeli matang
```

Dari situ tugas Pawonee berubah. Resep tetap perlu, tetapi yang lebih menolong adalah mengingatkan sedikit lebih awal.

## Dua ibu, dua kebutuhan

Kesulitan berikutnya: "ibu rumah tangga" ternyata bukan satu orang yang sama.

Ada yang sudah mahir. Ia tidak butuh diajari menumis. Yang melelahkan baginya adalah memutuskan, setiap hari, untuk selera yang berbeda-beda di satu rumah. Untuknya, tiga pilihan yang masuk akal sudah cukup.

Ada pula yang baru belajar. Baginya, kalimat "masak sampai matang" di dalam resep justru membingungkan. Matang itu seperti apa? Apinya sebesar apa? Ia memerlukan panduan langkah demi langkah dan bahasa yang tidak membuatnya merasa bodoh.

```banding
judul: Bantuan yang dibutuhkan berbeda
- chef-hat | Sudah terbiasa memasak | Butuh ide yang cepat; Bosan dengan menu yang berulang; Ingin memakai bahan yang ada
- book-open | Baru mulai belajar | Butuh langkah yang jelas; Takut gagal dan bahan terbuang; Ingin tahu tanda matang
```

Memberi keduanya layar yang sama akan mengecewakan salah satunya. Karena itu, rancangan kami dimulai dari hal yang berlaku untuk dua-duanya: bahan apa yang ada di rumah hari ini. Yang mahir memilih idenya lalu pergi. Yang belajar bisa membuka langkahnya.

## Lalu fiturnya mulai beranak

Ide masakan sering datang dari dapur orang lain. Maka muncul gagasan supaya Pawonee menjadi tempat ibu-ibu berbagi: mengunggah foto masakan, bertukar resep, menonton tutorial, bahkan memasak bersama lewat siaran langsung. Bahan di dalam resep bisa langsung masuk keranjang belanja. Kamera dengan bantuan AI kelak bisa ikut mengecek langkah memasak.

Kami menyukai arah ini, dan justru karena itu kami perlu berhati-hati. Ruang berbagi yang sepi terasa lebih menyedihkan daripada tidak ada sama sekali. Kalau sepuluh orang pertama membuka aplikasi dan tidak menemukan unggahan apa pun, mereka tidak akan kembali. Siaran langsung memerlukan orang yang rutin tampil. Kamera yang salah menilai ayam sudah matang bisa membahayakan.

> Pawonee harus berguna untuk satu orang di satu dapur sebelum diminta menjadi ramai.

Itu ukuran yang kami pegang sekarang. Fitur berbagi tetap kami simpan sebagai arah, dan intinya tetap sederhana: sayur apa yang ada, bisa menjadi masakan apa.

## Ide yang mengabaikan isi dompet

Ada satu hal lagi yang hampir terlewat. Usulan masakan mudah sekali terdengar indah dan sulit dibeli. Menyarankan rendang pada tanggal tua tidak menolong siapa pun.

Karena itu, kami ingin Pawonee kelak menunjukkan perkiraan harga bahannya. Datanya dirancang datang dari [Lumbung](https://coding-skuy.github.io/Lumbung-TownHall/) dan [Titeny](https://coding-skuy.github.io/Titeny-TownHall/). Selama keduanya belum berjalan, harga itu belum bisa kami tampilkan dengan jujur, dan lebih baik kosong daripada dikarang.

Begitu juga soal alergi. Kalau ada anggota keluarga yang tidak boleh makan telur, usulan yang mengandung telur harus hilang dari daftar, bukan sekadar diberi tanda kecil. Hal seperti ini kelihatan sepele di layar, tetapi menentukan apakah orang bisa percaya.

## Coba dulu dengan cara paling sederhana

Anda bisa menguji gagasan ini malam ini juga tanpa aplikasi:

1. Buka kulkas dan tulis tiga bahan yang paling cepat layu.
2. Pilih satu masakan yang memakai setidaknya dua di antaranya.
3. Catat bahan yang kurang, lalu titipkan kepada pedagang langganan sebelum ia tidur.
4. Besok sore, tanyakan pada diri sendiri: apakah paginya terasa lebih ringan?

Kalau ingin melihat bentuk digitalnya, kami sudah membuat [purwarupa Pawonee](https://coding-skuy.github.io/Pawonee-TownHall/#purwarupa). Ketuk bahan yang ada di rumah, lalu lihat usulannya berubah. Resep dan takarannya contoh, dan catatan titipannya tidak dikirim ke siapa pun.

## Sebelum gerobaknya sampai di pagar

Ibu di awal tulisan ini tidak kekurangan kemampuan memasak. Ia hanya mendapat pertanyaannya pada waktu yang salah. Sepuluh jam sebelumnya, jawabannya masih bisa mengubah isi gerobak.

Memundurkan pertanyaan ke malam hari terdengar mudah, tetapi kebiasaan rumah tidak berubah karena sebuah pemberitahuan. Bagaimana mengingatkan tanpa menjadi cerewet? Jam berapa ibu benar-benar punya waktu berpikir? Kami membuka soal ini di ChefGenie untuk dibahas bersama orang yang setiap hari berdiri di depan kompor. Pawonee sendiri belum dibuka, jadi jawaban dari dapur Anda masih bisa mengubah bentuknya.

## Sumber bacaan

- [Universitas Muhammadiyah Surakarta: pedagang sayur keliling Pasar Gagan, Boyolali (2020)](https://eprints.ums.ac.id/84744/20/1%20Naskah%20Publikasi.pdf)
