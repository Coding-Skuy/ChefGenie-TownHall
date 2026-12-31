---
name: artikel-writer
description: Menulis dan menayangkan artikel panjang berbahasa Indonesia untuk situs ChefGenie dan enam divisinya (Lumbung, TitipO, Pasaree, Pawonee, Pedaree, Titeny). Pakai saat diminta menulis, melanjutkan, menambah, atau menerbitkan artikel, termasuk "lanjut artikel berikutnya" atau menyebut kode judul seperti L01, T10, S12, W20, D15, N30.
---

# Penulis artikel ChefGenie

Urutannya: pilih judul, tulis, terbitkan per divisi, cek nomor halaman. Kerjakan dari akar repo ChefGenie-TownHall.

## 1. Pilih judul

- Daftar judul ada di `usulan/artikel/<divisi>.md`. Jalankan `node .claude/skills/artikel-writer/sisa.mjs [divisi]` untuk melihat kode yang belum ditulis.
- Ambil satu tema (`##`, sekitar 9 judul) per divisi, dari yang paling atas, kecuali pengguna memilih lain.
- Baca judul artikel yang sudah ada di divisi itu supaya tidak ada dua artikel yang menjawab pertanyaan yang sama.

## 2. Tulis

Baca `situs/artikel/PANDUAN.md` sampai habis sebelum menulis. Format, jenis visual, gaya, dan aturan kejujuran ada di sana. Yang paling sering menentukan mutu:

- Satu artikel menjawab satu pertanyaan, dibuka dengan keadaan yang spesifik, sekitar 1.500 kata.
- Fakta dan angka hanya dari halaman yang benar-benar dibuka, dengan tautan dan tahun data. Ringkasan mesin pencari bukan sumber. Kalau angka di judul tidak terbukti, ganti judulnya.
- Hitungan dikerjakan dengan alat hitung, diberi keterangan "angka contoh", dan sama di teks serta visual.
- Tidak ada orang, kutipan, survei, atau pengalaman yang dikarang. Tokoh cerita disebut rekaan di awal.
- Layanan yang belum dibuka tetap ditulis belum dibuka.
- Judul bertanda ✓, atau isi yang menyangkut kesehatan, keamanan pangan, obat, pestisida, ternak, dan hukum: tambahkan `konfirmasi: <siapa yang tepat ditanya>` di kepala dan kalimat "Tulisan ini belum diperiksa ahli" di isi. Situs lalu menampilkan tanda "Perlu dikonfirmasi ahli".

Kepala artikel memakai tanggal hari ini, `kode`, dan `urut` 1, 2, 3, ... di dalam divisinya supaya divisi bergantian di halaman ChefGenie. Biarkan `draf: true` selama menulis: artikel divisi lain bisa terbit lebih dulu tanpa membawa tulisan yang belum selesai.

Beberapa divisi boleh ditulis serentak oleh agen terpisah, satu divisi per agen, dengan aturan di `tugas-penulis.md`. Agen penulis hanya menulis berkas artikel. Yang menerbitkan satu orang, bergantian.

## 3. Terbitkan setiap satu divisi selesai

```bash
TRAILER="<baris atribusi commit, bila ada>" bash .claude/skills/artikel-writer/terbit.sh <divisi> <kode awal> <kode akhir> "feat: 9 artikel <divisi> tentang <tema>"
```

Skrip ini menghapus `draf: true` pada kode yang disebut, membuat gambar bagikan, membangun situs, lalu push ke `main` divisi itu dan ChefGenie. Sumbernya juga di-commit ke cabang kerja yang sedang dipakai. Skrip berhenti sebelum push bila ada kepala artikel atau visual yang rusak; perbaiki berkas yang disebut, lalu jalankan lagi.

Repo ini publik. Jangan menulis rencana yang belum diumumkan atau data pribadi di artikel, dokumen, maupun pesan commit.

Uji tampilan lengkap tidak dijalankan di setiap penerbitan artikel. Jalankan bila kode situs ikut berubah atau pengguna memintanya. `node skrip/periksa-artikel.mjs <divisi> <kode ...>` (dari `situs/`, sebelum `draf` dihapus) tersedia untuk memeriksa format.

## 4. Cek nomor halaman

```bash
node .claude/skills/artikel-writer/cek-halaman.cjs chefgenie <divisi>
```

Membandingkan jumlah artikel dan halaman di situs yang tayang dengan sumbernya, dan menunggu sampai dua menit karena GitHub Pages perlu waktu. Satu halaman berisi 12 artikel.

## 5. Laporkan

Sebutkan jumlah artikel dan halaman yang tayang, artikel yang judulnya diubah beserta alasannya, artikel yang bertanda ahli, dan hal yang tidak diperiksa.
