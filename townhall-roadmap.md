# Roadmap ChefGenie TownHall

> Status: V1 — 2026-10-07 (tiket dibuat 2026-10-12). Bahasa: Indonesia.
> Apex: [`VISI-MISI.md`](./VISI-MISI.md) · Konteks: [`KONTEKS-LINTAS-DIVISI.md`](./KONTEKS-LINTAS-DIVISI.md)
> Papan tiket: https://github.com/orgs/Coding-Skuy/projects/3 (MVP - ChefGenie powered by CodingSkuy)
> Aturan: dokumen ini **master lintas-divisi**. Rincian angka/app ada di
> `projects/<App>/roadmap/` (living), `projects/<App>/platform/versions/vX.Y.Z/` (beku),
> dan `projects/<App>/platform/apps/` (kode aplikasi via git submodule).
> Bila bertentangan, dokumen app yang menang untuk scope app; dokumen ini menang untuk urutan lintas-divisi.

## 0. Model tingkatan (Epic → Milestone → Tiket)

| Tingkatan | Arti | Tempat di GitHub |
|---|---|---|
| **Epic** | Misi lintas-divisi (dari VISI-MISI) | Issue berlabel `epic` di repo `ChefGenie-TownHall` |
| **Milestone** | Versi rilis per app (vX.Y.Z, beku saat rilis) | GitHub Milestone di repo app |
| **Tiket** | Butir kerja M-00X dari `MILESTONE.md` app | Issue di repo app, terhubung ke GitHub Milestone + Project 3 |

Prinsip **bertahap**: tiap fase mengunci "point of concern" + "batas context" (blast-radius)
sebelum lanjut. Tidak ada app masuk fase berikutnya sebelum gate-nya lulus.

## 1. Epic (5, mengikuti visi-misi)

| Epic | Misi | App penanggung | Gate lulus |
|---|---|---|---|
| **E1 — Adil di Hulu** | Misi 1 | Lumbung | Petani dibayar 100% harga papan Grade A; fee/kg transparan |
| **E2 — Stabil di Hilir** | Misi 2 | Pasaree, TitipO | Harga tampil = harga bayar; nol mark-up tersembunyi |
| **E3 — Nol Nilai Terbuang** | Misi 3 | Pedaree, Pawonee | Serapan G2 ≥1.500 g, rasio ≥80%, waste dapur ≤300 g |
| **E4 — Otak Data** | Enabler | Titeny | 11 event idempoten; MAPE H+1 ≤8%; 3 papan insight |
| **E5 — Loop Tertutup & Governance** | Integrasi | TownHall (semua) | Papan insight → keputusan; ekspansi 3→12 komoditas diputuskan |

## 2. Milestone (versi per app)

Tiap app punya garis versi sendiri. **v1.0.0 sudah dibekukan** (spec disetujui 2026-10-07).
Nomor tiket M-00X bersumber dari `projects/<App>/roadmap/MILESTONE.md`.

| App | v1.0.0 (beku) | v1.1.0 (rencana) | v2.0.0 (rencana) |
|---|---|---|---|
| **Lumbung** | M-001..M-008 (pilot 90 hari) | Penguatan Pilot | Skala Komoditas & Zona |
| **Pasaree** | Struktur dokumen → QA gate → coding kickoff | (belum dikunci) | (belum dikunci) |
| **TitipO** | M-001..M-008 | Penguatan Loyalitas | Skala Vendor & Titik Serah |
| **Pedaree** | Struktur dokumen → QA gate → coding kickoff | (belum dikunci) | (belum dikunci) |
| **Pawonee** | M-001..M-008 | Penguatan Rekomendasi | Skala Bank & Bahasa |
| **Titeny** | M-001..M-008 | Penguatan Akurasi & Adopsi | Skala Komoditas & Kabupaten |

### Batasan v1.0.0 per app (point of concern + batas context)

| App | Point of Concern | Batas Context (blast-radius) |
|---|---|---|
| **Lumbung** | Titik impas 18.000 kg/bln; susut <5% | 3 komoditas pilot; fee Rp1.500/2.500 per kg; radius 25 km |
| **Pasaree** | Komisi 8% transparan; escrow T+1 | Katalog jujur; fulfillment wajib via trip Lumbung |
| **TitipO** | Fee vendor 12%; repeat kota ≥35% | Pesan ≤20.00, serah 06.00–08.00; sinyal `pedaree.stok.v1` anjuran saja |
| **Pedaree** | FEFO; stockout <8%; waste <1.500 g/Rp50.000/bln | 13 satuan baku; konsumen modul `pantry-resep` milik Pawonee |
| **Pawonee** | 12 resep inti; serapan ≥1.500 g | G2-V/U/S; porsi 1–8 jiwa; DB `pawonee`; JWT audiens `pawonee` |
| **Titeny** | 11 event; MAPE H+1 ≤8% | 12 komoditas × 8 pasar; read-only ke DB sumber |

## 3. Timeline

Garis waktu pilot mengikuti `projects/Lumbung/roadmap/TIMELINE.md` (acuan awal):

| Fase | Rentang | Fokus | Gate |
|---|---|---|---|
| **Persiapan pilot** | 26 Sep – 09 Okt 2026 | Rekrut 10 petani, PC gudang, timbangan, MSIX 1.0.0 | Uji 3 rute kosong |
| **v1.0.0 beku** | 10 Okt 2026 | Struktur versi BRD/PRD/FRD/FSD dibekukan | Disetujui |
| **Pilot Hari 1–30** | Hari 1–30 | 10 petani, 500 kg/hari, rute Utara + Kota | Arus pesan/terima/bayar stabil |
| **Pilot Hari 31–60** | Hari 31–60 | 30 petani, 1,2 ton/hari, rute Selatan | Utilisasi ≥70% |
| **Pilot Hari 61–90** | Hari 61–90 | 40 petani, 2 ton/hari | Audit Finance; 80% kontrak diperpanjang |
| **Setelah pilot** | — | Ekspansi (lihat E5) | Audit bersih |

## 4. Dependencies

- **E1 → E2**: Lumbung harus memasok sebelum Pasaree/TitipO menjual.
- **E2 → E3**: Transaksi Pasaree/TitipO + stok Pedaree menjadi input siklus waste.
- **E3 → E4**: Stok Pedaree + panen Lumbung menjadi input prediksi Titeny.
- **E4 → E5**: Prediksi terpercaya → papan insight → keputusan → ekspansi 3→12.

## 5. Peta tiket ke GitHub (Project 3) — DIBUAT 2026-10-12

**Status: 42 item di Project 3** (1 existing + 5 epic + 32 tiket app + 4 gate). Semua di Milestone `v1.0.0`.

### Epics (repo `ChefGenie-TownHall`, label `epic`)
- E1 Adil di Hulu — [#2](https://github.com/Coding-Skuy/ChefGenie-TownHall/issues/2)
- E2 Stabil di Hilir — [#3](https://github.com/Coding-Skuy/ChefGenie-TownHall/issues/3)
- E3 Nol Nilai Terbuang — [#4](https://github.com/Coding-Skuy/ChefGenie-TownHall/issues/4)
- E4 Otak Data — [#5](https://github.com/Coding-Skuy/ChefGenie-TownHall/issues/5)
- E5 Loop Tertutup & Governance — [#6](https://github.com/Coding-Skuy/ChefGenie-TownHall/issues/6)

### Milestone app (GitHub Milestone `v1.0.0`)
Dibuat di keenam repo app (Lumbung, Pasaree, TitipO, Pedaree, Pawonee, Titeny).

### Tiket (issue di repo app, Milestone v1.0.0)
| App | Tiket | Epic |
|---|---|---|
| Lumbung | M-001..M-008 (8) | E1 |
| TitipO | M-001..M-008 (8) | E2 |
| Pasaree | P-002, P-003 (2) | E2 |
| Pedaree | D-002, D-003 (2) | E3 |
| Pawonee | M-001..M-008 (8) | E3 |
| Titeny | M-001..M-008 (8) | E4 |

### Breakdown tiket per repo app (DIBUAT 2026-10-14)

Tiap tiket M-00X diturunkan ke repo kode (kode tiket `<DIV3>-<REPO>-NNN`, mis. `LMB-BE-001`),
milestone `v1.0.0`, label `tiket`. Tiket `-001` tiap repo = fondasi AI-dev (label `fondasi`).

| App | Tiket repo app | Fondasi AI-dev | OpenAPI + Scalar (backend) |
|---|---|---|---|
| Lumbung | 32 | 7 repo selesai | https://coding-skuy.github.io/lumbung-backend-service/api/ |
| TitipO | 31 | 7 repo selesai | https://coding-skuy.github.io/titipo-backend-service/api/ |
| Pawonee | 31 | 7 repo selesai | https://coding-skuy.github.io/pawonee-backend-service/api/ |
| Titeny | 35 | 7 repo selesai | https://coding-skuy.github.io/titeny-backend-service/api/ |
| Pasaree | 33 | 7 repo selesai | https://coding-skuy.github.io/pasaree-backend-service/api/ |
| Pedaree | 33 | 7 repo selesai | https://coding-skuy.github.io/pedaree-backend-service/api/ |

Fondasi AI-dev per repo: `AGENTS.md`, `CLAUDE.md`, `CHANGELOG.md`, `docs/decisions/` (ADR-0001, immutable),
`versions/v1.0.0/docs/40-TECHSTACK.md` dan `60-BLAST-RADIUS.md`.

### Tindak lanjut (bertahap)
- Pasaree & Pedaree: FSD/FRD/PRD/SRS v1.0.0 masih templat; tiket diturunkan dari `produk/`, `inventori/`, dll. (non-beku). Isi dokumen beku sebelum coding kickoff.
- E2E testing dengan `tester-army/e2e` (web via Playwright, KMP via engine mobile): ADR baru + tiket per repo web/app-kmp/infra-devops.
- Selaraskan ketidaksesuaian dokumen lintas-divisi yang ditemukan saat breakdown (JWT TTL, batas 20/50 kg TitipO, registry event, ID resep R-24 vs R-12, auth gudang Lumbung).
- Set kolom Project 3 (Status/Priority/Size/Iteration) untuk tiap item.
- Hubungkan tiket ke Epic lewat field "Parent issue" / sub-issues GitHub.

## 6. Definition of Done (per milestone app)

- Dokumen versi lengkap (BRD/FRD/FSD/PRD/SRS) + `SNAPSHOT-ROADMAP.md`
- QA gate berbasis SRS lulus (TDD merah-hijau)
- Kontrak API terbit; audit keamanan bersih (JWT audiens + DB per service)
- Bukti metrik lintas-divisi (KONTEKS §7) tercatat
- CHANGELOG versi diperbarui; dokumen beku tidak diedit

## 7. Struktur `platform/` per divisi (beku vs kode)

Tiap `projects/<Div>/platform/` memuat dua hal berbeda:

- `versions/vX.Y.Z/` — dokumen formal **beku** (BRD/PRD/FRD/FSD/SRS + CHANGELOG/SNAPSHOT).
- `apps/` — **indeks + 7 git submodule** repo kode divisi: `app-kmp`, `web`,
  `backend-service`, `ai-models`, `data-pipeline`, `design`, `infra-devops`
  (org Coding-Skuy). Detail tautan di `projects/<Div>/platform/apps/README.md`.

Clone dengan `git clone --recurse-submodules`, atau pada clone yang sudah ada
`git submodule update --init --recursive` (perbarui: `git submodule update --remote`).
Kode tetap milik repo app; TownHall hanya menautkan pada commit `main` saat penautan.
