// Seluruh isi situs ada di sini. Sumber: VISI-MISI.md dan BRD 00 v1.0.1 tiap divisi.
// Jangan menulis hasil, testimoni, atau angka yang belum terjadi.
export const divisi = {
  lumbung: {
    nama: 'Lumbung', repo: 'Lumbung-TownHall', kategori: 'Supply & Distribution',
    aksen: '#DCEACD',
    cta: 'Pahami jalur panennya', untuk: 'Untuk petani dan dapur',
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
    aksen: '#D8ECE3',
    cta: 'Lihat cara menitip', untuk: 'Untuk keluarga dan pedagang keliling',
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
    mulai: 'Tahap awal kami siapkan dengan barang dari Lumbung dan pedagang di sekitar rumah pembeli.',
  },
  pasaree: {
    nama: 'Pasaree', repo: 'Pasaree-TownHall', kategori: 'Marketplace & Commerce',
    aksen: '#F5DED0',
    cta: 'Lihat cara buka lapak', untuk: 'Untuk penjual kecil dan produsen lokal',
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
    aksen: '#F8E2C9',
    cta: 'Lihat cara memilih menu', untuk: 'Untuk yang memasak setiap hari',
    ajakan: ['Masak apa hari ini?', 'Ceritakan masakan harian Anda dan bahan yang paling sering tersisa.'],
    judul: 'Bingung masak apa? Mulai dari bahan yang ada',
    ringkas: 'Pawonee adalah asisten memasak untuk keluarga dan pelaku usaha kuliner kecil.',
    cerita: 'Setiap hari orang yang memasak harus memutuskan menu dengan bahan, waktu, dan uang yang terbatas. Bahan yang terlupa akhirnya terbuang.',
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
    aksen: '#E8E8D8',
    cta: 'Lihat cara mencatat stok', untuk: 'Untuk dapur rumah dan usaha makanan',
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
    aksen: '#F2E8BF',
    cta: 'Lihat cara membaca pola', untuk: 'Untuk pengambil keputusan di rantai pangan',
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
  ['lumbung', 'Panen dan pengumpulan', 'Hasil panen dikumpulkan, disortir, dan didistribusikan.'],
  ['pasaree', 'Pasar digital', 'Produk ditawarkan kepada pembeli lewat etalase digital.'],
  ['titipo', 'Titip dan antar', 'Pesanan keluarga dihubungkan dengan pedagang keliling.'],
  ['pedaree', 'Stok dapur', 'Persediaan bahan dicatat dan dipantau.'],
  ['pawonee', 'Memasak', 'Bahan yang ada dipakai untuk masakan sehari-hari.'],
  ['titeny', 'Data dan wawasan', 'Harga dan aktivitas pangan menjadi bekal keputusan berikutnya.'],
]

// Halaman induk yang menyatukan keenam divisi.
export const induk = {
  nama: 'ChefGenie', repo: 'ChefGenie-TownHall', kategori: 'Ekosistem pangan Indonesia', aksen: '#FAF5E9',
  judul: 'Satu ekosistem pangan, dari petani sampai meja makan',
  ringkas: 'ChefGenie menghubungkan petani, pedagang, dan dapur keluarga lewat enam layanan yang saling meneruskan.',
  cerita: 'Petani ingin harga yang adil. Keluarga ingin harga yang stabil. Di antara keduanya, masih banyak bahan makanan yang terbuang.',
  nilai: [
    ['adil', 'Pangan yang adil', 'Harga acuan terbuka, sehingga petani dan pembeli melihat angka yang sama.'],
    ['hemat', 'Lebih sedikit terbuang', 'Panen disortir dan stok dapur dipantau supaya bahan terpakai pada waktunya.'],
    ['lokal', 'Berpihak ke usaha lokal', 'Pedagang keliling, pasar tradisional, dan produsen kecil tetap menjadi pelaku utama.'],
    ['inklusif', 'Teknologi untuk semua', 'AI bekerja dengan bahasa, takaran, dan kebiasaan yang sudah akrab di dapur kita.'],
  ],
  dampak: [
    ['Ekonomi petani', 'Petani menerima bagian harga yang adil.', 'Harga yang diterima petani dibandingkan dengan harga acuan'],
    ['Efisiensi distribusi', 'Panen kecil diantar bersama dalam satu perjalanan.', 'Muatan yang terisi di setiap perjalanan'],
    ['Transparansi harga', 'Harga yang tampil sama dengan harga yang dibayar.', 'Selisih harga tampil dan harga bayar'],
    ['Pengurangan limbah', 'Bahan yang layak dimakan sampai ke piring.', 'Berat bahan yang terbuang di gudang dan dapur'],
  ],
  mitra: [
    ['Petani dan kelompok tani', 'Bawa hasil panen dan pengalaman lapangan.', 'lumbung'],
    ['Pedagang dan produsen lokal', 'Bantu kami memahami cara berjualan yang sebenarnya.', 'pasaree'],
    ['Keluarga dan usaha kuliner', 'Ceritakan masalah belanja, stok, dan memasak setiap hari.', 'pawonee'],
    ['Mitra data dan teknologi', 'Bantu membuat prediksi pangan yang bisa dipercaya.', 'titeny'],
  ],
}
