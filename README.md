# ChefGenie-TownHall — Pedoman Member (Guidelines)

> AI-native products inspired by local culture. Building adaptive experiences
> that empower communities from traditional markets to family kitchens.
>
> Visi: ekosistem supply & distribute pangan nasional Indonesia, dari kota
> hingga pedalaman. Strategi fase-1: **Lumbung-first** (hortikultura:
> cabai, bawang, sayur daun), fee logistik murni transparan,
> sukses = keadilan harga (adil di petani, stabil di konsumen).

Repo ini adalah **pintu masuk organisasi**, bukan rumah dokumen divisi.
Dokumen divisi tinggal di 6 TownHall masing-masing (versioned).
Aturan main semua member ada di file ini.

## 1. Struktur organisasi (1 PT, 6 divisi)

| Divisi | Team slug | Peran | TownHall |
|---|---|---|---|
| Lumbung | `lumbung` | Supply & Distribution (kumpulkan panen, sortir, distribusi; P&L utama fase-1) | `Lumbung-TownHall` |
| TitipO | `titipo` | Community Commerce (titip belanja rumah tangga ↔ pedagang keliling terpercaya) | `TitipO-TownHall` |
| Pasaree | `pasaree` | Marketplace & Commerce (pasar digital pedagang keliling, pasar tradisional, produsen lokal) | `Pasaree-TownHall` |
| Pawonee | `pawonee` | AI Cooking Assistant (asisten masak keluarga dan usaha kuliner kecil) | `Pawonee-TownHall` |
| Pedaree | `pedaree` | Smart Pantry (stok dapur rumah tangga, resto, dan usaha makanan) | `Pedaree-TownHall` |
| Titeny | `titeny` | AI Insight Platform (wawasan dan prediksi untuk lima divisi lain) | `Titeny-TownHall` |

Setiap divisi punya core bisnis sendiri; ringkasannya di [VISI-MISI](./VISI-MISI.md).

Tim pendukung (tanpa TownHall sendiri): `business-development`,
`project-product-management`, `software-developer`.

Setiap divisi punya 7 repo kode/infra (Opsi A, SoC penuh, kebab-case):
`<-div>-app-kmp`, `<-div>-web`, `<-div>-backend-service`,
`<-div>-ai-models`, `<-div>-data-pipeline`, `<-div>-design`,
`<-div>-infra-devops`. Total scope: 6 TownHall + 42 repo + repo ini.

## 2. Jenis member & tanggung jawab

### 2.1 Programmer — KMP App (`*-app-kmp`)

- Stack: Kotlin Multiplatform + Compose Multiplatform + Navigation3.
  Target: Android + iOS + Windows (desktop hanya Lumbung gudang + Titeny analis).
- Artefak wajib: `versions/v1.0.0/docs/40-TECHSTACK.md` (matriks fitur per
  platform + Navigation graph) dan `60-BLAST-RADIUS.md`.
- Aturan: 1 codebase, beda target beda modul (`:gudang-desktop`,
  `:lapangan-mobile`); mobile lapangan & TitipO-vendor **offline-first**
  (SQLite/SQLDelight + antrean + retry); dilarang framework selain CMP.

### 2.2 Programmer — Web (`*-web`)

- Stack: **Bun (latest) + Svelte 5 + SvelteKit 2 + TypeScript (latest)**.
  Dilarang: Next.js/React (2 repo drift `pawonee-web`/`pedaree-web`
  wajib migrasi saat coding dimulai — tercatat di TECHSTACK masing-masing).
- Versi dikunci exact (`bun.lock` + `package.json`) saat coding kickoff,
  tidak mengambang `latest`.

### 2.3 Programmer — Backend Rust (`*-backend-service`)

- Stack: Rust + Axum `0.8` (bukan 0.7 — syntax path `{id}`),
  Tokio, SQLx Postgres + `migrate!`, tower-http, tracing,
  `uuid` v7, validator, `jsonwebtoken` + `argon2`.
- Pola baku: `AppState { db: PgPool }`, satu `AppError: IntoResponse`,
  `TraceLayer` + `TimeoutLayer`, `#[sqlx::test]` lawan Postgres asli.
- **DB per service**: 6 database logis terpisah
  (`lumbung`, `titipo`, `pasaree`, `pawonee`, `pedaree`, `titeny`);
  pilot 1 cluster, pecah saat beban menuntut. Pool:
  `max_connections ≤ postgres_max / replika`, `acquire_timeout` 3 dtk.
- **Auth**: JWT akses 15 mnt (audien per service) + refresh 7 hari
  reuse-detection; perangkat gudang pakai API key per device
  (bisa offline → sync); antar-service pakai service key least-privilege.
  Sumber kebenaran: `docs/auth.md` di `lumbung-backend-service`.

### 2.4 Programmer — AI/Data (`*-ai-models`, `*-data-pipeline`)

- Training/modeling = Python; Rust hanya serving via API.
  `ai-models` wajib: model card + metrik eval + versi model.
- `data-pipeline`: kontrak event berversi (misal `pedaree.stok.v1`,
  amplop idempoten), jadwal, konsumen tercatat. Titeny read-only
  terhadap DB sumber — tidak menulis ke DB divisi lain.
- Pemilik modul bersama `:shared:pantry-resep` = **Pawonee**;
  Pedaree konsumen. Sengketa = putuskan di TownHall, bukan di kode.

### 2.5 Infra / DevOps / QA (`*-infra-devops`)

- Milik: CI (KMP MSIX/APK, `cargo test`, `bun install`),
  deploy per env, secrets (DATABASE_URL per DB, kunci JWT,
  service/device API keys), runner gudang, runbook.
- Rilis Windows = installer MSIX/EXE + channel update;
  mobile = Play Store + opsi APK sideload (pedalaman) + TestFlight/IPA.
- QA: definisi metrik per divisi ada di TownHall (`metrik/`);
  gate pilot Lumbung = susut, SLA trip, deviasi harga.

### 2.6 UI/UX Designer (`*-design`)

- Milik repo `*-design`: token, flow, screen + link Figma.
  Konsumen: `*-app-kmp` + `*-web` divisi yang sama.
- Tidak menulis kode produk; perubahan flow besar wajib tercatat
  di TownHall PRD/FSD versi baru (bukan diam-diam di Figma).

### 2.7 System Analyst

- **Nol repo analis terpisah** — artefak analis tinggal di TownHall:
  user story + model data + kontrak API di folder `produk/`
  (legacy) dan `versions/v1.0.0/{PRD,FSD,FRD}/` (baru).
- Tugas: jaga konsistensi nomor (BR-001 ↔ US-001 ↔ FR-001),
  tulis Batasan tiap dokumen, pastikan nol placeholder TBD.

### 2.8 Project Manager / Product Manager / PMO

- Milik: `roadmap/{TIMELINE,MILESTONE,ROADMAP}.md` (living) di tiap
  TownHall + `SNAPSHOT-ROADMAP.md` beku per versi.
- PMO jaga aturan versi: `versions/v*` **immutable** setelah rilis —
  perubahan = versi baru + CHANGELOG, bukan edit lama.
- Menetapkan status repo: `aktif` vs `STUB_UNTIL <tanggal>`
  (stub tak terisi 3 bulan → arsip).

## 3. Cara kerja dokumen (AI-agent compatible)

```
<Div>-TownHall/                     # sumber kebenaran requirements
  versions/v1.0.0/
    CHANGELOG.md
    BRD/*.md   # mengapa & berapa (BR-001…)
    PRD/*.md   # untuk siapa & apa (US-001 + acceptance)
    FRD/*.md   # sistem harus bisa apa (FR-001…)
    FSD/*.md   # bagaimana berperilaku (alur, state, kontrak)
    SNAPSHOT-ROADMAP.md            # beku, audit
  roadmap/                         # LIVING: TIMELINE, MILESTONE, ROADMAP
<kode>-repo/versions/v1.0.0/docs/   # hanya 2 file, menunjuk TownHall versi exact
  40-TECHSTACK.md
  60-BLAST-RADIUS.md
```

- Aturan versi: v1.0.0 beku dan tidak diedit. **v1.0.x** hanya untuk koreksi
  dokumen (memperjelas atau mengisi templat, tanpa fitur, tarif, atau kontrak
  baru). Fitur baru masuk **v1.1.0** ke atas. File yang tidak diterbitkan ulang
  di v1.0.x tetap memakai versi sebelumnya.
- Header wajib tiap dokumen: `Versi | Status (draft/disetujui) | Menggantikan`.
- Dilarang: duplikat BRD/PRD di repo kode; folder general
  (`bisnis/`, `produk/`); placeholder TBD/TODO.
- Commit docs: `docs: ...`. Commit kode ikut template repo masing-masing.

## 4. Keputusan kunci (terkunci CEO)

1. Lumbung-first, hortikultura, fee/kg transparan, keadilan harga.
2. Satu PT 6 divisi (bukan 6 PT). Tim pendukung tanpa TownHall.
3. Opsi A SoC penuh: 7 repo per divisi. DB per service. Auth §2.3.
4. KMP + Navigation3 (mobile + desktop Windows); Web Bun+Svelte+TS latest.
   Desktop gudang Lumbung wajib hari-1. `titeny-app-kmp` tetap dibuat.
5. Fokus saat ini = dokumen (BRD→…); kode pending sampai dokumen v1.0.0
   disetujui. Pin versi dikunci saat coding kickoff.

## 5. Onboarding per peran (checklist)

- [ ] Gabung team GitHub divisimu + tim fungsionalmu (§2).
- [ ] Baca TownHall divisimu: `README` → `versions/v1.0.0/CHANGELOG` → `roadmap/`.
- [ ] Baca 2 file repo-mu di `versions/v1.0.0/docs/` + file yang kamu miliki (§2).
- [ ] Jangan coding fitur sampai `versions/v1.0.0` divisimu berstatus disetujui.
- [ ] Pertanyaan? Buka diskusi di TownHall divisimu — bukan di repo kode.
