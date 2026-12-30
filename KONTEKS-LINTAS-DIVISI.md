# Konteks Lintas-Divisi ChefGenie TownHall

> Single source of truth untuk relasi bisnis antar 6 divisi.
> Status: V1 — 2026-10-07. Bahasa: Indonesia. Nol TBD.
> Apex: [`VISI-MISI.md`](./VISI-MISI.md) — visi, 3 misi berurutan, peran 6 divisi.
> **Roadmap Utama**: [`townhall-roadmap.md`](./townhall-roadmap.md) — Epics, Milestones, Timeline V1.0.0–V3.0.0.
> Aturan: bila dokumen ini bertentangan dengan dokumen divisi, dokumen ini yang
> dirujuk untuk konteks lintas-divisi; perbaikan dokumen divisi mengikuti lewat
> PR di repo masing-masing. Lihat §8 (Isu Terbuka) untuk daftar yang belum dikunci.

Struktur: `projects/` berisi 6 divisi hasil clone:
`Lumbung` (pasok+logistik), `Pasaree` (marketplace), `Pedaree` (inventori dapur),
`Pawonee` (resep AI), `TitipO` (titip harian), `Titeny` (prediksi data).

Tiap `projects/<Div>/platform/` memuat `versions/` (dokumen formal beku) dan
`apps/` (indeks + 7 git submodule repo kode divisi: `app-kmp`, `web`,
`backend-service`, `ai-models`, `data-pipeline`, `design`, `infra-devops`).

## 1. Rantai nilai (satu kalimat per divisi)

Bagian ini menjelaskan **peran tiap divisi di rantai nilai pada fase MVP**, bukan
seluruh core bisnisnya. Core bisnis dan penggunanya ada di
[`VISI-MISI.md`](./VISI-MISI.md) dan `BRD/00-ikhtisar.md` v1.0.1 (draft) tiap divisi.

1. **Lumbung** — agregasi panen petani + sortir Grade A/B/C + antar trip;
   pendapatan murni fee logistik per kg per trip ke pembeli
   (acuan: `projects/Lumbung/keuangan/10-model-fee-per-kg.md`).
2. **Pasaree** — marketplace lapak terkurasi; komisi 8% ke lapak (hampers 10%,
   promo lapak baru 5%/30 hari); escrow via kasir, payout dieksekusi Lumbung T+1
   (acuan: `projects/Pasaree/keuangan/10-komisi-transparan.md`).
3. **TitipO** — titip belanja harian via vendor; fee vendor 12% (+0,5% Prioritas),
   ongkir flat Rp5.000 (Rp4.000 vendor + Rp1.000 kas); pokok dibayar ke Lumbung
   tiap Senin (acuan: `projects/TitipO/keuangan/10-bagi-fee.md`).
4. **Pedaree** — inventori dapur rumah tangga: FEFO, 13 satuan hortikultura
   (daftar sah di `projects/Pedaree/inventori/20-satuan-hortikultura.md`), sinyal
   demand ke TitipO; konsumen modul `pantry-resep` milik Pawonee.
5. **Pawonee** — AI cooking assistant: bank resep grade-2 (G2-V visual, G2-U
   ukuran, G2-S surplus layu), rekomendasi dari stok Pedaree + pasokan Lumbung;
   pemilik modul `:shared:pantry-resep`, DB `pawonee`, JWT audiens `pawonee`.
   V1.0.0 mengunci **12 resep inti** (koreksi atas file lama 24 resep —
   lihat §8.4).
6. **Titeny** — otak data: prediksi harga 12 komoditas × 8 pasar (H+1–H+7),
   prediksi panen 6 komoditas × 5 kabupaten (M+1–M+4), demand H+7/H+30;
   mengonsumsi 11 event terkunci (daftar di `projects/Titeny/data/20-kontrak-event.md`).

Loop tertutup: panen/agregasi → sortir (A ke pasar, B/C layak konsumsi ke
jalur grade-2) → jual via Pasaree/TitipO → stok dapur Pedaree → resep Pawonee →
transaksi/event kembali ke Titeny → papan insight (jual/tahan, stok, margin).

## 2. Tumpukan biaya per kanal (anti double-count)

| Kanal | Siapa bayar apa |
|---|---|
| Lumbung langsung (dapur/pedagang) | harga papan + fee/kg zona (Dekat Rp1.500 / Jauh Rp2.500) + retribusi pasar Rp500 |
| Via Pasaree | harga lapak + ongkir (100% ke kas trip Lumbung) + biaya layanan Rp2.000/checkout ke operasional Pasaree; komisi 8% dipotong dari payout lapak, BUKAN dari pembeli |
| Via TitipO | total item + ongkir Rp5.000 flat; fee vendor 12% (+0,5% Prioritas, −denda Rp15.000/batal sepihak); pokok Lumbung dibayar TitipO tiap Senin; susut >2% dibagi 50:50 maks Rp200.000/minggu |

Contoh Lumbung (Rute Utara 12 km, 1 kg cabai Grade A): petani terima Rp32.000,
pembeli bayar Rp32.000 + Rp1.500 + Rp500 = Rp34.000.
Batas yang dikunci: titik impas Lumbung 18.000 kg/bulan (600 kg/hari), target
operasi 2 ton/hari; penyesuaian tarif Lumbung maks 1×/semester maks 10% (umum
30 hari); perubahan tarif Pasaree umum 14 hari; rekonsiliasi Pasaree↔Lumbung
harian (selisih >Rp1.000 atau gantung >2×24 jam → tiket prioritas).

## 3. Event registry (nama terkunci Titeny + pemetaan)

Titeny V1 mengunci 11 `event_type` (lihat `projects/Titeny/data/20-kontrak-event.md`
§2): `harga.diperbarui`, `stok.berubah`, `stok.snapshot_harian`,
`transaksi.dibuat`, `lapak.status_berubah`, `panen.dicatat`,
`logistik.biaya_diperbarui`, `vendor.status_berubah`, `cuaca.diperbarui`,
`kalender.dikunci`, `keuangan.ringkasan_harian`.
Amplop wajib: `event_id` (`evt_YYYYMMDD_NNNNNN`, duplikat diabaikan),
`schema_version`, `source` ∈ {lumbung, titipo, pasaree, cuaca, internal},
`occurred_at`/`received_at`, `batch_id`. HTTP `POST /api/v1/event/masuk`,
header `X-Idempotency-Key`, retry 3× (5/30/300 dtk) lalu DLQ.

Pemetaan klaim divisi → registry (ketidakcocokan dicatat di §8.2):
- `pedaree.stok.v1` adalah kontrak bilateral Pedaree→TitipO V1, BUKAN bagian
  registry Titeny — diputuskan 2026-10-07 (lihat tabel di bawah). Titeny
  mengamati efeknya secara tidak langsung lewat `transaksi.dibuat` (TitipO)
  dan `stok.berubah` (Lumbung). Jembatan rantai: Pedaree →(anjuran restock)→
  TitipO →(transaksi.dibuat)→ Titeny.
- `transaksi.dibuat` (TitipO, maks 50 kg/transaksi, di atasnya flag grosir),
  `logistik.biaya_diperbarui` (TitipO/Pasaree, episodik),
  `vendor.status_berubah` (TitipO/Pasaree) sudah selaras.

### 3.1 Kontrak bilateral `pedaree.stok.v1` V1 (terkunci 2026-10-07)

| Aspek | Keputusan |
|---|---|
| Produsen → konsumen | Pedaree → TitipO (satu-satunya konsumen) |
| Jenis terkunci (3) | `stok.menipis`, `stok.habis`, `kedaluwarsa.dekat` |
| Pemicu + dedup produsen | transisi ke menipis/habis, maks 1 per item per 24 jam (BR-301) |
| Kunci idempoten konsumen | `item_id + tanggal`; duplikat → `200 duplikat_diabaikan` |
| Payload wajib | `item, sisa, satuan` (13 baku), `kedaluwarsa`, `recipe_id` Pawonee (boleh kosong) |
| Sifat | anjuran restock; TIDAK PERNAH membuat pesanan otomatis; relevansi 48 jam |
| Dokumen | produsen: Pedaree `BRD/30-demand-metrik.md` (BR-301–BR-305); konsumen: TitipO `pesanan/10-alur-titip-harian.md` §6 |
| Jalur evolusi | bila Titeny kelak butuh sinyal Pedaree langsung, daftarkan sebagai event ke-12 dengan `source: pedaree` + skema payload di `projects/Titeny/data/20-kontrak-event.md` (dual-read 30 hari); sampai saat itu registry tetap 11 event |

## 4. Komoditas: pilot vs skala prediksi (phased, dikunci di sini)

- **Fase pilot (operasi hari-1 Lumbung): 3 komoditas** — cabai, bawang, kangkung;
  contoh beban 2 ton/hari, 40 petani (lihat piagam agregasi).
- **Skala prediksi Titeny: 12 komoditas** (beras medium, telur ayam, cabai
  merah, cabai rawit, bawang merah, bawang putih, minyak goreng curah, gula
  pasir, daging ayam, daging sapi, tomat, kangkung) × 8 pasar; panen 6
  komoditas × 5 kabupaten (Karawang, Subang, Garut, Brebes, Malang).
- Aturan fase: dokumen operasi (SOP/rute/fee) berbicara dalam 3 komoditas
  pilot; dokumen prediksi berbicara 12 komoditas. Ekspansi pilot ke 12
  adalah keputusan roadmap eksplisit (belum dijadwalkan di V1) — dilarang
  mencampur angka 3 dan 12 dalam satu perhitungan tanpa menyebut fasenya.
- Catatan bank resep Pawonee memakai kentang/wortel/tomat/kol (di luar 3
  pilot): sah, karena jalur grade-2 menyerap komoditas non-pilot dari pasar,
  bukan dari agregasi pilot. Batasnya: resep yang mengklaim pasokan agregasi
  Lumbung WAJIB memakai komoditas pilot sampai ekspansi diputuskan.

## 5. Grade: sortir Lumbung vs kode Pawonee (pemetaan dikunci di sini)

- Lumbung: Grade A (100 kg contoh lot L-8812), B, C + susut; keranjang 20 kg
  Grade A; contoh pesanan `PSO-20261010-014`.
- Pawonee: G2-V (cacat visual), G2-U (ukuran), G2-S (surplus layu); kontrak API
  `kodeGrade ∈ {G2-V, G2-U, G2-S, NON-G2}`; substitusi baku + porsi 1–8 jiwa.
- Pemetaan: lot Grade B/C yang **layak konsumsi** boleh diberi label G2-V/G2-U
  oleh fungsi sortir (penentu: SOP sortir Lumbung — saat ini belum menyebut
  kode G2, lihat §8.3). G2-S (surplus layu) bukan hasil sortir, melainkan
  kondisi stok (kedaluwarsa ≤2 hari → bonus skor +5; tidak boleh diskala
  untuk esok, alihkan ke R-24 capcay sapu stok).
- Prinsip harga: Lumbung tidak untung dari selisih harga (fee murni);
  contoh transparansi 1 kg cabai Grade A §2 berlaku.

## 6. Satuan, ID, dan kontrak teknis bersama

- Satuan sah: 13 kode di `projects/Pedaree/inventori/20-satuan-hortikultura.md`
  (gram/kg/ml/liter/sdm/sdt/pcs/siung/buah/ikat/batang/bonggol/lembar);
  kg disimpan sebagai gram, liter/sdm/sdt sebagai ml; bobot acuan per
  komoditas di tabel §4 file tersebut (contoh: 1 ikat bayam = 200 g).
  (Catatan: file BRD `20-satuan-hortikultura.md` versi platform hanya templat
  12 baris — sumber sah adalah file inventori di atas, lihat §8.5.)
- ID: pesanan Lumbung `PSO-YYYYMMDD-NNN`; lot `L-8812`; keranjang `KRJ-041`;
  trip `TRIP-UT-041`; escrow Pasaree `escrow_id`; transaksi TitipO
  `T-2026-000112`; event `evt_YYYYMMDD_NNNNNN`; audit `AUD-20261009-003`.
- Uang: integer IDR, `floor()` untuk komisi; password/PIN/OTP dan JWT per
  divisi (audiens `pawonee`, `pedaree`, …); DB per service
  (`pawonee`, `pedaree`, …); papan harga Lumbung terbit Jumat 15.00;
  invoice Senin, jatuh tempo 7 hari, denda 1%/minggu maks 4%.

## 7. Metrik lintas-divisi (angka yang saling mengunci)

- Keadilan harga (Lumbung), lapak aktif (Pasaree), stockout & waste gram/rupiah
  + sinyal TitipO (Pedaree), serapan G2 gram + waste dapur + hemat Rp
  (Pawonee: serapan min 1.500 g, rasio ≥80%, waste ≤300 g), repeat-order
  mingguan ambang 40% (TitipO), MAPE harga H+1 ≤8% median / H+7 ≤12%,
  demand H+7 ≤15%, panen ≤20%, cakupan P10–P90 70–90% (Titeny).
- QA gate bersama: TDD merah-hijau, evaluasi bank resep 12/12 lolos per rilis
  (bukti `eval/metrics.md` di `pawonee-ai-models`), rilis diblokir bila gagal;
  struktur versi beku `platform/versions/v1.0.0/` (BRD/FRD/FSD/PRD/SRS +
  CHANGELOG + SNAPSHOT-ROADMAP); koreksi dokumen masuk v1.0.x, fitur baru masuk
  v1.1.0/v2.0.0 dan `roadmap/` living.

## 8. Isu terbuka (jujur — belum dikunci, dilarang dipakai sebagai fakta)

1. **Tumpukan margin per kanal** — belum ada simulasi gabungan
   (fee/kg + komisi 8% + fee vendor 12% + ongkir + retribusi) untuk satu
   keranjang yang melewati >1 kanal. Butuh 3 contoh angka end-to-end.
2. **Nama event Pedaree** — SELESAI 2026-10-07: `pedaree.stok.v1` dikunci
   sebagai kontrak bilateral Pedaree→TitipO V1 (lihat §3.1); registry Titeny
   tetap 11 event by design. Sisi konsumen kini terdokumentasi di TitipO
   `pesanan/10-alur-titip-harian.md` §6. Jalur evolusi (event ke-12) tercatat
   di §3.1 bila Titeny kelak butuh sinyal langsung.
3. **Penentu G2 di sortir** — SOP sortir Lumbung belum menyebut kode G2-V/U;
   peran penentu (Admin Gudang vs Kepala Agregasi) + kriteria tulisnya belum ada.
4. **Duplikasi bank resep** — file `resep/10-bank-resep-grade2.md` (24 resep)
   vs platform V1 (12 resep, koreksi eksplisit). Arsipkan file 24-resep atau
   tandai `SUPERSEDED oleh platform/versions/v1.0.0`.
5. **BRD Pedaree tipis** — diisi di v1.0.1 (draft, 2026-12-23), termasuk koreksi
   13 satuan. Sampai disetujui, sumber sah tetap file `inventori/` + dokumen
   ini §6/§3.
6. **Jadwal ekspansi 3→12 komoditas** — **Diresolusi**: roadmap townhall-roadmap.md
   menentukan fasa V1.0.0 (3 komoditas pilot) → V1.1.0 → V2.0.0 (12 komoditas) → V3.0.0.
7. **Kualitas graph** — 247 komunitas/198 file (fragmentasi tinggi), 94
   missing-endpoint edges, 860 warning skema ekstraksi. Graph layak untuk
   navigasi, BELUM layak untuk klaim presisi lintas-divisi. Lihat §9.
8. **Model pendapatan** Pawonee, Pedaree, dan Titeny belum ditetapkan.
9. **Titeny untuk lima divisi** — registry §3 belum punya sumber data Pawonee dan
   Pedaree, sehingga insight untuk keduanya belum bisa dibuat.
10. **Pengguna usaha** — kebutuhan usaha kuliner (Pawonee) dan dapur resto
    (Pedaree) termasuk core bisnis, tetapi belum dirancang dan belum dijadwalkan.
11. **TitipO** — sumber mark-up untuk menutup fee vendor 12% dan cara
    menampilkannya belum diputuskan; masa JWT di PRD v1.0.0 (24 jam) berbeda dari
    README §2.3 (15 menit).
12. **Pasaree** — waktu pelepasan dana belum seragam: saat serah-terima trip
    (BR-303) atau saat pembeli mengonfirmasi terima (`produk/10-alur-beli.md`).

## 9. Governance konteks (agar solid jangka panjang)

1. Setiap perubahan angka lintas-divisi (tarif, ambang, event, satuan,
   komoditas) WAJIB memperbarui dokumen ini § terkait + dokumen divisi +
   CHANGELOG versi — dalam PR yang sama.
2. Link antar-repo memakai path ber-version: contoh benar
   `keuangan/10-model-fee-per-kg.md` (bukan `keuangan/model-fee.md` —
   sudah diperbaiki di TitipO pada V1 ini).
3. Setelah menambah/mengubah `.md`, jalankan graphify incremental
   (`graphify update` untuk code; untuk docs ulangi ekstraksi chunk
   terdampak lalu merge — lihat skill graphify `references/update.md`),
   lalu `graphify cluster-only .` bila perlu. Graph terakhir dibangun
   2026-10-07 V2: 200 files, 424 nodes, 520 edges, 54 communities
   (VISI-MISI apex: visi + 3 misi + 6 peran di top-12 god-nodes;
   yatim 5,2%; health: missing 0, dangling 0).
4. Larangan: menambah `event_type` di luar §3 tanpa bump versi + 30 hari
   dual-read; mengubah definisi G2 tanpa sinkron SOP sortir ↔ kontrak API;
   memakai angka 3-komoditas dan 12-komoditas bergantian tanpa label fase.
