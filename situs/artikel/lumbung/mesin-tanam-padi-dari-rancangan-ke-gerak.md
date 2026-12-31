---
judul: Mesin tanam padi yang bisa dibongkar: dari rancangan ke gerak
ringkas: Prototipe mesin tanam dua baris yang didorong tangan. Lihat geraknya, hitungannya, dan apa saja yang masih harus dibuktikan di sawah.
kategori: Wawasan
tanggal: 2026-12-31
ilustrasi: sawah | padi, bibit, petani
kode: L94
urut: 0
sorot: mesin-tanam-padi | melaju
konfirmasi: perekayasa alat pertanian dan penyuluh pertanian
---
Bayangkan pematang selebar badan. Di ujungnya ada petak yang sudah dilumpurkan dan siap ditanami. Mesin tanam besar tidak bisa lewat, orang yang biasa menanam sedang bekerja di sawah lain, sementara bibit di persemaian terus menua.

Rancangan mesin ini dimulai dari keadaan seperti itu. Pertanyaannya sederhana: bisakah mesin tanam padi dibuat cukup ringan untuk dipikul per bagian, cukup sederhana untuk dibuat di bengkel las, dan tetap lebih cepat daripada tangan?

Silakan putar peraganya. Ketuk gambar untuk menjeda, geser untuk mundur, atau pilih adegannya.

```peraga
judul: Mesin Tanam Padi v1, dari modul ke gerak
peraga: mesin-tanam-padi
catatan: Animasi dari gambar rancangan. Ini bukan rekaman mesin sungguhan.
- 2 baris | ditanam sekali jalan
- 5 modul | dibawa terpisah, dirakit di pinggir sawah
- Tanpa motor | tenaganya dari roda yang didorong
```

Satu hal perlu jelas sejak awal. Sampai tulisan ini dibuat, yang ada baru dokumen rancangan dan peraga bergerak. Belum ada hasil uji di sawah. Semua target di bawah adalah sasaran, dan tulisan ini belum diperiksa ahli. Perekayasa alat pertanian dan penyuluh adalah orang yang tepat untuk mengoreksinya.

## Apa yang sebenarnya dikerjakan mesin ini?

Mesin ini semi-otomatis. Anda tetap berjalan, mendorong, dan mengarahkannya. Yang dikerjakan mesin hanya tiga gerakan berulang: mengambil bibit, menancapkannya, lalu menggeser bak bibit supaya ambilan berikutnya tidak kosong.

Ketiganya digerakkan oleh putaran roda. Akibatnya, jarak tanam mengikuti jarak yang ditempuh mesin. Bila Anda berjalan lebih pelan, lengan penanam ikut melambat. Bila Anda berhenti, lengan juga berhenti.

```peraga
judul: Dua baris tertanam selagi mesin didorong
peraga: mesin-tanam-padi
adegan: melaju
- Lengan | menancapkan satu rumpun tiap satu putaran engkol
- Roda | mencengkeram lumpur dan memutar semua bagian lain
```

## Lima modul, supaya bisa dipikul

Bagian yang dilepas hanya sambungan antar modul. Isi modul yang perlu disetel teliti, seperti lengan dan gir, tetap terpasang di tempatnya. Sambungannya memakai pin dan klip, sehingga tidak perlu kunci pas di lapangan.

```peraga
judul: Urutan modul menjadi satu mesin
peraga: mesin-tanam-padi
adegan: rakit
- A | Pelampung dan rangka bawah, target 8 kg
- B | Dua roda bersirip, target 2 x 4 kg
- C | Lengan penanam, target 6 kg
- D | Bak bibit miring dan penggesernya, target 6 kg
- E | Rantai, gir, dan gagang, target 6 kg
```

Jumlah target itu 34 kg, masih di bawah batas 40 kg yang ditetapkan untuk seluruh mesin. Sisa 6 kg terdengar longgar, tetapi pin, pelindung rantai, cat, dan lumpur yang menempel juga punya berat. Menimbang tiap modul sejak contoh pertama lebih aman daripada berharap hasil akhirnya ringan.

Target rakitnya kurang dari 15 menit oleh satu orang. Ini juga belum diuji. Memasang pin di meja bengkel jelas berbeda dengan memasangnya di pematang dengan tangan berlumpur.

## Lengan penanam, bagian yang paling sulit

Lengan ini harus meniru gerak tangan: turun hampir tegak, melepas bibit, lalu naik tanpa menarik bibit itu lagi. Rancangannya memakai empat batang yang saling terhubung. Ketika engkol berputar, ujung garpu menggambar lintasan lonjong.

```peraga
judul: Lintasan ujung garpu dalam satu putaran
peraga: mesin-tanam-padi
adegan: lengan
catatan: Garis hijau adalah jalan yang dilalui ujung garpu.
- 213 mm | langkah naik turun
- 30 mm | dalamnya masuk ke tanah
- 5 mm | geseran garpu selama berada di dalam tanah
```

Kami menghitung ulang geraknya dari panjang tiap batang, dan ketiga angka itu cocok. Angka terakhir yang paling menarik. Selama garpu berada di dalam tanah, mesin sudah maju sekitar 4 cm. Garpu bergerak mundur hampir sama jauhnya, sehingga terhadap tanah ia hanya bergeser sekitar 5 mm. Karena itulah bibit tidak terseret, setidaknya di atas kertas.

Lumpur sungguhan tidak serapi hitungan. Lumpur bisa menempel di garpu, akar bibit bisa saling mengait, dan tanah yang terlalu cair bisa membuat rumpun rebah.

## Mengapa jarak tanamnya belum tentu 15 cm?

Roda berdiameter 500 mm memutar rantai dan dua pasang gir. Dengan susunan yang dipilih, satu putaran roda menghasilkan sekitar 9,4 kali tanam.

```peraga
judul: Dari putaran roda ke putaran engkol
peraga: mesin-tanam-padi
adegan: roda
- 44T ke 14T | rantai dari roda ke poros antara
- 45T ke 15T | gir yang membalik arah putar ke engkol
```

Di sini kami menemukan hal yang perlu dicek. Bila roda 500 mm menggelinding penuh di permukaan, jarak tanamnya sekitar 16,7 cm. Angka 15 cm di rancangan baru tercapai bila diameter efektifnya sekitar 450 mm, misalnya karena roda sedikit terbenam.

```ubah
judul: Jarak tanam menurut gir yang dipasang
kiri: Diameter efektif 450 mm
kanan: Diameter penuh 500 mm
catatan: Hitungan tanpa roda selip. Bila roda terseret, jaraknya lebih panjang daripada angka ini.
- Gir 12T | 12,9 cm | 14,3 cm
- Gir 14T | 15,0 cm | 16,7 cm
- Gir 16T | 17,1 cm | 19,0 cm
- Gir 18T | 19,3 cm | 21,4 cm
```

Pada mesin yang didorong, roda bisa ikut terseret tanpa berputar. Bibit tidak tertanam selama roda diam, sehingga jaraknya memanjang dan makin jauh dari 15 cm. Pada versi bermotor nanti, masalahnya bisa terbalik: roda berputar di tempat dan jarak memendek. Cara mengeceknya sederhana saja: dorong mesin di lumpur sepanjang 10 meter, hitung putaran rodanya, lalu ukur jarak antar rumpun.

Jarak antar barisnya 30 cm. Pada jarak 30 x 15 cm ada sekitar 222.000 rumpun per hektare. Sebagai pembanding, penelitian Asis dan rekan di Aceh Besar yang terbit pada 2021 memakai [tegel 25 x 25 cm dengan 160.000 rumpun dan legowo 2:1 dengan 213.333 rumpun per hektare](https://journal.ipb.ac.id/index.php/jurnalagronomi/article/download/35918/22160). Rancangan dua baris ini belum menyediakan lorong lebar seperti pada legowo. Bila di desa Anda legowo sudah menjadi kebiasaan, jarak antar lintasan perlu diatur sejak awal.

## Apakah tiga kali lebih cepat itu masuk akal?

Target di rancangan adalah tiga kali lebih cepat per orang dibanding tanam tangan. Untuk mengujinya, kita perlu angka pembanding dari lapangan.

Di Singojuruh, Banyuwangi, penelitian yang terbit pada 2025 mencatat [tanam tangan oleh 6 orang selama 13 jam per hektare, sedangkan mesin tanam memerlukan 2 orang selama 6 jam](https://sipora.polije.ac.id/59111/1/Artikel%20The%20Influence%20of%20Transplanter%20and%20Combine%20Harvester%20Use.pdf). Enam orang kali 13 jam sama dengan 78 jam kerja. Tiga kali lebih cepat berarti satu orang harus menyelesaikan satu hektare dalam 26 jam.

```nota
judul: Kecepatan yang diperlukan untuk mencapai target
catatan: Memakai pembanding Banyuwangi. Efisiensi 64 persen dipinjam dari uji alat empat baris di Jember, jadi hasil mesin ini bisa berbeda.
- Tanam tangan per hektare | 78 jam kerja
- Target sepertiganya | 26 jam kerja
- Luas yang harus selesai per jam | 385 m²
- Lebar sekali jalan | 0,6 m
- Waktu yang benar-benar dipakai menanam | 64 persen
- = Laju dorong | sekitar 1 km/jam
```

Satu kilometer per jam terdengar pelan. Namun pada kecepatan itu tiap lengan harus menanam hampir dua rumpun setiap detik, terus-menerus, sementara Anda mendorong mesin di lumpur. Jadi target ini mungkin tercapai, tetapi tidak ringan. Batasnya barangkali tenaga orang yang mendorong, dan hal itu belum dihitung di rancangan.

Ada satu contoh yang membuatnya terasa mungkin. Pada 2023, Supriyono dan rekan di Politeknik Negeri Jember menguji [alat tanam manual empat baris seberat 20 kg dan mencatat sekitar 23 jam per hektare](https://publikasi.polije.ac.id/jtpt/article/download/4185/2283/21523). Alat itu lebih ringan dan menanam dua kali lebih banyak baris. Ini pertanyaan jujur untuk rancangan kami: apa kelebihan mesin dua baris seberat 34 kg? Jawaban yang harus dibuktikan adalah tenaga dorong yang lebih nyaman, jarak yang lebih rata, dan bagian yang mudah dibawa.

## Bibitnya bisa lebih menentukan daripada mesinnya

Garpu mengambil dari hamparan bibit yang akarnya menyatu seperti tikar. Bibit cabutan dari persemaian biasa tidak cocok. Bila tikarnya jarang di satu sisi, garpu akan mengambil angin dan lubangnya kosong.

```peraga
judul: Garpu mengambil bibit, lalu menancapkannya
peraga: mesin-tanam-padi
adegan: ambil
- 12 mm | yang diambil dari ujung tikar bibit
- 30 mm | kedalaman tancap di rancangan
```

Rancangan ini memakai bibit umur 15 sampai 20 hari setinggi 10 sampai 15 cm. Panduan Departemen Pertanian Sri Lanka untuk mesin tanam menyebut angka yang agak lain: [umur 8 sampai 16 hari, tinggi 15 sampai 20 cm, dan kedalaman 1,5 sampai 2,5 cm](https://doa.gov.lk/?p=70621). Varietas dan cuacanya berbeda, jadi angka itu tidak bisa langsung disalin. Tetapi perbedaan ini cukup untuk membuat bibit menjadi hal pertama yang diuji, bahkan sebelum besi dipotong.

Panduan yang sama menyarankan lumpur diendapkan 24 sampai 48 jam setelah diratakan, dengan air setinggi 1 sampai 2 cm saat menanam. Keadaan lahan memang berpengaruh besar. Pada uji mesin tanam di Lombok Utara yang terbit pada 2017, [hanya sekitar 75 sampai 76 persen lubang yang tertanami](https://jrpb.unram.ac.id/index.php/jrpb/article/download/55/42). Pada uji alat manual di Jember tadi, lubang kosongnya rata-rata 4,7 persen. Mesin, tempat, dan cara ujinya berbeda, jadi keduanya tidak bisa diperlombakan. Pelajarannya, hasil bagus di satu petak belum menjamin petak lain.

## Enam tahap sebelum disebut berhasil

Setiap tahap punya syarat lulus. Bila belum lulus, tahap berikutnya ditunda. Cara ini menghemat besi, karena kesalahan paling mahal adalah merakit mesin utuh dari lengan yang belum terbukti.

```centang
judul: Syarat lulus tiap tahap
catatan: Belum ada tahap yang dinyatakan lulus.
- Tahap 0, tikar bibit | Bisa digulung tanpa pecah dan tumbuhnya rata
- Tahap 1, simulasi lengan | Garpu masuk hampir tegak dan keluar tanpa menyeret
- Tahap 2, satu lengan di atas ember lumpur | 18 dari 20 ambilan berisi 2 sampai 4 bibit
- Tahap 3, satu baris lengkap | Lubang kosong paling banyak 10 persen sepanjang 20 meter
- Tahap 4, mesin dua baris | Dibawa satu orang dan dirakit paling lama 15 menit
- Tahap 5, satu petak penuh | Paling sedikit tiga kali lebih cepat per orang
```

Kami menyarankan satu tambahan di Tahap 3: catat juga berapa lama orang sanggup mendorong sebelum perlu istirahat. Mesin yang cepat selama lima menit belum tentu cepat sepanjang pagi.

Rantai dan gir juga harus tertutup pelindung sejak contoh pertama yang bergerak. Sarung, tali, dan jari mudah tersangkut, dan bahayanya bertambah bila nanti dipasangi motor.

## Yang sudah diketahui dan yang belum

```tanda
judul: Keadaan rancangan sekarang
- aman | Gerak lengan sudah dihitung | Langkah, kedalaman, dan geserannya cocok dengan ukuran batang
- waspada | Jarak tanam 15 cm | Bergantung pada seberapa dalam roda terbenam dan seberapa sering selip
- waspada | Target tiga kali lebih cepat | Perlu kecepatan dorong sekitar 1 km per jam yang stabil
- bahaya | Tenaga dorong di lumpur | Belum dihitung, padahal bisa menggagalkan seluruh rancangan
- bahaya | Kedalaman lumpur dan lebar pematang | Belum diukur di sawah yang dituju
```

Dua baris terakhir tidak memerlukan bengkel sama sekali. Cukup tongkat berskala, meteran, dan satu pagi di sawah. Ukur kedalaman lumpur di lima titik pada tiap petak, lalu cari bagian pematang yang paling sempit.

Mungkin hasilnya justru menunjukkan mesin ini tidak cocok untuk satu desa dan cocok untuk desa sebelahnya. Itu hasil yang berguna juga, dan jauh lebih murah diketahui sekarang.

## Pulang lewat pematang yang sama

```peraga
judul: Selesai menanam, mesin dibongkar lagi
peraga: mesin-tanam-padi
adegan: bongkar
- 5 modul | dilepas dari pinnya, dicuci, lalu dibawa pulang
```

Kalau Anda biasa menanam padi, mendorong alat di lumpur, atau mengelas alat tani, pengalaman Anda lebih berharga daripada satu putaran simulasi lagi. Coba perhatikan peraganya sekali lagi dan cari bagian yang menurut Anda akan macet lebih dulu. Dari situlah perbaikan berikutnya sebaiknya dimulai.
