---
judul: Trik mengenali grafik yang dipotong
ringkas: Kenaikan 5 persen bisa digambar seolah tiga kali lipat. Enam trik membaca grafik dengan jempol, penggaris, dan mata tenang.
kategori: Tips
tanggal: 2026-12-26
ilustrasi: meja | grafik, kaca, hp
kode: N50
draf: true
---

Anda hanya perlu satu jempol untuk trik pertama. Letakkan di sudut kiri bawah grafik, tepat di samping angka paling bawah. Sekarang baca angka itu.

Kalau nol, tenang. Kalau 41.000, Anda baru saja menemukan mengapa grafiknya terlihat begitu menakutkan.

Trik ini memakan waktu tiga detik dan bekerja pada kebanyakan grafik batang yang lewat di ponsel. Setelah terbiasa, mata Anda akan pergi ke sudut itu sendiri, bahkan sebelum membaca judulnya. Mari kita lihat mengapa sudut kecil itu begitu berkuasa.

## Satu data, dua gambar

Harga cabai bulan lalu Rp42.000 per kilogram. Bulan ini Rp44.000. Semua harga di tulisan ini angka contoh. Naiknya Rp2.000, sekitar 4,8 persen.

Begini gambarnya bila batang dimulai dari nol.

```batang
judul: Batang dimulai dari Rp0
catatan: Panjang batang sebanding dengan harganya.
- Bulan lalu | 42000 | Rp42.000
- Bulan ini | 44000 | Rp44.000
```

Hampir sama panjang, dan memang harganya hampir sama. Sekarang data yang persis sama, tetapi bagian bawahnya dipotong. Batang baru mulai digambar dari Rp41.000.

```batang
judul: Data yang sama, batang dimulai dari Rp41.000
catatan: Sengaja dibuat menyesatkan sebagai contoh. Batang kedua tiga kali batang pertama.
- Bulan lalu | 1000 | Rp42.000
- Bulan ini | 3000 | Rp44.000
```

Tidak ada angka yang dipalsukan. Tulisannya tetap Rp42.000 dan Rp44.000. Namun batang kedua sekarang tiga kali lebih panjang, karena yang digambar hanya Rp1.000 dan Rp3.000 di atas garis potong.

Mata membaca panjang batang lebih dulu daripada angka. Pada batang, panjang berarti jumlah. Begitu pangkalnya dipotong, janji itu dilanggar.

## Tahu triknya saja belum membuat kebal

Lima percobaan yang [diterbitkan peneliti Universitas Duke pada 2021](https://www.gwern.net/doc/psychology/cognitive-bias/2021-yang-4.pdf) menguji hal ini. Sebanyak 83,5 persen pesertanya menilai perbedaan pada grafik batang yang dipotong lebih besar daripada pada grafik yang mulai dari nol.

Bagian yang paling menarik: para peneliti lalu menjelaskan tipuannya tepat sebelum peserta menilai. Pengaruhnya berkurang, tetapi tidak hilang. Mahasiswa doktoral di bidang yang penuh hitungan pun masih terpengaruh.

Artinya, jangan mengandalkan "saya sudah tahu kok". Andalkan gerakan kecil yang bisa dilakukan setiap kali.

## Enam trik di ujung jari

```tips
judul: Membaca grafik sebelum grafik membaca Anda
- pencil | Baca angka paling bawah | Batang yang tidak mulai dari nol membesarkan selisih
- scale | Hitung sendiri persennya | Selisih dibagi angka lama, lalu bandingkan dengan kesan mata
- calendar | Lihat kedua ujung waktunya | Mengapa mulai dari bulan itu?
- ruler | Periksa jarak antartitik | Sebulan dan setahun tidak boleh sama lebarnya
- eye | Cari sumbu di sebelah kanan | Dua sumbu bisa membuat dua garis tampak berhubungan
- image | Curigai gambar benda yang membesar | Karung dua kali lebih tinggi tampak empat kali lebih besar
```

Trik pertama sudah Anda kuasai. Berikut lima sisanya, satu per satu.

## Adu kesan mata dengan hitungan

Tutup angkanya, lihat batangnya, lalu tebak: berapa kali lebih besar? Tulis tebakan Anda. Sekarang hitung dari angkanya.

Pada contoh tadi, mata menjawab "tiga kali". Hitungan menjawab 44.000 dibagi 42.000, sekitar 1,05 kali. Bila keduanya sejauh itu, grafiknya sedang berteriak.

Anda tidak perlu teliti. Kalau mata berkata "dua kali" dan hitungan berkata "satu setengah", mungkin hanya mata yang kurang tepat. Kalau mata berkata "tiga kali" dan hitungan berkata "hampir sama", ada yang dipotong.

Bila grafiknya tidak mencantumkan angka sama sekali, permainan selesai lebih cepat. Tanpa angka, grafik hanya hiasan.

## Yang dipotong kadang waktunya

Sumbu bawah bisa jujur mulai dari nol, sementara yang dibuang adalah bulan-bulannya. Lihat harga rekaan selama setahun ini.

```garis
judul: Setahun harga cabai
catatan: Harga per kilogram. Angka contoh.
- Jan | 52000 | Rp52.000
- Feb | 58000 | Rp58.000
- Mar | 61000 | Rp61.000 | tonjol
- Apr | 55000 | Rp55.000
- Mei | 47000 | Rp47.000
- Jun | 40000 | Rp40.000
- Jul | 36000 | Rp36.000
- Agu | 33000 | Rp33.000 | tonjol
- Sep | 35000 | Rp35.000
- Okt | 38000 | Rp38.000
- Nov | 42000 | Rp42.000
- Des | 45000 | Rp45.000
```

Potong menjadi Oktober sampai Desember, dan judulnya "Harga cabai terus meroket, naik 18 persen". Potong menjadi Maret sampai Agustus, dan judulnya "Harga cabai rontok hampir separuh". Tampilkan Januari dan Desember saja, dan harganya turun sekitar 13 persen. Ketiganya berasal dari dua belas titik yang sama.

Triknya: tanyakan apa yang ada tepat sebelum titik pertama. Untuk barang musiman, mintalah paling sedikit setahun penuh, supaya musim murah dan musim mahal sama-sama terlihat. Kalau grafik hanya memuat tiga titik, anggap itu cuplikan.

## Garis punya aturan yang sedikit berbeda

Sekarang pengakuan kecil. Grafik garis di atas juga tidak mulai dari nol. Alat gambar di situs ini menempatkan harga terendah di dekat dasar dan harga tertinggi di dekat puncak, supaya naik turunnya kelihatan.

Apakah itu curang? Untuk garis, para ahli lebih longgar. Garis mengajak kita melihat arah dan kemiringan, bukan panjangnya. [Penelitian Correll, Bertini, dan Franconeri](https://arxiv.org/abs/1907.02035) menyebut pemotongan sumbu bisa berguna atau merugikan, tergantung apa yang ingin disampaikan. Mereka juga menemukan bahwa kesan yang membesar tetap terjadi pada berbagai bentuk grafik, bahkan ketika potongannya diberi tanda.

Bayangkan suhu badan. Grafik yang mulai dari nol derajat akan membuat demam tampak seperti garis datar, padahal selisih kecilnya penting. Di sini memotong justru menolong pembaca.

Jadi pada grafik garis, pertanyaannya berubah menjadi: apakah perubahan sebesar ini penting? Coba lihat lima minggu berikut.

```garis
judul: Tampak mendaki, padahal hampir datar
catatan: Harga per kilogram. Angka contoh.
- Minggu 1 | 41200 | Rp41.200
- Minggu 2 | 41500 | Rp41.500
- Minggu 3 | 41300 | Rp41.300
- Minggu 4 | 41800 | Rp41.800
- Minggu 5 | 42000 | Rp42.000
```

Kelihatannya seperti pendakian. Kenyataannya hanya Rp800, kurang dari 2 persen selama lima minggu itu. Kemiringan garis bergantung pada seberapa rapat kertasnya ditarik, sehingga angka di kedua ujungnya selalu perlu dibaca.

## Jarak yang tidak sama

Grafik rekaan lain memuat empat titik: 2015, 2020, 2025, dan "bulan lalu". Jarak antartitiknya digambar sama. Lima tahun, lima tahun, lalu sekian bulan, semuanya selebar satu ruas jari.

Kenaikan yang sebenarnya landai selama lima tahun akan tampak sama curamnya dengan kenaikan beberapa bulan. Periksa tulisan di bawah sumbu, bukan hanya titiknya. Tahun yang hilang di tengah, misalnya data pandemi yang dilewati, seharusnya terlihat sebagai celah.

## Dua sumbu dan karung raksasa

Kadang ada angka di kiri dan angka lain di kanan. Kiri untuk harga pupuk, kanan untuk harga gabah. Dengan mengatur kedua sumbunya, pembuat grafik bisa membuat dua garis itu berimpit, bersilangan, atau saling menjauh, sesuka hatinya. Titik silang pada grafik dua sumbu tidak punya arti apa pun. Bacalah kedua garis itu sebagai dua grafik terpisah.

Gambar benda punya masalah lain. Panen naik dua kali lipat, lalu digambar dengan karung yang tingginya dua kali. Karena lebarnya ikut dua kali, luas gambarnya menjadi empat kali. Mata melihat luasnya. Karung kecil yang dijajarkan, satu gambar untuk setiap seratus kilogram, jauh lebih jujur.

## Grafik yang tidak mungkin turun

Satu bentuk lagi sering lolos, karena sumbunya mulai dari nol dan waktunya lengkap. Grafik jumlah yang ditumpuk dari awal, atau kumulatif, akan selalu naik atau mendatar.

Contoh rekaan: sebuah kelompok menjual sambal 100 botol pada bulan pertama, lalu 90, 70, 50, dan 30. Penjualannya merosot setiap bulan. Kalau yang digambar adalah "total botol terjual sejak awal", angkanya 100, 190, 260, 310, dan 340. Garisnya mendaki terus dan kelihatan menggembirakan.

Cara mengenalinya: cari kata "total", "akumulasi", atau "sejak". Lalu kurangi setiap titik dengan titik sebelumnya. Dari 310 ke 340 hanya bertambah 30. Kemiringan yang melandai adalah kabar yang sebenarnya, dan itulah yang perlu dibicarakan oleh kelompok tersebut.

## Gambar ulang di balik kertas belanja

Kalau sebuah grafik penting bagi keputusan Anda, misalnya untuk menimbang tawaran atau memilih tanaman, gambarlah ulang. Tidak perlu bagus.

1. Tulis angka dari setiap batang. Dari contoh pertama: 42.000 dan 44.000.
2. Pilih skala yang mudah, misalnya satu kotak buku tulis untuk Rp4.000.
3. Mulai dari garis nol. Batang pertama menjadi 10 kotak setengah, batang kedua 11 kotak.
4. Bandingkan dengan gambar aslinya.

Selisihnya hanya setengah kotak. Tangan yang menggambar setengah kotak itu akan mengingatnya lebih lama daripada mata yang membaca penjelasan panjang. Cara ini juga menyenangkan untuk dikerjakan bersama anak sekolah, karena mereka cepat sekali menemukan grafik "curang" berikutnya.

## Kapan boleh curiga, kapan cukup bertanya

Grafik yang dipotong tidak selalu lahir dari niat buruk. Banyak aplikasi memotong sumbu secara otomatis supaya bidangnya penuh. Orang yang membuatnya bisa jadi baru belajar.

Karena itu, balasan yang baik di grup cukup satu kalimat: "Ini mulai dari 41 ribu, ya. Kalau dari nol, naiknya sekitar 5 persen." Tidak ada yang dipermalukan, dan pembaca berikutnya mendapat ukuran yang benar.

Bila Anda sendiri yang membuat grafik, tiga kebiasaan ini sudah cukup: mulai batang dari nol, tulis angkanya di setiap batang, dan bila garis terpaksa dipotong, katakan di bawahnya. Selisih yang kecil memang akan terlihat kecil. Biarkan saja. Kalau Rp2.000 itu penting, jelaskan alasannya dengan kalimat, misalnya "cukup untuk menutup ongkos angkut".

## Latihan sore ini

Buka satu grafik dari berita atau grup, lalu jawab tiga pertanyaan. Angka paling bawahnya berapa? Titik pertamanya kapan? Menurut hitungan Anda, berubah berapa persen?

Kalau ketiganya terjawab dan kesan mata Anda tidak berubah, grafiknya baik. Simpan sebagai contoh. Grafik yang jujur juga pantas dikenali, dan setelah beberapa kali latihan Anda akan menyadari bahwa jumlahnya cukup banyak.

Jempolnya boleh diangkat sekarang.
