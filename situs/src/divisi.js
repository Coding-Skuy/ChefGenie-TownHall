// Seluruh isi situs ada di sini. Sumber: VISI-MISI.md dan BRD 00 v1.0.1 tiap divisi.
// Jangan menulis hasil, testimoni, atau angka yang belum terjadi.
export const divisi = {
  lumbung: {
    nama: 'Lumbung', repo: 'Lumbung-TownHall', kategori: 'Supply & Distribution',
    warna: { utama: '#2E7D32', gelap: '#1B4D1F', aksen: '#F9A825', muda: '#E3F0DC' },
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
    warna: { utama: '#0E7C5A', gelap: '#084936', aksen: '#F5A524', muda: '#DCF0E7' },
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
    warna: { utama: '#B04A31', gelap: '#6B2919', aksen: '#E0A100', muda: '#F8E6DC' },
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
    warna: { utama: '#C2470A', gelap: '#6E2A08', aksen: '#2F9E44', muda: '#FFE9D6' },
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
    warna: { utama: '#1A7F37', gelap: '#1F2328', aksen: '#D99A1C', muda: '#EDF0E6' },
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
    warna: { utama: '#946600', gelap: '#4A3300', aksen: '#1B7A3D', muda: '#F6EBCB' },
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

// Halaman induk yang menyatukan keenam divisi.
export const induk = {
  nama: 'ChefGenie', repo: 'ChefGenie-TownHall', kategori: 'Dari kebun sampai dapur',
  warna: { utama: '#1F5F7D', gelap: '#17384A', aksen: '#E9A23B', muda: '#DCEBF1' },
  judul: 'Enam usaha untuk pangan yang lebih adil dan tidak terbuang',
  ringkas: 'ChefGenie menyatukan enam usaha yang membantu petani, pedagang, dan dapur keluarga.',
  cerita: 'Petani ingin harga yang adil. Keluarga ingin harga yang stabil. Di antara keduanya, masih banyak bahan makanan yang terbuang. Satu usaha saja tidak cukup untuk menyelesaikan semuanya.',
  // Perjalanan satu bahan melewati keenam divisi.
  perjalanan: [
    ['lumbung', 'Dipanen dan disortir', 'Kangkung dari petani dikumpulkan, dipilah, lalu diantar.'],
    ['pasaree', 'Dijual di pasar digital', 'Penjual kecil menawarkannya ke lebih banyak pembeli.'],
    ['titipo', 'Dititip ke langganan', 'Keluarga bisa menitipnya ke pedagang keliling yang dipercaya.'],
    ['pedaree', 'Dicatat di dapur', 'Ada pengingat sebelum kangkungnya layu.'],
    ['pawonee', 'Dimasak', 'Ada saran masakan dari bahan yang tersedia.'],
    ['titeny', 'Menjadi pelajaran', 'Data harga dan penjualan membantu keputusan berikutnya.'],
  ],
}
