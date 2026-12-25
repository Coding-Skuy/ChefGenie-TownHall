// Seluruh isi situs ada di sini. Sumber: VISI-MISI.md dan BRD 00 v1.0.1 tiap divisi.
// Jangan menulis hasil, testimoni, atau angka yang belum terjadi.
// aksen: latar lembut. warna: rona dari logo tim, dengan terang dan kepekatan yang sama di semua divisi.
export const divisi = {
  lumbung: {
    nama: 'Lumbung', repo: 'Lumbung-TownHall', kategori: 'Supply & Distribution',
    kartu: 'Hasil panen petani dikumpulkan, disortir, dan didistribusikan dengan lebih baik.',
    aksen: '#ddebd6',
    warna: { utama: '#2a4d34', tua: '#1d3725', terang: '#3b6a48', daun: '#78a985', emas: '#eabf62' },
    cta: 'Pahami jalur panennya',
    ajakan: ['Petani, dapur, atau pedagang?', 'Ceritakan panen yang Anda punya atau pasokan yang Anda butuhkan.'],
    judul: 'Panen petani kecil, sampai ke pembeli dengan harga terbuka',
    ringkas: 'Lumbung mengumpulkan hasil panen petani, menyortirnya, lalu mendistribusikannya.',
    cerita: 'Petani kecil sering menjual panen tanpa tahu harga yang wajar. Di sisi lain, dapur dan pedagang butuh pasokan yang mutunya jelas dan datang tepat waktu.',
    jawaban: [
      ['Petani tidak punya acuan harga', 'Harga acuan ditulis di papan harga mingguan yang bisa dilihat semua pihak.'],
      ['Mutu barang baru ketahuan setelah dibeli', 'Setiap panen disortir ke dalam grade sebelum dijual.'],
      ['Panen sedikit mahal diantar sendiri', 'Panen beberapa petani dikumpulkan, lalu diantar dalam satu perjalanan terjadwal.'],
    ],
    langkah: [['Kumpulkan', 'Panen dari petani mitra ditimbang dan dicatat.'], ['Sortir', 'Hasil panen dipilah menurut mutunya.'], ['Antar', 'Pesanan dikirim ke pembeli sesuai jadwal.']],
    pengguna: [['Petani', 'Menjual panen dengan acuan harga yang jelas.'], ['Dapur, pedagang, dan vendor', 'Mendapat pasokan tersortir sesuai jadwal.'], ['Tim gudang dan sopir', 'Bekerja dengan catatan yang mudah diperiksa.']],
    mulai: 'Kami menyiapkan tahap awal untuk tiga komoditas: cabai rawit merah, bawang merah, dan kangkung.',
  },
  titipo: {
    nama: 'TitipO', repo: 'TitipO-TownHall', kategori: 'Community Commerce',
    kartu: 'Titip belanja ke pedagang keliling pilihan, lalu terima di rumah.',
    aksen: '#d7ebe7',
    warna: { utama: '#144e49', tua: '#0d3835', terang: '#1a6b65', daun: '#61aba4', emas: '#eabf62' },
    cta: 'Lihat cara menitip',
    ajakan: ['Punya pedagang langganan?', 'Ceritakan cara Anda belanja harian. Masukan itu membantu kami merancang TitipO.'],
    judul: 'Titip belanja ke pedagang keliling langganan',
    ringkas: 'TitipO menghubungkan rumah tangga dengan pedagang keliling yang disukai dan dipercaya untuk titip belanja.',
    cerita: 'Banyak keluarga punya pedagang sayur langganan, tetapi tidak tahu barang yang dicari masih ada atau tidak. Pedagangnya juga berangkat tanpa tahu apa yang akan dibeli hari itu.',
    jawaban: [
      ['Barang yang dicari sudah habis', 'Titip daftar belanja malam sebelumnya supaya pedagang bisa menyiapkannya.'],
      ['Pedagang menebak-nebak isi dagangan', 'Pedagang menerima titipan yang pasti sebelum berangkat.'],
      ['Ragu belanja ke orang yang belum dikenal', 'Setiap pedagang diperiksa dulu, dan pembeli memilih sendiri langganannya.'],
    ],
    langkah: [['Pilih pedagang', 'Cari pedagang terpercaya di sekitar rumah.'], ['Titip belanjaan', 'Tulis yang dibutuhkan untuk besok.'], ['Terima di rumah', 'Belanjaan diantar pagi hari.']],
    pengguna: [['Ibu dan siapa pun yang memasak', 'Belanja tanpa harus meninggalkan rumah.'], ['Pedagang keliling', 'Berangkat dengan pesanan yang sudah pasti.'], ['Warung dan dapur rumahan', 'Ikut melayani tetangga di sekitarnya.']],
    mulai: 'Tahap awal kami siapkan bersama pedagang keliling di sekitar rumah pembeli, untuk sayur, bumbu, dan bahan dapur lain.',
  },
  pasaree: {
    nama: 'Pasaree', repo: 'Pasaree-TownHall', kategori: 'Marketplace & Commerce',
    kartu: 'Pembeli dan pedagang bertemu di pasar digital untuk produk lokal.',
    aksen: '#f8e0d4',
    warna: { utama: '#264760', tua: '#1a3346', terang: '#356285', daun: '#72a1c7', emas: '#eabf62' },
    cta: 'Lihat cara buka lapak',
    ajakan: ['Punya produk lokal?', 'Ceritakan apa yang Anda jual dan apa yang paling menyulitkan saat berjualan.'],
    judul: 'Pasar tradisional yang bisa dibuka dari rumah',
    ringkas: 'Pasaree adalah pasar digital untuk pedagang keliling, pedagang pasar tradisional, dan produsen lokal.',
    cerita: 'Banyak penjual kecil punya barang bagus, tetapi pembelinya hanya orang yang lewat. Pembeli pun sulit menemukan produk lokal yang mutu dan harganya jujur.',
    jawaban: [
      ['Pembeli hanya dari sekitar lapak', 'Penjual punya etalase digital yang bisa dilihat lebih banyak orang.'],
      ['Foto dan isi produk sering tidak sesuai', 'Lapak dan produk diperiksa sebelum tampil.'],
      ['Biaya tambahan muncul di akhir', 'Harga barang, ongkir, dan biaya layanan ditulis terpisah sejak awal.'],
    ],
    langkah: [['Buka lapak', 'Penjual mendaftar dan mengisi produknya.'], ['Diperiksa', 'Tim kurasi mengecek lapak dan produk.'], ['Dibeli dan diantar', 'Pembeli memesan, barang dikirim lewat Lumbung.']],
    pengguna: [['Pedagang keliling', 'Punya etalase selain rute hariannya.'], ['Pedagang pasar tradisional', 'Menjangkau pembeli di luar pasar.'], ['Produsen lokal', 'Menjual produknya langsung ke pembeli.']],
    mulai: 'Tahap awal kami siapkan bersama produsen lokal, lalu diperluas ke pedagang pasar dan pedagang keliling.',
  },
  pawonee: {
    nama: 'Pawonee', repo: 'Pawonee-TownHall', kategori: 'AI Cooking Assistant',
    kartu: 'Ide masakan dari bahan yang ada, untuk keluarga dan usaha kuliner kecil.',
    aksen: '#f8e2ca',
    warna: { utama: '#194a5a', tua: '#113541', terang: '#22677c', daun: '#64a6bd', emas: '#f0b070' },
    cta: 'Lihat cara memilih menu',
    ajakan: ['Masak apa hari ini?', 'Ceritakan masakan harian Anda dan bahan yang paling sering tersisa.'],
    judul: 'Bingung masak apa? Mulai dari bahan yang ada',
    ringkas: 'Pawonee adalah asisten memasak untuk keluarga dan pelaku usaha kuliner kecil.',
    cerita: 'Setiap hari orang yang memasak harus memutuskan menu dengan bahan, waktu, dan uang yang terbatas. Kalau idenya terlambat datang, bahannya belum tentu masih ada di pedagang. Bahan yang terlupa di dapur pun akhirnya terbuang.',
    jawaban: [
      ['Setiap hari bingung mau masak apa', 'Pawonee menyarankan masakan dari bahan yang sudah ada.'],
      ['Bahan keburu layu sebelum dimasak', 'Bahan yang harus segera dipakai didahulukan.'],
      ['Ada anggota keluarga yang alergi', 'Resep yang memuat pantangan tidak ditampilkan.'],
    ],
    langkah: [['Lihat bahan', 'Catat bahan yang ada di dapur.'], ['Pilih masakan', 'Dapatkan beberapa saran yang cocok.'], ['Masak', 'Ikuti takaran sesuai jumlah porsi.']],
    pengguna: [['Ibu dan juru masak keluarga', 'Memutuskan menu harian dengan lebih mudah.'], ['Penjual makanan kecil', 'Memilih menu yang hemat bahan.']],
    mulai: 'Tahap awal kami siapkan dengan 12 resep untuk porsi keluarga dan warung kecil. Resep untuk produksi lebih besar menyusul.',
  },
  pedaree: {
    nama: 'Pedaree', repo: 'Pedaree-TownHall', kategori: 'Smart Pantry',
    kartu: 'Kelola persediaan bahan makanan di dapur dengan lebih teratur.',
    aksen: '#e6e9d1',
    warna: { utama: '#3b4a27', tua: '#29351b', terang: '#516636', daun: '#8ea572', emas: '#eabf62' },
    cta: 'Lihat cara mencatat stok',
    ajakan: ['Bagaimana Anda mencatat isi dapur?', 'Ceritakan cara Anda sekarang, termasuk kalau belum pernah mencatatnya.'],
    judul: 'Tahu isi dapur sebelum bahan habis atau basi',
    ringkas: 'Pedaree membantu mengelola stok dapur rumah tangga, resto, dan usaha makanan.',
    cerita: 'Isi dapur mudah terlupa. Yang masih ada dibeli lagi, yang habis baru ketahuan saat memasak, dan yang di belakang rak lewat tanggalnya.',
    jawaban: [
      ['Baru sadar bahan habis saat mau masak', 'Ada pengingat ketika stok mulai menipis.'],
      ['Bahan lama tertinggal di belakang', 'Bahan yang paling cepat kedaluwarsa disarankan dipakai lebih dulu.'],
      ['Takaran dapur sulit dicatat', 'Satuan seperti ikat, siung, dan sendok makan bisa langsung dipakai.'],
    ],
    langkah: [['Catat', 'Masukkan bahan saat selesai belanja.'], ['Pakai', 'Kurangi stok setiap kali memasak.'], ['Diingatkan', 'Dapat kabar sebelum bahan habis atau basi.']],
    pengguna: [['Rumah tangga', 'Belanja seperlunya dan mengurangi bahan terbuang.'], ['Resto dan usaha makanan', 'Mengendalikan stok dan biaya bahan.']],
    mulai: 'Tahap awal kami siapkan untuk dapur rumah tangga. Fitur untuk dapur resto menyusul.',
  },
  titeny: {
    nama: 'Titeny', repo: 'Titeny-TownHall', kategori: 'AI Insight Platform',
    kartu: 'Wawasan harga dan tren pangan untuk keputusan yang lebih cerdas.',
    aksen: '#dce7f3',
    warna: { utama: '#344363', tua: '#243048', terang: '#485d88', daun: '#849bcb', emas: '#eabf62' },
    cta: 'Lihat cara membaca pola',
    ajakan: ['Punya data atau pertanyaan soal harga pangan?', 'Ceritakan keputusan apa yang paling sering harus Anda tebak.'],
    judul: 'Membaca pola pasar, agar keputusan tidak asal tebak',
    ringkas: 'Titeny mengubah data menjadi wawasan dan prediksi untuk dipakai lima divisi ChefGenie lainnya.',
    cerita: 'Kapan sebaiknya menjual? Berapa stok untuk besok? Pertanyaan ini muncul setiap hari, dan jawabannya masih sering mengandalkan perkiraan.',
    jawaban: [
      ['Harga pasar naik turun', 'Perkiraan harga membantu petani memilih waktu menjual.'],
      ['Stok kurang atau berlebih', 'Perkiraan permintaan membantu pedagang menyiapkan dagangan.'],
      ['Prediksi sulit dipercaya', 'Tingkat ketepatan setiap prediksi ikut ditampilkan.'],
    ],
    langkah: [['Kumpulkan', 'Data harga, panen, dan penjualan disatukan.'], ['Pelajari', 'Pola dicari dan hasilnya diperiksa.'], ['Sampaikan', 'Hasilnya disajikan dalam bahasa yang mudah dipahami.']],
    pengguna: [['Lima divisi ChefGenie', 'Mengambil keputusan berdasarkan data.'], ['Petani dan pedagang', 'Tahu kapan menjual dan berapa yang disiapkan.']],
    mulai: 'Tahap awal kami siapkan dengan data dari Lumbung, TitipO, dan Pasaree. Pawonee dan Pedaree menyusul.',
  },
}
export const alamat = (d) => `https://coding-skuy.github.io/${d.repo}/`
export const dokumen = (d) => `https://github.com/Coding-Skuy/${d.repo}`
// Satu-satunya saluran umum saat ini. Ganti di sini bila sudah ada WhatsApp atau formulir.
export const kontak = (d) => `${dokumen(d)}/issues/new`

// Urutan perjalanan pangan. Setelah Titeny, putaran kembali ke Lumbung.
export const perjalanan = [
  ['lumbung', 'Panen & Koleksi'],
  ['pasaree', 'Pasar Digital'],
  ['titipo', 'Titip & Antar'],
  ['pedaree', 'Manajemen Stok'],
  ['pawonee', 'Memasak'],
  ['titeny', 'Analitik & Prediksi'],
]

// Temuan masalah dari cerita pemilik proyek (24 Des 2026). Tampil di ChefGenie, Pawonee, dan TitipO.
// Baru pengamatan, jadi jangan menulis persentase atau hasil sebelum ada catatan lapangan.
export const temuan = {
  label: 'Temuan dari desa',
  judul: 'Tukang sayur sudah tiba, ide masaknya baru dicari',
  cerita: 'Di desa, banyak ibu yang rumahnya jauh dari pasar berbelanja pada pedagang sayur yang datang dengan motor, gerobak, atau pickup. Barangnya sudah diantar sampai dekat rumah. Yang sering terlambat adalah keputusan: besok masak apa?',
  waktu: [
    ['Sore', 'Ibu belum tahu besok mau masak apa.', 'Pawonee memberi beberapa ide masakan beserta perkiraan biayanya.'],
    ['Malam', 'Pedagang sering tidak mendapat kabar dari pelanggannya.', 'Bahan yang belum ada di rumah dititipkan ke pedagang langganan lewat TitipO.'],
    ['Subuh', 'Pedagang berbelanja sambil menebak apa yang akan dicari.', 'Pedagang berbelanja dengan daftar titipan di tangan.'],
    ['Pagi', 'Ide muncul di depan dagangan. Bahannya bisa ada, tinggal sedikit, atau sudah habis.', 'Bahan yang dititipkan datang, dan ibu sudah tahu akan memasak apa.'],
  ],
  ibu: [
    ['Sudah terbiasa memasak', 'Cukup diberi ide, karena cara memasaknya sudah di luar kepala.'],
    ['Baru belajar memasak', 'Perlu takaran, langkah yang runtut, dan tips agar tidak ragu di depan kompor.'],
  ],
  catatan: 'Temuan ini berasal dari pengamatan awal, belum dari survei. Gagasannya juga belum tersedia sebagai layanan dan masih perlu diuji bersama ibu rumah tangga dan pedagang.',
}

// Arah pengembangan: yang didahulukan dan gagasan sesudahnya. Semuanya rencana, belum tersedia.
export const arah = {
  pedaree: {
    judul: 'Dari catatan stok menuju uang dapur yang jelas',
    cerita: 'Stok dan uang belanja saling memengaruhi. Karena itu, kami ingin keduanya kelak terlihat di satu tempat.',
    awal: ['Stok dan daftar belanja', 'Bahan yang menipis masuk ke daftar belanja, dan Anda yang memutuskan membelinya.', ['Bahan yang perlu dipakai lebih dulu terlihat', 'Daftar belanja terisi dari stok', 'Tidak ada yang dipesan otomatis']],
    nanti: [
      ['Anggaran rumah', 'Melihat sisa anggaran dan ke mana uang dapur terpakai.'],
      ['Hitung modal jualan', 'Menghitung modal bahan per porsi sebelum menentukan harga.'],
      ['Kasir sederhana', 'Penjualan warung langsung mengurangi stok bahannya.'],
    ],
  },
  pasaree: {
    judul: 'Pasar yang nyaman untuk pembeli dan penjual',
    cerita: 'Kami ingin pembeli tahu ke mana uangnya pergi, dan penjual kecil bisa mengurus lapaknya dari satu layar.',
    awal: ['Bandingkan dan pesan', 'Harga, ongkos kirim, dan bagian petani terlihat sebelum memesan.', ['Rincian harga terbuka', 'Total terlihat sebelum membayar', 'Beberapa pilihan cara bayar']],
    nanti: [
      ['Jelajah pasar', 'Berjalan di peta pasar dan membuka lapak yang didekati.'],
      ['Lapak saya', 'Penjual menerima, menyiapkan, dan menyelesaikan pesanan.'],
      ['Alat dapur', 'Selain bahan pangan, ada peralatan masak dari penjual lokal.'],
    ],
  },
  titeny: {
    judul: 'Dari grafik menjadi kabar yang berguna',
    cerita: 'Tidak semua orang sempat membaca grafik. Kabar singkat pada waktu yang tepat sering lebih membantu.',
    awal: ['Harga dan perkiraannya', 'Satu grafik dengan pertimbangan berbeda untuk petani, pedagang, dan pembeli.', ['Harga beberapa hari terakhir', 'Perkiraan beserta tingkat melesetnya', 'Keputusan tetap di tangan Anda']],
    nanti: [
      ['Kabar harga', 'Diberi tahu saat harga bahan yang Anda pilih berubah.'],
      ['Bahan pengganti', 'Pilihan lain saat satu bahan sedang mahal atau langka.'],
      ['Ide menu jualan', 'Saran menu dari bahan yang sedang murah dan mudah didapat.'],
    ],
  },
  titipo: {
    judul: 'Satu aplikasi, pekerjaan keliling yang beragam',
    cerita: 'Kami membayangkan TitipO sebagai tempat orang yang bekerja berkeliling memilih layanannya sendiri. Semuanya dimulai dari pedagang yang paling dekat dengan dapur.',
    awal: ['Sayur, bumbu, dan bahan dapur', 'Pedagang keliling menerima titipan sayur, rempah, bumbu kemasan, dan kebutuhan dapur lainnya.', ['Pembeli memilih pedagang langganannya', 'Pedagang menentukan harganya sendiri', 'Harga terlihat sebelum pembeli menitip']],
    nanti: [
      ['Titip makanan', 'Memesan makanan dari warung sekitar, lalu diantar ke rumah.'],
      ['Antar jemput', 'Menentukan titik jemput dan tujuan, sekali jalan atau pulang pergi, dengan tarif yang mengikuti aturan yang berlaku.'],
      ['Pemandu wisata lokal', 'Ditemani warga yang mengenal daerahnya, termasuk pilihan pemandu perempuan.'],
    ],
    cara: ['Dua cara memesan yang ingin kami coba', [['Pesan cepat', 'Harga sudah pasti dan tanpa tawar-menawar, untuk yang sedang terburu-buru.'], ['Pilih sendiri', 'Bandingkan harga beberapa penyedia, lalu pilih atau sepakati harganya.']]],
  },
  pawonee: {
    judul: 'Dari asisten memasak menjadi ruang berbagi dapur',
    cerita: 'Ide masakan sering datang dari dapur orang lain. Karena itu, kami ingin Pawonee kelak menjadi tempat ibu-ibu saling berbagi masakan.',
    awal: ['Ide masak dari bahan yang ada', 'Pawonee membantu menjawab pertanyaan harian: besok masak apa?', ['Daftar menu dan resep', 'Takaran sesuai jumlah porsi', 'Bahan yang belum ada bisa dititip lewat TitipO']],
    nanti: [
      ['Tanya jawab dapur', 'Bertanya soal bahan pengganti atau cara memasak, dengan jawaban yang tetap perlu dicek sendiri.'],
      ['Panduan lewat kamera', 'AI membantu mengecek setiap langkah memasak bagi yang masih belajar.'],
      ['Cerita dapur', 'Membagikan foto masakan, resep, dan tips ke sesama ibu.'],
      ['Masak bareng', 'Tutorial dan siaran langsung, sambil bertanya di tempat.'],
      ['Peluang dari memasak', 'Menerima pekerjaan memasak harian, membantu hajatan, atau menjual resep.'],
    ],
  },
  lumbung: {
    judul: 'Lumbung ada di desa, dikelola warga desa',
    cerita: 'Kami tidak membayangkan satu gudang besar. Kami membayangkan banyak lumbung desa yang memakai aplikasi dan panduan mutu yang sama.',
    awal: ['Satu desa, satu lumbung sayur', 'Memakai tempat yang sudah ada untuk mengumpulkan panen dan memasok pedagang keliling.', ['Warga desa yang mengelola', 'Petani mendapat bukti timbang', 'Petani tetap bebas menjual ke pihak lain']],
    nanti: [
      ['Lumbung padi', 'Bekerja sama dengan penggilingan desa untuk mengolah beras, bekatul, dan sekam.'],
      ['Pendampingan bertani', 'Belajar memilih bibit, mengolah lahan, merawat tanaman, dan menghitung usaha tani.'],
      ['Jaringan antar-lumbung', 'Beberapa lumbung menawarkan hasilnya di Pasaree, dengan harga yang diterima petani ikut ditampilkan.'],
    ],
  },
}

// Halaman induk yang menyatukan keenam divisi.
export const induk = {
  nama: 'ChefGenie', repo: 'ChefGenie-TownHall', kategori: 'Ekosistem Pangan Indonesia', aksen: '#FAF5E9', warna: { utama: '#174b3d', tua: '#10372f', terang: '#1d6b4d', daun: '#8baa65', emas: '#eabf62' },
  judul: 'Pangan Lebih Adil, Hidup Lebih Sehat Bersama',
  ringkas: 'Menghubungkan petani, pedagang, dan keluarga melalui ekosistem pangan berbasis teknologi.',
  nilai: [['lumbung', 'Mendukung Petani Lokal'], ['jabat', 'Menjaga Keterjangkauan Harga Pangan'], ['daur', 'Mengurangi Limbah Pangan'], ['perisai', 'Teknologi untuk Masa Depan']],
  dampak: [['harga', 'Harga Lebih Transparan'], ['titipo', 'Distribusi Lebih Dekat'], ['pedaree', 'Stok Lebih Terpantau']],
  tanya: [
    ['Apakah layanannya sudah bisa dipakai?', ['Belum. Keenam layanan masih kami siapkan. Kami mulai dari TitipO, karena di sana ibu rumah tangga dan pedagang sayur keliling bertemu setiap hari. Layanan lain menyusul bertahap.']],
    ['Apakah saya harus memakai keenamnya?', ['Tidak. Setiap layanan dirancang untuk menyelesaikan masalahnya sendiri. Manfaatnya bertambah saat terhubung dengan yang lain.']],
    ['Bagaimana dampaknya akan diukur?', ['Belum ada angka yang bisa kami klaim. Setelah berjalan, inilah yang akan kami ukur:', ['Selisih harga yang tampil dan harga yang dibayar', 'Harga yang diterima petani dibandingkan dengan harga acuan', 'Muatan yang terisi di setiap perjalanan', 'Berat bahan yang terbuang di gudang dan dapur']]],
    ['Bagaimana cara ikut membangun?', ['Kami mencari petani, pedagang, keluarga yang memasak, dan mitra teknologi untuk menguji ide ini. Sampaikan lewat GitHub. Kiriman di sana bersifat publik dan memerlukan akun.']],
  ],
}
