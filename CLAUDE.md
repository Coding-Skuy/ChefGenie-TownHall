# CLAUDE.md — aturan kerja agent (super-apps)

Berlaku untuk manajer dan agent yang mengerjakan tiket repo app (`<div>-{backend-service,data-pipeline,ai-models,infra-devops,web,app-kmp,design}`).
Aturan graphify umum ada di [`AGENTS.md`](./AGENTS.md); dokumen ini menambahkan ritme pembaruannya.

## Graphify mengikuti tempo tiket

Graf pengetahuan harus selalu segar supaya manajer mudah mencari node saat pengembangan.

- **Definition of Done tiap tiket**: sebelum PR dibuka, jalankan `graphify update .` di klon repo (AST-only, tanpa biaya API). Tanpa itu tiket belum selesai.
- **Sebelum mengubah kode**: pakai `graphify query "<pertanyaan>"`, `graphify path "<A>" "<B>"`, `graphify explain "<konsep>"`. Konsumen (web, app-kmp, design) membaca node backend, bukan menebak kontraknya.
- **Manajer**: setelah menerima laporan tiket, jalankan `graphify query "<kode tiket / fitur>"` untuk memastikan node-nya muncul, lalu catat satu baris per tiket di `GRAFIK-<div>.md` (kode tiket, repo, PR, node atau file kunci).
- **Laporan siklus**: sebut kapan graphify terakhir diperbarui per repo.
- **Jangan commit `graphify-out/`** kecuali repo itu sudah melacaknya. Jangan meluncurkan agent khusus untuk pembaruan graf (batas 20 subagent serentak).
