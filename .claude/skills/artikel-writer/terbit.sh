#!/bin/bash
# terbit.sh <divisi> "<pesan commit>": bangun lalu push ke main divisi itu dan ChefGenie-TownHall
set -euo pipefail
d=$1 pesan=$2; akar=$(git rev-parse --show-toplevel); cd "$akar"
declare -A R=([lumbung]=Lumbung [titipo]=TitipO [pasaree]=Pasaree [pawonee]=Pawonee [pedaree]=Pedaree [titeny]=Titeny)
repo=${R[$d]:?divisi tidak dikenal}-TownHall
exec 9>"${TMPDIR:-/tmp}/terbit-artikel.lock"; flock 9   # satu penerbitan pada satu waktu
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
catat() { git commit -q -m "$pesan" ${TRAILER:+-m "$TRAILER"}; }

sed -i '1,/^---$/{/^draf: true$/d}' situs/artikel/"$d"/*.md
(cd situs && node skrip/gambar-bagikan.cjs && npm run build --silent >"$T/bangun.log" 2>&1) || { tail -20 "$T/bangun.log" 2>/dev/null; exit 1; }

induk=$(git remote get-url origin)
kirim() { # <repo> <hasil bangun>: hanya docs/ dan sumber yang berubah
  git clone -q --depth 1 --branch main "${induk%/*}/$1" "$T/$1"; cd "$T/$1"
  rm -rf docs; mkdir docs; cp -a "$akar/situs/dist/$2/." docs/
  if [ "$2" = chefgenie ]; then
    (cd "$akar" && git ls-files situs usulan .claude/skills | tar -cT -) | tar -x   # sumber harus sama dengan yang dibangun
    cp "$akar"/situs/artikel/"$d"/*.md situs/artikel/"$d"/
    rm -rf situs/bagikan; cp -a "$akar/situs/bagikan" situs/bagikan
  fi
  git add -A docs $([ "$2" = chefgenie ] && echo "situs usulan .claude/skills")
  git diff --cached --quiet && { echo "SAMA $1"; return; }
  catat; git push -q origin HEAD:main; echo "TERKIRIM $1 $(git rev-parse --short HEAD)"
}
(kirim "$repo" "$d"); (kirim ChefGenie-TownHall chefgenie)

git add -u situs usulan .claude/skills; git add "situs/artikel/$d" situs/bagikan
git diff --cached --quiet || catat
git fetch -q origin main; git merge -q --no-edit FETCH_HEAD
git push -q origin HEAD
echo "SUMBER $(git rev-parse --short HEAD)"
