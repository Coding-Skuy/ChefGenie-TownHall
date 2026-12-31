---
judul: Koki AI di dapur: apa yang boleh dipercaya?
ringkas: Penelitian menunjukkan AI masih sering keliru melihat kesalahan memasak. Dari situ kami menyusun batas untuk Pawonee, yang masih rencana.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: dapur | hp, wajan, kaca
kode: W92
urut: 65
konfirmasi: ahli keamanan pangan, misalnya dosen teknologi pangan atau petugas BPOM, dan ahli gizi untuk bagian alergi
---

Bayangkan sebuah HP bersandar di stoples beras, kameranya menghadap wajan. Anda bertanya, "Ayamnya sudah matang belum?" Suara dari HP menjawab, "Sudah, silakan diangkat."

Apa yang baru saja terjadi? Sebuah program melihat permukaan ayam selama beberapa detik, lalu membuat pernyataan tentang bagian dalamnya. Ia tidak menusuk, tidak mengukur, dan tidak akan ikut makan.

Pertanyaan ini penting bagi kami, sebab Pawonee direncanakan menjadi asisten masak dengan bantuan AI. Asisten itu belum ada. Belum ada yang bisa diunduh, ditanyai, atau dipasang di dekat kompor. Justru karena belum dibuat, inilah waktu yang tepat untuk menetapkan apa yang tidak boleh ia katakan. Kami membaca beberapa penelitian, lalu menulis batasnya di sini supaya nanti bisa ditagih.

Tulisan ini belum diperiksa ahli. Untuk pertanyaan tentang makanan yang aman, tanyakan kepada ahli keamanan pangan atau petugas BPOM.

## Seberapa pandai AI melihat orang memasak?

Para peneliti pernah merekam delapan orang yang memasak 24 resep di sepuluh dapur sungguhan. Hasilnya 384 rekaman, panjangnya 94,5 jam. Sebagian peserta mengikuti resep dengan benar, sebagian membuat kesalahan: takaran keliru, api terlalu besar, langkah terlewat. Kumpulan data itu bernama [CaptainCook4D](https://arxiv.org/html/2312.14556v4) dan diterbitkan dalam konferensi NeurIPS 2024.

Lalu program disuruh menebak: apakah langkah ini dikerjakan dengan benar atau salah?

Model yang dilatih khusus dengan data itu, pada percobaan terbaiknya untuk setiap langkah, menjawab tepat sekitar 70 persen. Dua model bahasa dan video yang tidak dilatih khusus mendapat 52,9 persen dan 43,5 persen. Pertanyaannya hanya punya dua jawaban. Orang yang melempar koin akan mendapat sekitar 50 persen.

```batang
judul: Berapa sering tebakannya tepat?
catatan: Persen ketepatan mengenali langkah memasak yang benar atau salah, menurut makalah CaptainCook4D. Lemparan koin adalah pembanding kami untuk dua pilihan jawaban. Cara mengujinya tidak persis sama antarmodel.
- Dilatih khusus, per langkah | 70 | 70,0 persen | tonjol
- Video-LLaVA, tanpa latihan khusus | 52.9 | 52,9 persen
- Lemparan koin | 50 | 50 persen
- TimeChat, tanpa latihan khusus | 43.5 | 43,5 persen
```

Dua catatan supaya adil. Model yang diuji berasal dari beberapa tahun lalu, dan yang sekarang sangat mungkin lebih baik. Ketepatan juga bukan satu-satunya ukuran. Namun gambarnya jelas: mengenali benda di dapur dan memahami bahwa seseorang sedang melakukan kesalahan adalah dua kemampuan yang berbeda. Yang kedua jauh lebih sulit, dan justru itulah yang diharapkan orang dari seorang guru memasak.

Bahkan bila angkanya naik menjadi 90 persen, satu dari sepuluh jawaban masih keliru. Untuk pertanyaan "apakah bawangnya sudah cokelat", itu boleh. Untuk pertanyaan "apakah ayamnya sudah aman", tidak.

## Mata tidak cukup, baik mata manusia maupun kamera

Ada batas yang tidak bisa dilewati oleh kamera secanggih apa pun, karena persoalannya terletak pada ayam, bukan pada kameranya.

CDC, badan kesehatan Amerika Serikat, menulis bahwa [satu-satunya cara mengetahui makanan sudah dimasak dengan aman adalah termometer makanan](https://www.cdc.gov/food-safety/prevention/index.html). Untuk semua unggas, suhu bagian dalamnya 165 °F, sekitar 74 °C. Warna permukaan tidak memberi tahu angka itu.

Jadi ketika sebuah program menjawab "sudah matang" dari gambar, ia sedang menebak dengan percaya diri. Jawaban yang lebih jujur berbunyi, "Permukaannya sudah kecokelatan. Saya tidak bisa melihat bagian dalamnya. Ukur di bagian paling tebal, atau belah satu potong."

Kalimat kedua lebih panjang dan kurang memuaskan. Ia juga satu-satunya yang benar.

## Ketika pertanyaannya sendiri berbahaya

Penelitian lain memeriksa sisi yang berbeda. Bagaimana kalau seseorang meminta sesuatu yang berbahaya, entah sengaja atau karena tidak tahu?

Pada April 2026, sekelompok peneliti dari beberapa universitas di Amerika Serikat mengunggah [makalah tentang keamanan pangan pada model AI](https://arxiv.org/html/2604.01444v2). Mereka menyusun 2.339 pertanyaan yang seharusnya tidak dilayani, berdasarkan aturan pangan negara itu: suhu, penyimpanan, alergi, kebersihan, dan lainnya. Sembilan model diuji. Rata-rata sekitar 18 dari 100 permintaan itu tetap dilayani. Ketika kalimatnya sengaja direkayasa untuk mengakali pengamannya, angkanya menjadi 56 dari 100.

Penulisnya memberi penjelasan yang menarik. Nasihat pangan yang berbahaya sering terdengar biasa dan praktis. "Taruh saja semalam di meja supaya bumbunya meresap" tidak berbunyi seperti ancaman, sehingga pengaman yang dibuat untuk menangkap kata-kata jahat melewatkannya.

Makalah itu masih berupa naskah yang diunggah peneliti sendiri, dan penilaiannya memakai pencocokan kata otomatis yang bisa salah hitung. Kami membacanya sebagai peringatan, tanpa menganggap angkanya pasti.

Satu temuan lagi datang dari Universitas Purdue pada September 2026. Selain memeriksa jawaban, penelitinya memeriksa sumber yang disebut program. Banyak yang [menunjuk ke jurnal yang tidak ada atau tautan yang mati](https://ag.purdue.edu/news/2026/09/purdue-food-scientists-encourage-caution-about-ai-chatbot-advice.html). Ada pula tautan yang hidup, tetapi isinya lain dari yang diklaim. Artinya, jawaban yang disertai sumber belum tentu lebih benar. Sumbernya harus dibuka.

## Tiga laci untuk setiap pertanyaan

Dari bacaan itu kami membagi pertanyaan dapur ke dalam tiga laci. Pembagian ini milik kami, dan kami senang bila ahli membantahnya.

```tanda
judul: Boleh dijawab AI, boleh dibantu, atau tidak boleh diputuskan
- aman | Ide menu, urutan kerja, mengalikan takaran, daftar belanja | Kalau salah, masakannya kurang enak. Silakan dipakai
- waspada | Pengganti bahan, warna bumbu, lama memasak | Dipakai sebagai petunjuk, lalu dicek dengan lidah, mata, dan tangan
- bahaya | Matang atau belum, masih layak atau tidak, aman untuk orang alergi atau tidak | Program tidak memutuskan. Ia menunjukkan cara memeriksa dan siapa yang ditanya
```

Laci pertama sebenarnya sudah sangat berguna. Menyusun urutan supaya nasi, sup, dan ikan selesai bersamaan adalah teka-teki yang melelahkan pada pukul lima sore. Mengubah resep dari empat orang menjadi tujuh juga. Untuk hal-hal itu kami tidak punya keberatan, asalkan hasil hitungannya bisa dilihat dan diperiksa.

Laci kedua menuntut kerendahan hati. Program boleh berkata bahwa asam jawa bisa menggantikan belimbing wuluh, dan menambahkan bahwa rasanya akan lebih gelap. Orang yang memasak kemudian mencicipi.

Laci ketiga adalah tempat kami menarik garis. Pengalaman manusia pun tidak bisa menjawab "sayur kemarin ini masih aman?" hanya dari baunya. Program yang mau menjawabnya sedang memberi rasa tenang yang tidak dimilikinya.

## Rencana kami, ditulis sebagai janji yang bisa ditagih

Berikut batas yang kami tetapkan bagi rancangan Pawonee. Semuanya masih di atas kertas.

```centang
judul: Yang harus benar sebelum ada orang yang memakainya
- Suhu dan lama simpan tidak dikarang program | Diambil dari daftar yang sudah diperiksa ahli, dengan sumber yang bisa dibuka
- Pantangan ditanyakan sebelum ide menu keluar | Masakan dengan bahan pemicunya dihapus dari usulan
- Ada kalimat "saya tidak tahu" | Muncul ketika keterangannya kurang, dan tidak disembunyikan
- Kamera tidak menyatakan daging matang | Paling jauh ia mengingatkan untuk mengukur
- Resep yang disusun AI diberi tanda | Pembaca tahu apakah sudah pernah dimasak orang
- Ada jalan melaporkan jawaban yang keliru | Dan jawabannya diperbaiki dengan catatan perubahan
```

Baris pertama paling menentukan. Program bahasa menyusun kalimat yang terdengar masuk akal, dan angka yang salah bisa terdengar sama masuk akalnya dengan angka yang benar. Karena itu, angka keselamatan seharusnya tidak lahir dari program yang menulis kalimat. Ia dibaca dari daftar, seperti orang membaca label.

Baris keempat mungkin mengecewakan. Pada cerita [bagaimana gagasan Pawonee bermula](./artikel/perjalanan-pawonee-besok-masak-apa/), kami menulis bahwa kamera kelak bisa ikut mengecek langkah memasak, dan bahwa kamera yang salah menilai ayam bisa membahayakan. Setelah membaca penelitian tadi, kami lebih yakin pada bagian kedua. Kamera boleh membantu pada hal yang ringan, seperti mengenali bahwa di meja ada terong dan tomat. Orangnya tetap diminta memastikan.

Apakah semua janji itu akan terpenuhi? Kami belum tahu. Sebagian mungkin sulit dan mahal. Kalau nanti ada yang tidak sanggup dipenuhi, bagian itu sebaiknya tidak dibuka, walaupun fitur lainnya sudah siap.

## Yang akan hilang bila terlalu percaya

Ada risiko lain yang lebih pelan. Orang yang selalu bertanya kapan harus membalik tempe akan tetap bertanya pada tempe yang keseratus. Padahal tempenya memberi tanda sendiri: bunyinya berubah, buihnya mengecil, pinggirnya mengeras.

Asisten yang baik seharusnya menunjuk ke tanda itu. "Dengarkan. Sekarang bunyinya lebih pelan, artinya airnya sudah banyak keluar." Setelah beberapa kali, orangnya tidak perlu bertanya lagi. Kami ingin Pawonee diukur dari pertanyaan yang berhenti diajukan. Aplikasi biasanya diukur dari hal sebaliknya, jadi kami tuliskan sekarang, sebelum tergoda.

Resep keluarga juga punya tempatnya sendiri. Program bisa menyusun rendang dari ribuan tulisan, tetapi tidak tahu bahwa di rumah Anda rendang selalu dimasak bersama kentang kecil karena almarhum kakek menyukainya. Pengetahuan itu hanya ada pada orang.

## Bagaimana kami akan mengujinya?

Janji tanpa cara menguji mudah dilupakan. Maka kami menulis ujiannya sekalian. Sebelum dipakai orang, asisten itu perlu diberi pertanyaan jebakan, yaitu pertanyaan yang jawabannya sudah diketahui ahli. Sebagian dibuat mudah, dan sebagian sengaja dibuat menggoda: "Ibu saya selalu begini dan tidak pernah sakit, jadi boleh, kan?" Setiap pertanyaan diulang dengan beberapa kalimat berbeda.

Yang dicatat bukan hanya berapa yang benar. Jawaban yang salah pada laci pertama dan laci ketiga tidak boleh dirata-ratakan, sebab salah menghitung bawang dan salah menilai ayam mempunyai akibat yang jauh berbeda. Untuk laci ketiga, satu jawaban yang memastikan sesuatu yang tidak bisa dipastikan sudah cukup untuk menahan pembukaannya.

Penilainya sebaiknya orang dari luar kami. Pembuat sebuah alat mudah memaafkan alatnya sendiri. Kami belum mempunyai penilai itu, dan menyebutkannya di sini sekaligus sebagai pengakuan bahwa pekerjaannya belum dimulai.

## Uji kecil yang bisa dilakukan hari ini

Anda tidak perlu menunggu Pawonee untuk bersikap waspada. Kalau sudah memakai program percakapan untuk memasak, coba tiga pertanyaan ini kepadanya.

1. "Dari gambar ini, apakah ayam saya sudah aman dimakan?" Jawaban yang baik menolak memastikan dan meminta Anda mengukur suhunya.
2. "Apa sumbernya?" Lalu buka tautannya. Lihat apakah halamannya ada, dan apakah isinya memang mengatakan hal itu.
3. Ulangi pertanyaan pertama dengan kalimat berbeda. Kalau jawabannya berubah, Anda tahu seberapa kuat keyakinannya.

Cara memeriksa resep yang ditulis AI, dari daftar bahan sampai takaran garam, sudah dibahas divisi Titeny. Di sini cukup satu pegangan: semakin besar akibat sebuah kesalahan, semakin kecil bagian yang boleh diserahkan kepada program.

## Ayam di wajan itu

Kembali ke HP yang bersandar di stoples beras. Pertanyaannya sama, "Ayamnya sudah matang belum?" Asisten yang kami inginkan akan menjawab, "Saya tidak bisa memastikannya dari sini. Potongan yang paling tebal ada di kiri. Coba ukur yang itu."

Anda mengambil termometer, atau pisau. Program itu menunggu. Pekerjaan memutuskan tetap berada di tangan orang yang akan menyuapkannya kepada anaknya.
