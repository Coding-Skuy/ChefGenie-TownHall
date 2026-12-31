#!/bin/bash
# terbit.sh <divisi> <kode awal> <kode akhir> "<pesan commit>": terbitkan kode itu, bangun lalu push ke main divisi itu dan ChefGenie-TownHall
set -euo pipefail
d=$1 awal=$2 akhir=$3 pesan=$4; akar=$(git rev-parse --show-toplevel); cd "$akar"
declare -A R=([lumbung]=Lumbung [titipo]=TitipO [pasaree]=Pasaree [pawonee]=Pawonee [pedaree]=Pedaree [titeny]=Titeny)
repo=${R[$d]:?divisi tidak dikenal}-TownHall
exec 9>"${TMPDIR:-/tmp}/terbit-artikel.lock"; flock 9   # satu penerbitan pada satu waktu
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
catat() { git commit -q -m "$pesan" ${TRAILER:+-m "$TRAILER"}; }

# Hanya kode yang disebut; tema lain di divisi ini mungkin masih ditulis.
mapfile -t F < <(for n in $(seq "$((10#${awal:1}))" "$((10#${akhir:1}))"); do grep -lE "^kode: ${awal:0:1}$(printf %02d "$n")\r?$" situs/artikel/"$d"/*.md || echo "KURANG ${awal:0:1}$n" >&2; done)
[ "${#F[@]}" = "$((10#${akhir:1} - 10#${awal:1} + 1))" ] || { echo "Jumlah berkas ${#F[@]}, tidak lengkap"; exit 1; }
sed -i '1,/^---$/{/^draf: true$/d}' "${F[@]}"
(cd situs && node skrip/gambar-bagikan.cjs && npm run build --silent >"$T/bangun.log" 2>&1) || { tail -20 "$T/bangun.log" 2>/dev/null; exit 1; }

induk=$(git remote get-url origin)
kirim() { # <repo> <hasil bangun>: hanya docs/ dan sumber yang berubah
  git clone -q --depth 1 --branch main "${induk%/*}/$1" "$T/$1"; cd "$T/$1"
  rm -rf docs; mkdir docs; cp -a "$akar/situs/dist/$2/." docs/
  if [ "$2" = chefgenie ]; then
    (cd "$akar" && git ls-files situs usulan .claude/skills | tar -cT -) | tar -x   # sumber harus sama dengan yang dibangun
    for f in "${F[@]}"; do cp "$akar/$f" "$f"; done
    rm -rf situs/bagikan; cp -a "$akar/situs/bagikan" situs/bagikan
  fi
  git add -A docs $([ "$2" = chefgenie ] && echo "situs usulan .claude/skills")
  git diff --cached --quiet && { echo "SAMA $1"; return; }
  catat; git push -q origin HEAD:main; echo "TERKIRIM $1 $(git rev-parse --short HEAD)"
}
(kirim "$repo" "$d"); (kirim ChefGenie-TownHall chefgenie)

git add -u situs usulan .claude/skills; git add "${F[@]}" situs/bagikan
git diff --cached --quiet || catat
git fetch -q origin main; git merge -q --no-edit FETCH_HEAD
git push -q origin HEAD
echo "SUMBER $(git rev-parse --short HEAD)"
