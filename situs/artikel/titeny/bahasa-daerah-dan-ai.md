---
judul: Bahasa daerah dan AI
ringkas: Uji pada 20 bahasa di Indonesia menunjukkan siapa yang lebih mudah dipahami AI, dan mengapa jumlah penutur bukan satu-satunya penentu.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: desa | hp, kelompok, buku, petani, surat
kode: N70
urut: 43
---

Seorang nenek ingin bertanya mengapa daun kacang panjangnya keriting. Kepada tetangga, ia bisa menjelaskan dalam satu tarikan napas, lengkap dengan kata untuk "keriting karena kering" dan kata lain untuk "keriting karena dimakan sesuatu". Kepada ponsel cucunya, ia harus berpindah ke bahasa Indonesia. Di tengah perpindahan itu, dua kata tadi menjadi satu.

Nenek ini rekaan. Persoalannya tidak. Banyak pengetahuan tentang tanah, hujan, dan makanan hidup dalam bahasa daerah. Seberapa baik program AI memahaminya? Dan apa yang hilang bila jawabannya "belum begitu baik"?

## Dua puluh bahasa diuji

Indonesia memiliki lebih dari 700 bahasa. Pada Agustus 2025, dua peneliti menerbitkan [ujian bernama LoraxBench](https://arxiv.org/html/2508.12459v1), hasil kerja yang dilakukan di sebuah perusahaan teknologi besar. Isinya hampir 85.000 soal dalam bahasa Indonesia dan 19 bahasa daerah, dari Aceh sampai Sasak. Soalnya diterjemahkan oleh penerjemah manusia dari bahan berbahasa Indonesia, sehingga isinya lebih dekat dengan kehidupan di sini daripada terjemahan dari bahasa Inggris.

Berbagai model AI diminta membaca lalu menjawab, menerjemahkan, menarik kesimpulan, dan menjawab soal budaya. Hasil umumnya: ada jarak yang jelas antara bahasa Indonesia dan bahasa lain, terutama bahasa yang sedikit tersedia dalam bentuk tulisan digital.

Yang menarik adalah rinciannya.

```banding
judul: Yang ditemukan dari ujian 20 bahasa
- check | Lebih mudah bagi model | Bahasa Jawa ragam ngoko; Betawi, yang dekat dengan bahasa Indonesia; Musi dan Banjar, walaupun penuturnya lebih sedikit
- circle-help | Lebih sulit bagi model | Bahasa Jawa krama; menerjemahkan Batak Toba, Bugis, Gorontalo, dan Makassar
```

Model yang khusus dibuat untuk Asia Tenggara atau Indonesia tidak otomatis menang. Salah satunya memang sedikit unggul, sedangkan yang lain tidak. Label "dibuat untuk Indonesia" tetap perlu dibuktikan dalam bahasa yang Anda pakai.

Ujian ini hanya memakai tulisan. Suara, logat, dan percakapan di tengah pasar belum termasuk. Kami juga tidak menemukan uji yang khusus menanyakan soal pertanian dalam bahasa daerah.

## Jumlah penutur bukan satu-satunya penentu

Wajar bila kita menduga bahasa dengan penutur terbanyak akan paling mudah. Menurut data yang dipakai penelitinya, bahasa Jawa punya sekitar 91 juta penutur, Sunda 32 juta, dan Madura 17 juta. Musi sekitar 3,1 juta, dan Banjar 4 juta.

Tetapi Musi dan Banjar justru mendapat hasil yang cukup kuat. Penelitinya mencatat hal ini tanpa memastikan sebabnya. Dugaan yang masuk akal, dan ini dugaan kami, adalah kedekatan kosakatanya dengan bahasa Indonesia atau Melayu. Model bisa menumpang pengetahuan dari kerabatnya.

Jadi yang dilihat mesin bukan berapa orang yang berbicara. Yang ia lihat adalah berapa banyak yang tertulis, dan seberapa mirip tulisan itu dengan bahasa yang sudah ia kenal. Bahasa yang ramai diucapkan di sawah tetapi jarang ditulis tetap terasa asing baginya.

## Sopan malah lebih sulit

Temuan tentang bahasa Jawa patut diperhatikan siapa pun yang membuat layanan untuk orang tua. Semua model dan semua jenis soal menunjukkan arah yang sama: ragam ngoko lebih mudah dikerjakan daripada krama.

Penjelasan penelitinya sederhana. Ngoko dipakai sehari-hari dan lebih banyak muncul dalam tulisan digital. Wikipedia bahasa Jawa, misalnya, sebagian besar memakai ragam santai. Krama lebih sering hidup dalam percakapan pada keadaan tertentu.

Akibatnya agak janggal. Orang yang berusaha berbicara sopan kepada program, seperti kebiasaannya kepada orang yang belum dikenal, bisa menerima jawaban yang lebih buruk. Dan jawaban yang datang dalam ragam santai bisa terasa kurang ajar, meskipun isinya benar.

Untuk Sunda dan Madura, penelitinya tidak menemukan pola yang sama. Ini mengingatkan bahwa pelajaran dari satu bahasa daerah tidak bisa langsung dipindahkan ke bahasa daerah lain.

## Terjemahan membawa kata, belum tentu dunianya

Mungkin terpikir jalan pintas: terjemahkan saja tulisan yang sudah ada ke semua bahasa, lalu ajarkan kepada mesin. Sekelompok peneliti Indonesia dan mitranya membandingkan beberapa cara mengumpulkan tulisan dalam 12 bahasa daerah, dan [hasilnya terbit pada 2023](https://arxiv.org/pdf/2309.10661v1). Cara yang dibandingkan adalah mengambil dari internet, menerjemahkan, dan meminta penutur asli menulis paragraf sendiri.

Tulisan penutur asli lebih kaya kosakatanya dan lebih banyak memuat isi budaya setempat. Terjemahan cenderung membawa dunia dari tulisan asalnya. Kita bisa membayangkannya di dapur. Menerjemahkan resep panggang ke bahasa daerah menghasilkan kata yang benar untuk oven, tetapi tidak menghasilkan kata untuk cara menanak yang dilakukan ibu Anda.

Di ladang, akibatnya lebih nyata. Banyak daerah punya sebutan tersendiri untuk tahap tumbuh padi, jenis hujan, atau keadaan tanah. Ketika semuanya dipadatkan menjadi satu kata bahasa Indonesia, perbedaan yang berguna ikut hilang. Penyuluh dari daerah yang sama akan menangkapnya. Program yang belum pernah membaca kata itu akan menebak dari kalimat di sekitarnya, kadang benar, kadang jauh.

## Ketika tersesat, tandanya halus

Kesalahan bahasa pada AI jarang tampak seperti kegagalan. Program tidak berkata "saya tidak paham". Ia menjawab pertanyaan yang sedikit berbeda dari pertanyaan Anda.

Ada beberapa tanda yang bisa diperhatikan. Jawabannya terlalu umum untuk pertanyaan yang sangat khusus. Kata daerah Anda diulang dalam jawaban tanpa pernah dijelaskan. Satu kata diartikan sesuai kemiripan bunyinya dengan bahasa Indonesia, padahal maknanya lain. Atau, jawabannya bercampur dari dua bahasa daerah yang bertetangga.

Cara memeriksanya: minta program mengulang pertanyaan Anda dengan bahasa Indonesia sebelum menjawab. Kalau ulangannya sudah melenceng, Anda tidak perlu membaca sisanya.

```tips
judul: Lima cara bertanya bila bahasanya campuran
- repeat | Minta diulang dulu | "Tulis kembali pertanyaan saya dalam bahasa Indonesia sebelum menjawab"
- pencil | Jelaskan kata kuncinya | Tulis kata daerahnya, lalu artinya dalam satu kalimat
- camera | Sertakan gambar | Kata untuk hama boleh berbeda, bentuknya tetap sama
- languages | Coba dua bahasa | Bandingkan jawaban dari pertanyaan yang sama dalam bahasa daerah dan Indonesia
- user | Libatkan penutur | Bacakan jawabannya kepada orang yang paling fasih di rumah
```

Tips kedua sering paling manjur. Misalnya dengan pola seperti ini: "Di sini disebut (kata daerah), artinya daun menggulung ke dalam pada siang hari dan membuka lagi pada malam hari." Penjelasan itu membawa pengetahuan yang tersimpan di dalam satu kata. Bahkan bila kata daerahnya tidak dikenal, gejalanya tetap sampai.

Perlu juga dibedakan antara memahami dan menjawab. Program bisa menangkap maksud pertanyaan berbahasa Minang, lalu menjawab dalam bahasa Minang yang kaku. Bila tujuannya mendapat informasi, mintalah jawaban dalam bahasa Indonesia, lalu sampaikan dengan kata-kata Anda sendiri kepada orang di rumah. Terjemahan terakhir itu dikerjakan oleh orang yang mengenal pendengarnya, dan sulit ada yang lebih baik.

Untuk hal yang menyangkut takaran, kesehatan, atau uang, jangan bertumpu pada satu terjemahan. Satu kata seperti "sesendok" atau "setengah" yang bergeser artinya bisa mengubah tindakan. Bacakan kembali angkanya, dan cocokkan dengan label atau petugas.

## Siapa yang tertinggal

Orang yang fasih dua bahasa bisa menyiasati semua ini. Yang paling dirugikan adalah orang yang paling nyaman dengan bahasa ibunya, dan mereka sering kali orang tua, yang juga menyimpan pengetahuan bertani paling panjang. Mereka mendapat jawaban lebih buruk, dan pengetahuan mereka tidak pernah masuk.

Ada lingkaran yang perlu disadari di sini. Bahasa yang jarang ditulis menghasilkan program yang kurang paham. Program yang kurang paham membuat orang berpindah ke bahasa Indonesia. Lalu bahasa itu semakin jarang ditulis.

```alur
judul: Lingkaran yang membuat bahasa semakin sepi
putar: lalu berulang
- pencil | Jarang ditulis | Sedikit bahan untuk dipelajari program
- smartphone | Program kurang paham | Jawabannya meleset atau terlalu umum
- languages | Orang berpindah bahasa | Pertanyaan diajukan dalam bahasa Indonesia saja
```

Lingkaran ini gambaran kami tentang apa yang bisa terjadi, dan belum hasil pengukuran. Bahasa daerah menghadapi banyak tekanan lain, seperti sekolah, perkawinan antardaerah, dan perantauan, yang sudah ada jauh sebelum AI.

## Yang bisa dilakukan tanpa menunggu mesin

Pekerjaan paling berguna mungkin tidak memerlukan AI. Kumpulkan kata.

Mulai dari satu tema, misalnya padi. Duduklah bersama tiga orang tua, dan tanyakan sebutan untuk setiap tahap dari benih sampai jerami. Tulis katanya, artinya, dan satu kalimat contoh. Rekam pengucapannya bila mereka mengizinkan. Dua puluh kata sudah menjadi kamus kecil yang bisa dipakai penyuluh baru, guru, dan cucu yang besar di kota.

Supaya tidak berhenti di laci, pakailah kamus itu dalam satu pekerjaan nyata. Tempelkan di balai kelompok tani, atau gunakan saat penyuluh berkunjung. Ketika petugas berkata "bulir mulai terisi" dan seorang bapak menyahut dengan kata setempat, tambahkan kata itu ke daftar. Perbedaan antardusun juga layak dicatat. Dua sebutan untuk hal yang sama tidak perlu dipilih salah satunya, cukup tulis siapa memakai yang mana.

Daftar yang sama bisa ditempelkan pada awal pertanyaan ketika Anda memakai AI. Program tidak menjadi fasih karenanya, tetapi ia tidak perlu lagi menebak lima kata yang paling penting.

Tanyakan juga izin bila kumpulan itu akan dibagikan. Ada pengetahuan yang dengan senang hati disebarkan, dan ada yang dianggap milik keluarga atau adat. Keduanya perlu dihormati. Bila kelak diserahkan kepada lembaga atau perusahaan, tanyakan untuk apa dipakai dan apakah nama kampungnya disebut.

Bagi pembuat layanan, urutannya sebaiknya dibalik dari kebiasaan. Uji dulu dengan penutur asli dalam ragam yang mereka pakai sehari-hari, baru umumkan bahasa yang didukung. "Mendukung bahasa Jawa" adalah janji yang terlalu pendek. Jawa yang mana, untuk pekerjaan apa, dan seberapa sering salah?

## Dua kata untuk satu daun

Cucu nenek tadi akhirnya mengetik dua kalimat. Yang pertama menjelaskan daun yang keriting karena kering. Yang kedua menjelaskan daun yang keriting karena dimakan sesuatu. Ia bertanya kepada neneknya yang mana, dan nenek itu menunjuk kalimat kedua tanpa ragu.

Bisa jadi mereka tidak perlu lagi mengirimnya. Setelah perbedaannya jelas, keduanya cukup pergi ke kebun, membalik daunnya, dan mencari siapa yang makan. Malamnya, dua kata itu ditulis di halaman pertama sebuah buku kosong.
