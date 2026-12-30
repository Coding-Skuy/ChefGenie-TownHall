# VISI-MISI ChefGenie TownHall

> Status: V1 — dikunci 2026-10-07; core bisnis divisi dikoreksi 2026-12-23 (draft). Bahasa: Indonesia. Nol TBD.
> Kedudukan: dokumen apex. Setiap dokumen divisi bermuara ke sini;
> bila bertentangan, dokumen ini yang dirujuk untuk konteks lintas-divisi.

## Visi

**Rantai pangan hortikultura yang adil di hulu, stabil di hilir, dan nol
nilai terbuang** — petani menerima harga yang adil, konsumen membayar harga
yang stabil, dan setiap gram yang layak konsumsi menjadi nilai, bukan sampah.

## Misi (berurutan — tercapai bila 7 metrik KONTEKS §7 terpenuhi)

1. **Adil di hulu** — petani dibayar 100% harga papan untuk Grade A
   (B 85%, fee logistik tidak pernah dipotong dari petani).
2. **Stabil di hilir** — harga tampil = harga bayar; tanpa mark-up
   tersembunyi di kanal mana pun (Lumbung/Pasaree/TitipO).
3. **Nol nilai terbuang** — grade-2 terserap jadi hidangan (serapan ≥1.500 g,
   rasio ≥80%, waste dapur ≤300 g) dan sinyal kedaluwarsa selalu ditindak
   (50% batch SEGERA dipakai).

## Enam divisi dan core bisnisnya

Setiap divisi punya core bisnis, pengguna, dan masalahnya sendiri. Tidak ada
divisi yang hanya menjadi pendukung. Layanan mereka makin kuat bila terhubung.

| Divisi | Core bisnis | Pengguna utama |
|---|---|---|
| **Lumbung** (Supply & Distribution) | Mengumpulkan hasil panen petani, menyortir, lalu mendistribusikan | Petani, pembeli, tim gudang dan sopir |
| **TitipO** (Community Commerce) | Menghubungkan rumah tangga dengan pedagang keliling pilihan dan terpercaya untuk titip belanja | Rumah tangga yang memasak, pedagang keliling |
| **Pasaree** (Marketplace & Commerce) | Pasar digital untuk pedagang keliling, pedagang pasar tradisional, dan produsen lokal | Penjual kecil dan pembeli produk lokal |
| **Pawonee** (AI Cooking Assistant) | Asisten memasak untuk orang yang memasak setiap hari | Ibu di rumah dan pelaku usaha kuliner kecil |
| **Pedaree** (Smart Pantry) | Mengelola stok dapur | Rumah tangga, resto, dan usaha makanan |
| **Titeny** (AI Insight Platform) | Mengubah data menjadi wawasan dan prediksi | Lima divisi lain, petani, vendor, dan manajemen |

Penjelasan lengkap ada di `BRD/00-ikhtisar.md` v1.0.1 (draft) tiap TownHall divisi.

## Kontribusi ke visi pada fase MVP (batas fase, bukan batas bisnis)

- **Lumbung (hulu):** mengumpulkan panen 40 petani radius 25 km (2 ton/hari
  fase pilot), sortir Grade A/B/C, antar trip — hidup dari fee/kg transparan.
- **Pasaree (pasar):** lapak terkurasi produsen lokal, katalog jujur,
  fulfillment wajib via trip Lumbung, komisi 8% terbuka.
- **TitipO (jalur harian):** vendor terpercaya mengantar titipan ke rumah
  tangga (pesan ≤20.00, terima 06.00–08.00), fee vendor 12% terbuka.
- **Pedaree (dapur):** inventori FEFO + 13 satuan baku menekan stockout
  (<8%) dan waste (<1.500 g/Rp50.000/bln), sinyal demand ke TitipO.
- **Pawonee (nilai):** 12 resep inti mengubah grade-2 (G2-V/U/S) jadi
  hidangan Rp18–45 rb/porsi keluarga, dari stok nyata Pedaree.
- **Titeny (otak):** prediksi harga/panen/demand menjawab "kapan jual/tahan,
  stok apa besok, margin aman di mana" (MAPE H+1 ≤8%).

## Loop tertutup (satu tujuan, satu aliran)

Panen → sortir (A ke pasar, B/C layak konsumsi ke jalur grade-2) → jual
(Pasaree/TitipO) → stok dapur (Pedaree) → resep (Pawonee) → transaksi/event
→ prediksi (Titeny) → papan insight → kembali ke keputusan petani/vendor/CEO.

## Kaitan dokumen

- Lintas-divisi: `KONTEKS-LINTAS-DIVISI.md` (angka, event, grade, satuan)
- Lumbung: `projects/Lumbung/agregasi/00-piagam-agregasi.md`
- Pasaree: `projects/Pasaree/lapak/00-piagam-kurasi.md`
- TitipO: `projects/TitipO/platform/versions/v1.0.1/BRD/00-ikhtisar.md`
- Pedaree: `projects/Pedaree/platform/versions/v1.0.0/BRD/30-demand-metrik.md`
- Pawonee: `projects/Pawonee/platform/versions/v1.0.1/BRD/00-ikhtisar.md`
- Titeny: `projects/Titeny/platform/versions/v1.0.1/BRD/00-ikhtisar.md`
