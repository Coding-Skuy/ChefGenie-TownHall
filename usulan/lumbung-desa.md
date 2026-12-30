# Usulan: Lumbung sebagai jaringan gudang desa

> Status: draf usulan, 2026-12-24. Belum menggantikan dokumen Lumbung v1.0.0 atau v1.0.1.

## Keputusan pemilik proyek

Gudang berada di masing-masing desa. Warga desa yang bergabung mengelolanya dengan aplikasi Lumbung.

## Apa yang berubah

| | Dokumen sekarang | Usulan |
|---|---|---|
| Gudang | Satu gudang milik Lumbung | Gudang atau penggilingan yang sudah ada di desa |
| Pengelola | Tim yang digaji Lumbung | Warga desa yang bergabung |
| Biaya tetap | Rp18.000.000 per bulan per gudang | Tidak ada sewa dan gaji gudang dari ChefGenie |
| Penghasilan ChefGenie | Seluruh fee logistik | Sebagian fee, dibagi dengan pengelola |
| Jangkauan | Radius 25 km dari satu gudang | Tiap desa melayani wilayahnya, lalu saling memasok |

## Siapa melakukan apa

| Pihak | Tugas | Yang didapat |
|---|---|---|
| Petani | Mengabarkan rencana panen, membawa hasil | Harga terbuka dan catatan timbang |
| Pengelola lumbung desa | Menimbang, menyortir, menyimpan, mencatat | Bagian fee per kg |
| Pengantar | Mengantar ke pedagang atau pembeli | Ongkos antar |
| ChefGenie | Aplikasi, standar mutu, pelatihan, menghubungkan pembeli | Bagian fee per kg |

## Dua jenis lumbung

- **Lumbung sayur.** Titik kumpul yang teduh, timbangan, dan keranjang. Barang keluar pada hari yang sama. Didahulukan karena langsung memasok TitipO.
- **Lumbung padi.** Bekerja sama dengan penggilingan yang sudah ada. Hasilnya beras, bekatul, dan sekam. Menyusul setelah lumbung sayur berjalan.

## Simulasi bagi hasil

Semua pembagian di bawah adalah **asumsi untuk dibahas**, bukan tarif. Dasarnya fee zona dekat Rp1.500 per kg di v1.0.0, dibagi: pengantar Rp500, pengelola Rp600, ChefGenie Rp400. Sebulan dihitung 30 hari.

| Volume per desa | Fee per bulan | Pengantar | Pengelola | ChefGenie |
|---|---|---|---|---|
| 40 kg per hari | Rp1.800.000 | Rp600.000 | Rp720.000 | Rp480.000 |
| 100 kg per hari | Rp4.500.000 | Rp1.500.000 | Rp1.800.000 | Rp1.200.000 |
| 200 kg per hari | Rp9.000.000 | Rp3.000.000 | Rp3.600.000 | Rp2.400.000 |

- Pada 40 kg per hari, bagian pengelola hanya cocok sebagai penghasilan tambahan.
- Bila biaya tim pusat ChefGenie Rp18.000.000 per bulan (angka contoh), dibutuhkan 45.000 kg per bulan, setara 15 desa dengan 100 kg per hari. Model ini lebih ringan untuk memulai, tetapi butuh banyak desa untuk menghidupi pusat.
- Belum termasuk barang susut, kemasan, dan pajak.

## Aturan dasar

1. Petani bebas menjual ke pihak lain. Pinjaman, bila ada, tidak boleh mewajibkan panen dijual ke lumbung.
2. Lumbung bersaing di Pasaree lewat mutu, ketepatan, dan biaya layanan. Harga yang diterima petani selalu ditampilkan.
3. Timbangan diperiksa berkala. Petani mendapat bukti timbang setiap kali menyetor.
4. Tiap setoran punya nomor lot, sehingga barang bermasalah bisa ditelusuri.
5. Lumbung melihat jumlah permintaan, bukan data belanja pribadi pembeli.
6. Pengelola tidak menetapkan harga sendirian. Acuannya papan harga terbuka.

## Risiko

| Risiko | Pencegahan awal |
|---|---|
| Pengelola menjadi tengkulak baru | Harga dan bukti timbang terbuka, petani bebas keluar |
| Mutu berbeda antar-desa | Satu panduan sortir dengan foto, pemeriksaan contoh |
| Barang hilang atau susut tanpa kejelasan | Catat timbang masuk dan keluar, sepakati siapa menanggung |
| Volume terlalu kecil | Mulai tanpa bangunan baru, buka hanya pada hari ada pesanan |
| Berebut peran dengan koperasi atau BUMDes | Ajak bicara lebih dulu, tawarkan menjadi pengelola |

## Uji coba

Satu desa, satu lumbung sayur, tiga komoditas, memasok pedagang yang ikut uji coba TitipO. Lamanya empat minggu setelah titipan TitipO berjalan. Jangan membangun atau menyewa gudang.

Lanjut ke desa kedua bila: petani mau menyetor lagi, selisih timbang masuk dan keluar bisa dijelaskan, dan pengelola merasa bagiannya sepadan. Ambang angkanya ditetapkan bersama sebelum uji coba.

## Belum diputuskan

- Siapa pengelola pertama: penggilingan, kelompok tani, BUMDes, atau koperasi desa.
- Apakah lumbung membeli panen atau hanya menitipjualkannya, dan siapa menanggung sisa barang.
- Pembagian fee yang sebenarnya.
- Izin yang dibutuhkan, termasuk Tanda Daftar Gudang. Perlu ditanyakan ke dinas perdagangan setempat.

## Bila disetujui, yang ikut diubah

- Lumbung: ikhtisar bisnis, model fee, dan titik impas.
- Roadmap: urutan peluncuran menjadi TitipO dan Pawonee lebih dulu.
- Situs: jawaban "Kami mulai dari Lumbung" di tanya jawab ChefGenie.
