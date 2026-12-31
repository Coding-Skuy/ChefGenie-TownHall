---
judul: Bertanya penyakit tanaman kepada AI: kapan perlu ahli?
ringkas: Foto daun bisa dijawab dalam hitungan detik. Hasil uji menunjukkan kapan jawaban itu cukup, dan kapan kebun perlu didatangi.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: sawah | hp, tomat, petani, kaca, buku
kode: N64
urut: 37
konfirmasi: penyuluh pertanian atau POPT (petugas pengendali organisme pengganggu tumbuhan) di kecamatan
---

Daun tomat di bedeng ketiga bercak cokelat. Kemarin satu tanaman, pagi ini lima. Penyuluh baru bisa datang hari Kamis, sedangkan ponsel ada di saku. Foto diambil, dikirim ke program AI, dan sebuah nama penyakit muncul sebelum tangan sempat dibersihkan.

Bolehkah nama itu dipercaya? Jawabannya bergantung pada apa yang akan Anda lakukan sesudahnya. Untuk mulai mencari tahu, boleh. Untuk membeli obat dan menyemprot seluruh kebun, belum.

Tulisan ini belum diperiksa ahli. Untuk tanaman Anda sendiri, yang tepat ditanya adalah penyuluh pertanian atau POPT, petugas yang tugasnya mengamati hama dan penyakit tanaman.

## Nilai hampir sempurna, lalu jatuh

Salah satu penelitian yang paling sering dikutip tentang foto daun terbit pada 2016. Para penelitinya melatih program dengan 54.306 foto daun dari 14 jenis tanaman. Saat diuji dengan foto dari kumpulan yang sama, programnya [benar 99,35 persen](https://arxiv.org/pdf/1604.03169v2).

Lalu mereka mengujinya dengan 121 foto dari tempat lain, antara lain dari situs penyuluhan pertanian. Ketepatannya turun menjadi 31,4 persen.

```batang
judul: Program yang sama, dua kumpulan foto
catatan: Persen jawaban benar dari 38 pilihan tanaman dan penyakit. Penelitian Mohanty, Hughes, dan Salathé, 2016. Program sekarang berbeda, tetapi pelajarannya tetap berguna.
- Foto dari kumpulan yang sama | 99.35 | 99,35 persen
- Foto dari sumber lain | 31.4 | 31,4 persen | tonjol
```

Mengapa jatuhnya sejauh itu? Foto latihannya rapi: satu daun, menghadap ke atas, latar polos. Penulisnya sendiri mengakui bahwa di kebun, banyak penyakit tidak hanya tampak di permukaan atas daun. Ada yang muncul di bagian lain tanaman.

Angka 31,4 persen juga perlu dibaca dengan adil. Menebak acak hanya akan benar sekitar 2,6 persen. Jadi program itu memang belajar sesuatu. Hanya saja, yang ia pelajari belum cukup untuk kebun yang berantakan.

## Program yang lebih baru sudah lebih pandai?

Sebagian, ya. Program AI percakapan sekarang bisa menerima foto sekaligus cerita. Untuk mengukurnya, peneliti Universitas Illinois dan sebuah perusahaan teknologi mengumpulkan lebih dari 35.000 tanya jawab nyata antara warga dan ahli di layanan penyuluhan Amerika Serikat, dari Desember 2012 sampai April 2025.

Dari kumpulan itu mereka menyusun ujian untuk 22 model AI. Pada soal mengenali tanaman, hama, atau penyakit, [model terbaik benar 43,9 persen](https://arxiv.org/pdf/2506.20100). Model lain ada yang di bawah 10 persen.

Beberapa hal perlu dicatat sebelum angka itu dibawa ke sawah kita. Pertanyaannya datang dari Amerika, kebanyakan dari pekarangan dan kebun kecil. Penilaian jawabannya dibantu model AI juga. Soalnya pun sengaja mencakup banyak makhluk yang jarang ditemui. Untuk penyakit umum pada tanaman umum, hasilnya bisa lebih baik. Kami tidak menemukan uji serupa yang memakai foto dari kebun petani Indonesia, jadi kami tidak tahu berapa angkanya di sini.

## Bercak yang mirip, sebab yang berbeda

Penelitian lain memberi contoh kecil yang mudah dibayangkan. Pada 2023, sekelompok peneliti menunjukkan foto penyakit kapas kepada sebuah model AI, lima foto untuk setiap jenis. Embun tepung dan hawar bakteri dikenali. Pada satu penyakit bercak daun, model itu [menggambarkan gejalanya dengan tepat, tetapi gagal menyebut penyakitnya](https://arxiv.org/pdf/2312.17016). Alasannya, bercak seperti itu muncul pada banyak penyakit.

Lima foto terlalu sedikit untuk menyimpulkan ketepatan. Namun polanya akrab bagi siapa pun yang pernah berkebun. Daun menguning bisa karena kurang hara, akar terendam, serangga pengisap, virus, atau memang sudah tua. Fotonya mirip. Penanganannya bertolak belakang.

Di sinilah letak bahayanya. Uraian yang tepat tentang bercak membuat kita percaya pada nama yang disebut sesudahnya, padahal keduanya pekerjaan yang berbeda.

Bayangkan akibatnya di tomat Anda. Kalau masalahnya akar yang terendam, obat jamur tidak akan mengeringkan bedeng. Kalau masalahnya virus yang dibawa serangga, membuang daun yang bercak tidak menghentikan pembawanya. Satu nama yang salah bisa menghabiskan uang dan, yang lebih mahal, menghabiskan hari-hari ketika serangannya masih kecil.

## Yang tidak ikut terfoto

Orang yang datang ke kebun memeriksa jauh lebih banyak daripada selembar daun. Ia membalik daun, mencabut satu tanaman, membelah batang, mencium akar. Ia melihat apakah yang sakit berkumpul di bagian rendah atau menyebar acak. Ia bertanya kapan terakhir dipupuk, benihnya dari mana, dan apa yang ditanam musim lalu.

Pola sebaran sering memberi petunjuk penting. Tanaman yang layu mengikuti jalur air mengarah ke dugaan yang berbeda dari tanaman yang rusak hanya di tepi dekat jalan. Satu foto dekat membuang semua keterangan itu.

Karena itu, bila Anda bertanya kepada AI, berikan apa yang biasanya dilihat orang di kebun.

```centang
judul: Bahan sebelum bertanya, kepada AI maupun penyuluh
- Foto seluruh tanaman | Supaya terlihat bagian mana yang sakit lebih dulu
- Foto daun dari atas dan dari bawah | Banyak serangga dan jamur bersembunyi di bawah daun
- Foto satu petak dari jauh | Menunjukkan apakah yang sakit berkumpul atau menyebar
- Jenis tanaman dan umurnya | Jangan biarkan program menebaknya dari foto
- Kapan mulai terlihat dan secepat apa bertambah | Lima tanaman dalam sehari berbeda dari lima dalam sebulan
- Hujan, pupuk, dan semprotan dua minggu terakhir | Kerusakan karena perlakuan sering menyerupai penyakit
```

Daftar ini tetap berguna walaupun Anda tidak memakai AI sama sekali. Penyuluh yang menerima enam keterangan ini lewat pesan bisa menilai seberapa mendesak kunjungannya.

## Cara bertanya yang lebih aman

Pertanyaan "Ini penyakit apa?" mengundang satu nama. Kalimat lain mengundang jawaban yang lebih berguna. Berikut contoh kalimat yang kami susun, tanpa jawaban, karena jawaban tiap program akan berbeda.

```obrolan
judul: Contoh pertanyaan yang membuka kemungkinan
catatan: Contoh kalimat, bukan percakapan yang benar-benar terjadi.
- Anda | Sebutkan tiga kemungkinan penyebab, termasuk yang tidak disebabkan penyakit.
- Anda | Apa yang bisa saya periksa di kebun untuk membedakan ketiganya?
- Anda | Keterangan apa yang masih kurang dari foto saya?
- Anda | Tanda apa yang membuat saya harus segera memanggil petugas?
```

Pertanyaan kedua paling berharga. Ia mengubah jawaban menjadi tugas yang bisa Anda kerjakan: membalik daun, menggali akar, membandingkan dengan bedeng sebelah. Kalau hasil pemeriksaan tidak cocok dengan nama yang disebut, Anda sudah menemukan kesalahannya sebelum mengeluarkan uang.

Pertanyaan ketiga menguji program itu sendiri. Kalau ia mengaku membutuhkan foto bagian bawah daun atau keterangan umur tanaman, itu tanda yang baik. Kalau ia langsung yakin dari satu foto buram, turunkan kepercayaan Anda.

Cobalah juga mengirim foto yang sama dua kali dalam percakapan terpisah. Dua jawaban yang sama belum membuktikan kebenaran, sebab kesalahan pun bisa konsisten. Tetapi dua nama yang berbeda sudah cukup untuk menunjukkan bahwa salah satunya tebakan.

Ada satu hal yang sebaiknya tidak diminta: nama racun beserta takarannya. Izin, sasaran, dan takaran pestisida berbeda menurut produk dan negara. Program bisa mencampurnya tanpa memberi tahu. Rujukannya adalah label pada kemasan resmi dan petugas setempat.

## Kapan harus memanggil orang?

Kami membaginya menurut besarnya akibat bila jawabannya salah.

```tanda
judul: Cukup bertanya, atau perlu didatangi?
- aman | Satu atau dua daun tua bernoda, tanaman lain sehat | Amati, foto lagi setiap hari, pakai AI untuk belajar istilahnya
- waspada | Gejala bertambah, atau dua kali bertanya menghasilkan dua nama | Kirim foto dan catatan ke penyuluh, tunda tindakan yang mahal
- bahaya | Menyebar cepat, banyak tanaman mati, atau gejalanya belum pernah terlihat di desa | Hubungi penyuluh atau POPT hari itu juga, kabari tetangga
- bahaya | Hendak menyemprot, mencabut banyak tanaman, atau memanen untuk dimakan setelah disemprot | Tanyakan kepada petugas dan baca label sebelum bertindak
```

Baris ketiga menyangkut lebih dari kebun Anda. Hama dan penyakit tidak mengenal pematang. Program di ponsel tidak akan memberi tahu tetangga, dan laporan Anda bisa menjadi tanda pertama bagi satu hamparan.

Ada kesalahan yang sering terjadi di antara baris kedua dan ketiga: menunggu terlalu lama karena jawaban ponsel terdengar menenangkan. Tetapkan batas sejak awal. Misalnya, bila besok jumlah tanaman sakit bertambah lagi, Anda menelepon, apa pun nama yang muncul di layar. Batas yang ditulis hari ini lebih mudah dipatuhi daripada keputusan yang dibuat ketika sudah panik.

Keadaan sebaliknya juga ada. Program menyebut nama penyakit yang menakutkan untuk satu daun tua yang memang waktunya gugur. Sebelum mencabut tanaman, lihat pucuknya. Tanaman yang pucuknya terus tumbuh sehat memberi Anda waktu untuk mengamati, meskipun tetap perlu diawasi.

## Kalau petugasnya jauh

Saran "tanya ahli" mudah ditulis dan kadang sulit dijalankan. Sebuah [penelitian di Kabupaten Subang](https://journal.ipb.ac.id/index.php/JIPI/article/download/33786/21879), terbit pada 2021, mencatat Jawa Barat memiliki 626 kecamatan dengan 122 POPT berstatus pegawai negeri dan 472 tenaga harian. Jumlahnya 594 orang, kurang dari satu untuk setiap kecamatan. Satu kecamatan bisa berisi ribuan petak.

Maka gunakan waktu petugas dengan baik. Kirim bahan lengkap sejak awal. Kumpulkan keluhan beberapa petani dalam satu kunjungan. Simpan nomor balai penyuluhan di kecamatan sebelum ada masalah, bukan sesudahnya. Sambil menunggu, pisahkan alat yang dipakai di bedeng sakit, dan jangan memindahkan bibit dari sana.

Petani tetangga yang sudah lama menanam tomat juga patut ditanya. Ia belum tentu tahu nama ilmiahnya, tetapi bisa ingat pernah melihat gejala yang sama dan apa yang terjadi sesudahnya.

AI bisa membantu di sela waktu itu: merapikan catatan, menjelaskan istilah, menyusun daftar yang perlu diperiksa. Peran seperti ini tetap berguna meskipun nama penyakitnya nanti ternyata keliru.

## Setelah petugas pulang

Simpan nama yang akhirnya disebut petugas, bersama foto-foto Anda. Tulis tanggal, bedeng, gejala pertama, dan apa yang dilakukan. Musim depan, ketika bercak yang mirip muncul lagi, Anda punya pembanding dari kebun sendiri, dengan tanah dan cuaca yang sama.

Bandingkan pula dengan nama dari AI. Tulis cocok atau tidak. Setelah beberapa kejadian, Anda akan melihat pola yang tidak bisa diberikan penelitian dari Amerika: untuk masalah apa program itu cukup membantu di sini, dan untuk masalah apa ia sering tersesat. Bagikan catatan itu dalam pertemuan kelompok. Satu kelompok dengan sepuluh catatan tahu lebih banyak daripada satu orang dengan satu catatan.

Perlu diingat, petugas pun bisa ragu. Untuk sebagian penyakit, kepastian memerlukan pemeriksaan laboratorium. Bila petugas mengatakan "contohnya perlu dibawa dulu", itu jawaban yang jujur dan layak dihargai.

## Hari Kamis

Kembali ke bedeng ketiga. Andaikan sejak pagi itu Anda memotret lima tanaman dari jarak yang sama setiap hari, menandainya dengan tali, dan mencatat bahwa yang sakit semuanya berada di ujung yang tergenang. Ketika penyuluh datang, ia tidak memulai dari nol.

Nama dari ponsel boleh ikut disebutkan, sebagai dugaan. Letakkan di urutan terakhir, setelah apa yang Anda lihat sendiri. Petugas yang baik akan membalik daunnya juga, dan Anda berdua akan tahu apakah dugaan itu layak dipertahankan.
