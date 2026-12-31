---
judul: AI tidak tahu keadaan kebun Anda
ringkas: Peta tanah dunia dan keterangan lokasi tetap menyisakan banyak hal yang hanya terlihat dari pematang. Ini daftar yang perlu Anda isi.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: sawah | petani, hp, cangkul, buku, bibit
kode: N68
urut: 41
---

Di sudut timur sawah itu air selalu tinggal lebih lama. Semua orang yang pernah menggarapnya tahu. Dulu di situ ada kolam kecil yang diurug, dan tanahnya tidak pernah benar-benar sama dengan yang lain. Tidak ada peta yang mencatatnya. Tidak ada pula tulisan di internet tentangnya.

Sawah ini contoh, tetapi banyak lahan punya "sudut timur"-nya sendiri. Ketika program AI memberi saran, sudut itulah yang pertama hilang. Seberapa banyak yang sebenarnya bisa diketahui program tentang kebun kita, dan apa yang harus kita ceritakan sendiri?

## Peta tanah yang satu kotaknya enam hektare

Orang sering berkata, "Tapi AI kan punya data satelit." Sebagian layanan memang bisa memakai peta, jadi mari lihat salah satu peta tanah dunia, SoilGrids. Peta ini dibuat dengan pembelajaran mesin dari sekitar 240.000 lokasi contoh tanah di seluruh dunia. Versi yang dijelaskan dalam [makalah tahun 2021](https://soil.copernicus.org/articles/7/217/2021/soil-7-217-2021.pdf) memiliki kotak berukuran 250 kali 250 meter.

Hitung luasnya: 62.500 meter persegi, atau 6,25 hektare. Satu nilai mewakili seluruh kotak itu. Bila lahan Anda setengah hektare, ada ruang untuk sekitar dua belas lahan seukuran itu di dalam satu kotak yang sama.

```hitung
judul: Lahan setengah hektare di dalam satu kotak peta
catatan: Kotak 250 x 250 meter = 6,25 hektare. Lahan setengah hektare adalah 8 persennya, dibulatkan menjadi 1 dari 12.
- map-pin | 1 | 12 | Sekitar dua belas lahan setengah hektare mendapat nilai tanah yang sama dari satu kotak.
```

Pembuat petanya jujur tentang hal ini. Mereka menulis bahwa perkiraannya tidak dimaksudkan untuk dipakai pada skala rinci, yaitu tingkat daerah atau setempat. Ketika dibandingkan dengan survei tanah yang teliti di Amerika Serikat, pola setempatnya kadang meleset 20 sampai 30 persen pada satu golongan ukuran butir tanah.

Peta seperti itu berguna untuk membandingkan wilayah luas. Ia tidak dibuat untuk memberi tahu Anda apa yang kurang di bedeng ketiga. Kalau sebuah saran terdengar sangat khusus untuk lahan Anda, tanyakan data mana yang membuatnya khusus.

## Enam titik di satu desa

Apakah perbedaan dalam jarak dekat memang penting? Sebuah penelitian memberi gambaran. Peneliti Universitas Khairun memeriksa tanah sawah di Desa Bumi Restu, Halmahera Timur, dari Oktober 2024 sampai Januari 2025. Mereka mengambil contoh di [enam titik, pada dua kedalaman](https://journal.unhas.ac.id/index.php/ecosolum/article/download/53439/15491).

Hasilnya, kandungan nitrogen berkisar dari 0,12 sampai 0,25 persen, dengan status rendah sampai sedang. Fosfor juga rendah sampai sedang. Kalium rendah di semua titik. Lapisan atas umumnya lebih kaya daripada lapisan bawah.

Lihat apa yang bisa dan tidak bisa disamaratakan. Untuk kalium, satu kalimat cukup bagi keenam titik. Untuk nitrogen dan fosfor, tidak. Enam titik terlalu sedikit untuk mewakili kabupaten, apalagi Indonesia, tetapi cukup untuk menunjukkan bahwa kata "tanah di desa itu" menyembunyikan perbedaan. Penelitinya sendiri menyarankan pemupukan yang mengikuti keadaan tiap lokasi.

## Diberi keterangan, belum tentu dipakai

Mungkin jalan keluarnya sederhana: ceritakan saja lokasinya kepada AI. Sayangnya, menerima keterangan berbeda dari memakainya.

Peneliti Universitas Illinois dan sebuah perusahaan teknologi menguji hal ini dengan pertanyaan nyata dari warga kepada penyuluh Amerika Serikat, yang terkumpul dari 2012 sampai 2025. Model AI diminta mengenali tanaman, hama, atau penyakit, dengan dan tanpa keterangan tempat serta waktu. Bagi model terbaik dalam ujian itu, [tambahan keterangan hanya menaikkan ketepatan 1,6 persen](https://arxiv.org/pdf/2506.20100). Pada sebagian kasus, hasilnya malah turun sedikit.

Seorang penyuluh yang mendengar "Januari, dataran tinggi, hujan terus" bisa langsung mencoret beberapa kemungkinan. Model dalam ujian tersebut tampaknya jarang melakukannya. Ujian itu tentang mengenali gambar di Amerika, dan model yang lebih baru mungkin lebih baik. Namun jangan menganggap keterangan Anda terpakai hanya karena disebut kembali di kalimat pembuka jawaban.

Karena itu, setelah menyebut lokasi, tanyakan akibatnya: "Apa yang berubah dari saranmu karena lahan saya di dataran tinggi?" Jawaban yang baik menyebut perubahan yang bisa diperiksa, misalnya umur panen atau jenis yang cocok. Kalau yang keluar hanya pujian tentang udara sejuk, keterangan tadi menjadi hiasan.

## Mana yang bisa dipindahkan, mana yang tidak

Tidak semua pengetahuan bertani terikat pada tempat. Sebuah tim yang menyusun bahan belajar AI untuk petani memeriksa lebih dari 25.000 tanya jawab dari India, Kenya, Etiopia, dan Nigeria. Dalam [makalah tahun 2026](https://arxiv.org/html/2603.03294v1), mereka menulis bahwa prinsip dasar budidaya bisa dipakai lintas daerah. Yang memerlukan ahli setempat adalah serangan hama dan penyakit, bahan pestisida yang diizinkan, dan kalender tanam.

Pembagian ini berguna sebagai saringan. Pertanyaan "mengapa tanaman membutuhkan kalium?" bisa dijawab dari mana saja. Pertanyaan "kapan saya menanam, hama apa yang sedang menyerang, dan apa yang boleh dipakai?" harus dijawab dari dekat. Bila sebuah jawaban mencampur keduanya dalam satu paragraf, pisahkan dengan pensil. Bagian pertama boleh dibaca sebagai pelajaran. Bagian kedua dibawa kepada orang yang mengenal daerah Anda.

Kelompok tani bisa melakukan ini bersama. Satu orang membacakan saran, yang lain mengangkat tangan setiap kali mendengar kalimat yang bergantung pada tempat. Biasanya perdebatan yang muncul lebih kaya daripada saran aslinya.

## Lima hal yang hanya Anda ketahui

Sebagian pengetahuan tentang kebun tidak pernah ditulis karena pemiliknya merasa itu sudah jelas. Bagi program, di situlah bagian yang kosong.

**Air dan kebiasaannya.** Kata "irigasi" atau "tadah hujan" belum cukup. Kapan giliran datang, siapa yang mendapat lebih dulu, berapa hari bedeng tergenang setelah hujan besar?

**Riwayat lahan.** Apa yang ditanam tiga musim terakhir, bagian mana yang pernah terserang penyakit, di mana bekas jalan atau kolam berada.

**Tenaga.** Saran yang memerlukan penyiraman dua kali sehari tidak berguna bagi orang yang bekerja di kota sampai sore.

**Uang dan waktunya.** Biaya yang keluar bulan ini mungkin masih bisa ditanggung. Biaya yang keluar menjelang tahun ajaran baru belum tentu.

**Pembeli.** Panen terbaik pun menjadi masalah bila tidak ada yang mengambilnya. Program tidak tahu bahwa pengepul langganan Anda berhenti datang sejak bulan lalu.

Tidak semuanya perlu diketik. Beberapa keterangan, seperti utang atau lokasi persis, lebih baik tetap di kepala Anda dan dipakai saat menilai jawaban.

## Kartu kebun satu halaman

Daripada mengulang cerita setiap kali bertanya, buat satu halaman. Tulis di buku, lalu salin seperlunya. Isinya cukup hal yang mengubah keputusan.

```centang
judul: Kartu kebun
- Kecamatan dan perkiraan ketinggian | Tidak perlu titik lokasi yang tepat
- Luas dan jumlah bedeng | Sebut satuannya, misalnya meter persegi
- Tanah saat basah dan saat kering | Lengket, berpasir, retak, atau keras
- Sumber air dan bulan sulitnya | Tulis bulan, jangan hanya "kadang"
- Tanaman tiga musim terakhir | Termasuk yang gagal
- Bagian yang selalu bermasalah | Tergenang, teduh, atau sering terserang
- Waktu kerja per minggu | Jam yang benar-benar ada
```

Mulailah dari baris yang paling mudah. Kartu yang terisi separuh sudah lebih berguna daripada kartu lengkap yang tidak pernah dibuat.

Kartu ini juga berguna bagi penyuluh baru, anak yang akan meneruskan garapan, atau tetangga yang menjaga kebun ketika Anda sakit. AI hanya salah satu pembacanya.

Perbarui kartunya sekali setiap akhir musim, selagi ingatan masih segar. Coret yang sudah berubah tanpa menghapusnya. Coretan "tergenang, sejak musim lalu sudah ada parit" menyimpan dua keterangan: keadaan sekarang, dan alasan mengapa dulu berbeda.

Untuk baris tanah, ada langkah yang lebih baik daripada menebak. Tanyakan di balai penyuluhan apakah tersedia alat uji tanah sederhana dan siapa yang bisa membantu membacanya. Hasil uji dari lahan sendiri lebih dekat dengan kenyataan Anda daripada peta dunia. Kebutuhan pupuknya pun sebaiknya dibicarakan dengan penyuluh berdasarkan hasil itu.

## Menerjemahkan saran umum menjadi saran untuk Anda

Saran umum tidak harus dibuang. Banyak yang benar sebagai prinsip, dan Anda yang mengubahnya menjadi tindakan. Berikut contoh yang kami susun.

```ubah
judul: Dari prinsip ke bedeng sendiri
catatan: Contoh penyesuaian. Isi kolom kanan harus datang dari pengamatan Anda.
kiri: Saran umum
kanan: Setelah bertemu kebun
- Air | Pastikan pembuangan air baik | Dalamkan parit di sudut timur sebelum hujan besar
- Waktu tanam | Tanam pada awal musim hujan | Tunggu tanah basah merata, periksa dengan cangkul
- Pergiliran | Ganti jenis tanaman setiap musim | Hindari bedeng yang tahun lalu terserang layu
- Tenaga | Sediakan tenaga saat panen | Geser jadwal karena tetangga panen pada minggu yang sama
```

Lihat kolom kanannya. Setiap baris memuat tempat, waktu, atau orang. Itulah yang paling mudah hilang dari jawaban yang rapi. Bila Anda membaca saran dan tidak bisa menambahkan satu pun dari ketiganya, jalan sore keliling bedeng mungkin lebih berguna daripada pertanyaan berikutnya.

## Kelemahan pengetahuan setempat

Supaya adil, pengetahuan pemilik lahan juga punya batas. Kita cenderung mengingat musim yang ekstrem dan melupakan yang biasa. Kita bisa yakin bahwa sudut timur "memang jelek", padahal saluran di sebelahnya sudah diperbaiki dua tahun lalu. Kebiasaan yang diwariskan kadang benar, kadang hanya belum pernah diuji.

Di sinilah pertanyaan dari luar menolong. Program yang bertanya "Sudah pernah diukur?" atau menyebut kemungkinan yang tidak terpikirkan bisa menggoyang keyakinan lama. Hasilnya tetap harus diperiksa di tanah. Tetapi pertanyaannya sendiri sudah berguna, meskipun datang dari sesuatu yang tidak pernah menginjak lumpur.

Pembagian tugasnya jadi cukup jelas. Program membawa kemungkinan dari banyak tempat. Anda membawa kenyataan dari satu tempat. Kesalahan terjadi ketika salah satunya mengaku membawa keduanya.

Untuk kami sendiri, ini peringatan. Titeny masih berupa rencana dan belum dibuka. Alat apa pun yang kelak memberi wawasan tentang pangan perlu menunjukkan bagian mana yang tidak ia ketahui tentang lahan pemakainya, dan memberi tempat untuk membantahnya.

## Sepatu di sudut timur

Setelah hujan besar berikutnya, coba berjalan ke bagian lahan yang paling sering Anda keluhkan. Lihat berapa lama airnya tinggal. Tancapkan ranting di batas genangan, lalu kembali besok pagi dan lihat apakah batasnya bergeser.

Tulis hasilnya di kartu kebun: tanggal, tempat, dan jumlah hari. Kini ada satu hal tentang sudut itu yang tercatat untuk pertama kalinya. Lain kali Anda bertanya kepada siapa pun, manusia atau mesin, Anda bisa mulai dari sana.
