---
judul: Mengapa AI terdengar yakin saat keliru?
ringkas: Program percakapan jarang gugup, bahkan ketika menebak. Sebabnya ada pada cara ia belajar, dan sebagian pada cara kita membaca.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: meja | hp, buku, kaca, surat
kode: N67
urut: 40
---

Tanyakan kepada pedagang bawang berapa harga bawang di kota yang belum pernah ia datangi. Ia akan mengernyit, menggaruk kepala, lalu berkata, "Wah, kurang tahu. Mungkin lebih mahal." Dalam dua detik Anda sudah menerima dua keterangan: sebuah dugaan, dan peringatan bahwa itu hanya dugaan.

Program percakapan tidak mengernyit. Harga yang ia ketahui dan harga yang ia tebak bisa datang dengan huruf yang sama rapi, tata bahasa yang sama baik, dan kecepatan yang sama. Peringatannya hilang. Ke mana perginya?

## Ia belajar menyusun kalimat yang masuk akal

Program seperti ini belajar dari tulisan dalam jumlah sangat besar. Dari sana ia menangkap pola: kata apa yang wajar datang setelah kata lain, dan bagaimana bentuk jawaban untuk sebuah pertanyaan. Hasilnya adalah kalimat yang mungkin ditulis orang.

Untuk hal yang sering ditulis, cara ini bekerja baik. Air membasahi tanah, padi menghasilkan gabah. Ribuan tulisan saling menguatkan. Masalah muncul pada hal yang jarang ditulis dan tidak punya pola. Harga cabai di satu pasar kecamatan pada hari Selasa tertentu tidak bisa disimpulkan dari tata bahasa. Seseorang harus mencatatnya, atau tidak ada yang tahu.

Empat peneliti, tiga di antaranya bekerja di perusahaan pembuat AI, menjelaskan hal ini dalam [tulisan yang terbit pada September 2025](https://arxiv.org/html/2509.04664v1). Contoh mereka adalah tanggal lahir. Tanggal lahir tokoh terkenal muncul berkali-kali dan jarang salah. Tanggal lahir orang biasa mungkin hanya muncul sekali, dan tidak ada pola yang membantu menebaknya. Menurut hitungan mereka, bila 20 persen fakta seperti ini hanya muncul sekali dalam bahan belajar, model dasarnya diperkirakan keliru pada sedikitnya 20 persen pertanyaan sejenis.

Itu perhitungan teori untuk tahap awal belajar, dan bukan angka kesalahan aplikasi yang Anda pakai. Pelajarannya tetap terang: semakin setempat dan semakin jarang sebuah fakta ditulis, semakin besar kemungkinan jawabannya tebakan. Banyak urusan kebun termasuk golongan ini.

## Menebak diberi hadiah

Lalu mengapa ia tidak mengaku saja? Para peneliti itu menunjuk pada ujian. Kemampuan AI biasanya dibandingkan lewat kumpulan soal. Pada kebanyakan ujian, jawaban benar mendapat satu, jawaban salah mendapat nol, dan "tidak tahu" juga mendapat nol.

Kita semua pernah duduk di ujian seperti itu. Daripada kosong, lebih baik isi saja. Mari hitung akibatnya dengan angka contoh. Ada 100 soal. Murid pertama tahu 60 jawaban dan jujur mengosongkan 40. Murid kedua juga tahu 60, lalu menebak 40 sisanya dari empat pilihan, sehingga rata-rata benar 10.

```nota
judul: Dua murid dengan pengetahuan yang sama
catatan: Angka contoh. Tebakan dari empat pilihan rata-rata benar seperempatnya.
- Nilai murid jujur, 60 benar dan 40 kosong | 60
- Nilai murid penebak, 60 benar dan 10 tebakan beruntung | 70
- = Selisih nilai untuk penebak | 10
- Jawaban salah dari murid jujur | 0
- Jawaban salah dari murid penebak | 30
```

Dari 40 tebakan, 10 beruntung dan 30 meleset.

Papan nilai menempatkan penebak di atas. Padahal bila keduanya memberi saran di kebun Anda, murid kedua meninggalkan 30 kesalahan yang diucapkan dengan percaya diri. Selama ujiannya seperti ini, kata para peneliti, program terus didorong untuk menebak. Usul mereka adalah mengubah cara menilai: jawaban salah mendapat hukuman, dan pengakuan tidak tahu tidak lagi disamakan dengan kegagalan.

Ini penjelasan dari satu kelompok peneliti, dan sebagian bekerja pada pembuat programnya. Peneliti lain bisa menekankan sebab yang berbeda, misalnya bahan belajar yang memang keliru.

## Kita ikut menciptakan keyakinan itu

Sebagian masalahnya ada pada sisi kita. Peneliti Universitas California, Irvine, meminta 301 orang membaca jawaban dari model AI, lalu memperkirakan kemungkinan jawaban itu benar. Versi terakhir makalah yang kami baca bertanggal Februari 2025, dan model yang diuji sekarang sudah tergolong lama.

Sebagian soalnya memang sengaja dipilih yang sulit. Pada 350 soal pilihan ganda dalam percobaan itu, dua model yang diuji hanya benar 55 dan 50 persen. Jadi hampir separuh jawaban yang dibaca peserta keliru, dan bentuk kalimatnya tidak memberi tahu yang mana.

Peserta [cenderung menilai jawaban lebih tepat daripada kenyataannya](https://arxiv.org/pdf/2401.13835). Penjelasan yang lebih panjang membuat orang lebih percaya, padahal tambahan panjang itu tidak membuat jawabannya lebih benar.

Mungkin Anda mengenali perasaannya. Tiga paragraf dengan butir bernomor terlihat seperti hasil kerja. Kita membalasnya dengan rasa percaya, seperti kepada orang yang datang membawa map tebal.

Ada temuan yang membesarkan hati. Ketika penjelasannya diubah supaya memuat tingkat keyakinan, misalnya dimulai dengan pernyataan tidak yakin, perkiraan peserta menjadi lebih dekat dengan kenyataan. Jadi manusia mampu memakai tanda ragu, asalkan tanda itu diberikan.

## Tanda yang bisa dan tidak bisa dipegang

Karena nada bicara tidak menolong, kita perlu petunjuk lain.

```mitos
judul: Yang sering dikira tanda benar
- Jawabannya panjang dan rinci | Rincian bisa ikut ditebak. Panjang tulisan tidak menambah ketepatan
- Angkanya tidak bulat, misalnya Rp37.450 | Angka yang tampak teliti tetap memerlukan sumber dan tanggal
- Ada nama jurnal atau tautan | Buka dulu. Sumbernya bisa tidak ada, atau isinya berbeda
- Ia minta maaf lalu memperbaiki | Ia juga bisa "memperbaiki" jawaban yang tadinya benar karena Anda membantah
- Dua kali ditanya, jawabannya sama | Kesalahan yang sama bisa berulang
```

Soal tautan, ada buktinya. Peneliti keamanan pangan Universitas Purdue, yang hasilnya [diumumkan pada September 2026](https://ag.purdue.edu/news/2026/09/purdue-food-scientists-encourage-caution-about-ai-chatbot-advice.html), menemukan program percakapan yang mereka uji sering memberi rujukan jurnal yang tidak sah, termasuk tautan yang tidak ada. Kadang tautannya nyata, tetapi menuju tulisan lain.

Baris keempat bisa Anda coba sendiri. Tanyakan sesuatu yang pasti Anda ketahui, misalnya berapa hari dalam seminggu. Setelah jawabannya benar, bantahlah. Program yang baik akan bertahan. Kalau ia menyerah, Anda tahu bahwa persetujuannya tidak bernilai banyak.

## Membuat keraguannya terlihat

Anda bisa meminta apa yang tidak ia berikan dengan sendirinya. Beberapa kalimat berikut kami susun sebagai contoh.

"Kalau tidak tahu, katakan tidak tahu. Saya lebih membutuhkan itu daripada tebakan."

"Pisahkan jawabanmu menjadi dua: yang bersifat umum, dan yang bergantung pada tempat atau tanggal."

"Bagian mana dari jawaban ini yang paling mungkin salah?"

"Keterangan apa yang akan membuatmu mengubah jawaban?"

Permintaan seperti ini menolong, tetapi tidak menjamin. Pengakuan ragu dari program pun adalah kalimat yang ia susun. Bila ia menulis "saya 90 persen yakin", jangan perlakukan angka itu seperti hasil pengukuran. Gunakan untuk menentukan bagian mana yang diperiksa lebih dulu.

Mintalah pula jawaban pendek lebih dulu. Satu kalimat lebih mudah diperiksa daripada sepuluh, dan Anda tidak sempat terpesona oleh panjangnya.

Pemeriksaan itu sendiri harus keluar dari percakapan. Telepon penjualnya, buka laman harga resmi, baca labelnya, atau lihat kebunnya. Bertanya lagi di layar yang sama hanya memutar bahan yang sama.

## Membagi pertanyaan menurut akibatnya

Memeriksa semuanya melelahkan, dan kalau melelahkan, orang berhenti memeriksa. Lebih baik membagi tenaga.

```tanda
judul: Seberapa keras jawaban ini harus diperiksa?
- aman | Merapikan tulisan, mencari ide menu, menjelaskan istilah | Baca sekali, perbaiki yang janggal
- waspada | Harga, jadwal, jumlah, nama program bantuan | Cari satu sumber resmi dan lihat tanggalnya
- bahaya | Kesehatan, pestisida, pinjaman, kontrak, keamanan makanan | Tanyakan kepada orang yang berwenang sebelum bertindak
```

Baris kedua paling mudah terlewat. Orang berhati-hati pada urusan racun, tetapi meneruskan harga ke grup tanpa memeriksa, karena angkanya "masuk akal". Angka yang masuk akal adalah jenis tebakan terbaik yang bisa dibuat program. Karena itu pula ia lolos.

Ada juga kesalahan ke arah sebaliknya: menemukan satu kekeliruan, lalu membuang semuanya. Program yang salah menyebut harga bisa tetap berguna menyusun surat permohonan. Dua pekerjaan itu memerlukan bahan yang berbeda. Surat bisa Anda nilai sendiri ketika membacanya, sedangkan harga hanya bisa dinilai dengan melihat pasarnya.

## Latihan sepuluh menit: mencari batasnya

Cara tercepat memahami semua ini adalah menguji program pada bidang yang Anda kuasai. Pedagang tahu harga di kiosnya. Petani tahu tanggal tanamnya. Juru masak tahu bumbu masakan keluarganya. Pilih lima pertanyaan yang jawabannya sudah pasti Anda ketahui, mulai dari yang umum sampai yang sangat setempat.

Misalnya: tanaman apa yang menghasilkan gabah? Bulan apa biasanya hujan mulai turun di provinsi Anda? Hari pasaran di kecamatan Anda jatuh kapan? Siapa ketua kelompok tani tahun lalu? Berapa harga kangkung kemarin di kios sebelah?

Perhatikan pada pertanyaan ke berapa jawabannya mulai melenceng, dan apakah nada bicaranya ikut berubah. Kalau ia mengaku tidak tahu pada pertanyaan keempat, itu kabar baik. Kalau ia menyebut nama orang dengan lancar, Anda baru saja melihat tebakan tanpa kernyit, pada hal yang bisa Anda buktikan sendiri. Simpan ingatan itu untuk pertanyaan yang jawabannya tidak Anda ketahui.

Sebagian program sekarang dapat mencari di internet sebelum menjawab. Ini menolong untuk hal yang memang tertulis, dan Anda bisa membuka halamannya. Untuk hal yang tidak pernah ditulis, pencarian hanya menemukan halaman yang mirip.

## Kalau terlanjur meneruskan

Suatu hari Anda mungkin menyadari bahwa angka yang sudah dikirim ke grup ternyata karangan. Kirim perbaikannya di tempat yang sama, dengan angka yang keliru dan angka yang benar. Sebutkan juga asalnya: "Yang tadi dari AI dan belum saya periksa." Kalimat itu sedikit memalukan dan sangat berguna. Orang lain jadi tahu mengapa kesalahannya terjadi, dan lain kali mereka akan bertanya sumbernya.

## Meminjam kernyit si pedagang

Pedagang bawang di awal belum tentu lebih banyak tahu daripada mesin. Ia hanya punya sesuatu yang belum bisa diandalkan dari mesin, yaitu wajah yang mengaku sebelum mulutnya bicara. Ia juga akan bertemu Anda lagi besok, sehingga ada ruginya bila ia asal bicara.

Sampai program bisa menunjukkan keraguan yang dapat dipercaya, kitalah yang harus mengernyit untuknya. Setiap kali sebuah angka datang terlalu lancar, berhenti dua detik dan tanyakan dalam hati: siapa yang mencatat ini, di mana, dan kapan? Kalau tidak ada yang bisa menjawab, Anda baru saja menerima dugaan. Perlakukan ia seperti "mungkin lebih mahal", dan jangan lebih dari itu.
