// Alat gambar isometrik. x ke kanan-bawah, y ke kiri-bawah, z ke atas.
// Cahaya selalu dari kiri atas, supaya semua ilustrasi terasa satu keluarga.
const C = 0.866
const S = 0.5
export const P = (x, y, z = 0) => [(x - y) * C, (x + y) * S - z]
const pts = (daftar) => daftar.map((p) => P(...p).map((n) => n.toFixed(1)).join()).join(' ')
export const campur = (hex, ke, k) => {
  const a = parseInt(hex.slice(1), 16), b = parseInt(ke.slice(1), 16)
  const s = (g) => Math.round(((a >> g) & 255) * (1 - k) + ((b >> g) & 255) * k)
  return `#${((s(16) << 16) | (s(8) << 8) | s(0)).toString(16).padStart(6, '0')}`
}
const terang = (c, k = 0.16) => campur(c, '#FFF8E2', k)
const gelap = (c, k = 0.2) => campur(c, '#10372F', k)

export const Bidang = ({ p, f, ...s }) => <polygon points={pts(p)} fill={f} {...s} />
export const Garis = ({ p, c, t = 2, ...s }) => <polyline points={pts(p)} fill="none" stroke={c} strokeWidth={t} strokeLinecap="round" strokeLinejoin="round" {...s} />

export const Kotak = ({ x, y, z = 0, w, d, h, c, atas }) => (
  <g>
    <Bidang f={c} p={[[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]]} />
    <Bidang f={gelap(c)} p={[[x + w, y + d, z + h], [x + w, y, z + h], [x + w, y, z], [x + w, y + d, z]]} />
    <Bidang f={atas || terang(c)} p={[[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]} />
  </g>
)
// Kelompok gambar yang menempel pada satu sisi bidang.
const m = (a, b, c, d, x, y, z) => { const o = P(x, y, z); return `matrix(${a} ${b} ${c} ${d} ${o[0]} ${o[1]})` }
export const SisiKiri = ({ x, y, z = 0, children }) => <g transform={m(C, S, 0, 1, x, y, z)}>{children}</g>
export const SisiKanan = ({ x, y, z = 0, children }) => <g transform={m(C, -S, 0, 1, x, y, z)}>{children}</g>
export const Lantai = ({ x = 0, y = 0, z = 0, children }) => <g transform={m(C, S, -C, S, x, y, z)}>{children}</g>

// Lempeng bersudut bulat dengan ketebalan.
export const Lempeng = ({ x = 0, y = 0, z = 0, w, d, h, r = 20, c, atas }) => {
  const lapis = Math.max(2, Math.round(h / 1.5))
  return (
    <g>
      {Array.from({ length: lapis }, (_, i) => (
        <Lantai key={i} x={x} y={y} z={z + (h * i) / lapis}><rect width={w} height={d} rx={r} fill={i > lapis - 3 ? terang(c, 0.1) : c} /></Lantai>
      ))}
      <Lantai x={x} y={y} z={z + h}><rect width={w} height={d} rx={r} fill={atas || terang(c)} /></Lantai>
    </g>
  )
}
export const Tabung = ({ x, y, z = 0, r, h, c, atas }) => {
  const [a, b] = P(x, y, z), rx = r * 1.22, ry = r * 0.707
  return (
    <g>
      <path d={`M${a - rx} ${b - h}V${b}A${rx} ${ry} 0 0 0 ${a + rx} ${b}V${b - h}Z`} fill={c} />
      <path d={`M${a + rx * 0.25} ${b - h}V${b + ry * 0.97}A${rx} ${ry} 0 0 0 ${a + rx} ${b}V${b - h}Z`} fill={gelap(c)} />
      <ellipse cx={a} cy={b - h} rx={rx} ry={ry} fill={atas || terang(c, 0.25)} />
    </g>
  )
}
export const Bayang = ({ x, y, z = 0, r = 12 }) => { const [a, b] = P(x, y, z); return <ellipse cx={a} cy={b} rx={r * 1.22} ry={r * 0.7} fill="#10372F" opacity=".16" /> }

// Atap limasan / joglo: dua tingkat kemiringan seperti rumah Jawa.
export const AtapJoglo = ({ x, y, z, w, d, h, c = '#B5603F' }) => {
  const i = Math.min(w, d) * 0.27, t = h * 0.32, g = d / 2
  const b = [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]
  const k = [[x + i, y + i, z + t], [x + w - i, y + i, z + t], [x + w - i, y + d - i, z + t], [x + i, y + d - i, z + t]]
  const A = [x + g + 2, y + g, z + h], B = [x + w - g - 2, y + g, z + h]
  const baris = [0.33, 0.66]
  const l = (p, q, s) => p.map((n, j) => n + (q[j] - n) * s)
  return (
    <g>
      <Bidang f={gelap(c, 0.3)} p={[b[0], b[1], k[1], k[0]]} /><Bidang f={gelap(c, 0.3)} p={[b[3], b[0], k[0], k[3]]} />
      <Bidang f={terang(c, 0.1)} p={[b[3], b[2], k[2], k[3]]} /><Bidang f={gelap(c, 0.22)} p={[b[2], b[1], k[1], k[2]]} />
      <Bidang f={c} p={[k[3], k[2], B, A]} /><Bidang f={gelap(c, 0.36)} p={[k[2], k[1], B]} />
      {baris.map((s) => <g key={s}><Garis c={gelap(c, 0.16)} t={1} p={[l(b[3], k[3], s), l(b[2], k[2], s)]} /><Garis c={gelap(c, 0.16)} t={1} p={[l(k[3], A, s), l(k[2], B, s)]} /></g>)}
      <Garis c={terang(c, 0.4)} t={2.4} p={[A, B]} />
    </g>
  )
}
export const Tenda = ({ x, y, z, w, d, turun = 16, n = 6, c, c2 = '#FFFCF5' }) => Array.from({ length: n }, (_, i) => {
  const a = x + (w * i) / n, b = x + (w * (i + 1)) / n, f = i % 2 ? c2 : c
  return (
    <g key={i}>
      <Bidang f={f} p={[[a, y, z + turun], [b, y, z + turun], [b, y + d, z], [a, y + d, z]]} />
      <Bidang f={gelap(f, 0.13)} p={[[a, y + d, z], [b, y + d, z], [b, y + d, z - 7], [(a + b) / 2, y + d, z - 10], [a, y + d, z - 7]]} />
    </g>
  )
})

export const W = {
  tomat: '#D2553A', cabai: '#C23B2B', bawang: '#9A4A63', jeruk: '#E59A3C', sayur: '#6E9A4C', daun: '#4C7F45', kentang: '#CDA66A',
  kayu: '#B98552', kayuTua: '#94704C', hutan: '#174B3D', tua: '#10372F', emas: '#EABF62', krem: '#FAF5E9', dinding: '#F3E6CC', daunMuda: '#8BAA65', bata: '#B5603F',
}
export const Bulat = ({ x, y, z = 0, r = 6, c }) => {
  const [a, b] = P(x, y, z)
  return <g><circle cx={a} cy={b - r * 0.8} r={r} fill={gelap(c, 0.14)} /><circle cx={a - r * 0.14} cy={b - r * 0.94} r={r * 0.84} fill={c} /><circle cx={a - r * 0.36} cy={b - r * 1.18} r={r * 0.22} fill="#fff" opacity=".55" /></g>
}
export const Rumpun = ({ x, y, z = 0, s = 1, c = W.sayur }) => {
  const [a, b] = P(x, y, z)
  return (
    <g transform={`translate(${a} ${b}) scale(${s})`}>
      <path d="M0 2C-12-2-15-11-11-17-4-14-1-7 0 2ZM0 2C12-2 15-11 11-17 4-14 1-7 0 2Z" fill={gelap(c, 0.18)} />
      <path d="M0 2C-7-6-6-17 0-22 6-17 7-6 0 2Z" fill={c} /><path d="M0 0V-16" stroke={terang(c, 0.45)} strokeWidth="1.2" />
    </g>
  )
}
export const Peti = ({ x, y, z = 0, w = 30, d = 26, h = 15, isi = 'tomat' }) => (
  <g>
    <Kotak {...{ x, y, z, w, d, h }} c={W.kayu} atas={W.kayuTua} />
    {[0.36, 0.7].map((k) => <g key={k}><Garis c="#8A6340" t={1.3} p={[[x, y + d, z + h * k], [x + w, y + d, z + h * k]]} /><Garis c="#6F4F34" t={1.3} p={[[x + w, y + d, z + h * k], [x + w, y, z + h * k]]} /></g>)}
    {[0.2, 0.5, 0.8].flatMap((b) => [0.18, 0.5, 0.82].map((a) => [a, b])).sort((p, q) => p[0] + p[1] - q[0] - q[1]).map(([a, b], i) => (
      isi === 'sayur' ? <Rumpun key={i} x={x + w * a} y={y + d * b} z={z + h} s={0.72} c={i % 2 ? W.sayur : W.daun} /> : <Bulat key={i} x={x + w * a} y={y + d * b} z={z + h - 1} r={w * 0.17} c={W[isi]} />
    ))}
  </g>
)
export const Toples = ({ x, y, z, r = 8, h = 20, isi }) => (
  <g><Tabung x={x} y={y} z={z} r={r} h={h} c="#E9EDE0" /><Tabung x={x} y={y} z={z} r={r - 0.6} h={h * 0.62} c={isi} /><Tabung x={x} y={y} z={z + h} r={r * 0.82} h={4} c={W.kayuTua} /></g>
)
export const Kelapa = ({ x, y, z = 0, s = 1 }) => {
  const [a, b] = P(x, y, z)
  const pelepah = [[-34, 2], [-29, -17], [-9, -30], [15, -28], [32, -12], [33, 7], [-15, 14], [16, 15]]
  return (
    <g transform={`translate(${a} ${b}) scale(${s})`}>
      <ellipse rx="13" ry="7" fill="#10372F" opacity=".16" /><path d="M-4 0C-3-30 1-52 7-76L12-75C7-50 5-28 5 0Z" fill={W.kayuTua} />
      <g transform="translate(9 -76)">
        {pelepah.map(([u, v], i) => <path key={i} d={`M0 0Q${u * 0.45} ${v - 13} ${u} ${v}Q${u * 0.5} ${v * 0.6 + 2} 0 0Z`} fill={i % 2 ? W.daun : W.sayur} />)}
        <circle cx="-3" cy="4" r="4" fill={W.kayu} /><circle cx="4" cy="5" r="4" fill={W.kayuTua} />
      </g>
    </g>
  )
}
export const Pohon = ({ x, y, z = 0, s = 1 }) => {
  const [a, b] = P(x, y, z)
  return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse rx="15" ry="8" fill="#10372F" opacity=".16" /><path d="M-3 0V-22H3V0Z" fill={W.kayuTua} /><circle cy="-34" r="19" fill={W.daun} /><circle cx="-4" cy="-38" r="14" fill={W.sayur} /><circle cx="-8" cy="-43" r="6" fill={W.daunMuda} /></g>
}
// Tokoh. kepala: caping | hijab | rambut | peci
export const Orang = ({ x, y, z = 0, baju, bawah = '#4B4A3F', kepala = 'rambut', penutup = W.emas, balik, celemek, bawa, s = 1.12 }) => {
  const [a, b] = P(x, y, z), kulit = '#B97C50'
  return (
    <g transform={`translate(${a} ${b}) scale(${balik ? -s : s} ${s})`}>
      <ellipse rx="12" ry="6" fill="#10372F" opacity=".18" />
      {kepala === 'hijab' ? <path d="M-8-24H8L10-2Q0 3-10-2Z" fill={bawah} /> : <path d="M-7-22H7L6-1H1.5L0-15-1.5-1H-6Z" fill={bawah} />}
      <path d="M-9-19C-11-34-8-41 0-41S11-34 9-19Q0-15-9-19Z" fill={baju} /><path d="M3-41C10-40 11-32 9-19Q6-17 2-17 6-28 3-41Z" fill="#10372F" opacity=".14" />
      {celemek && <path d="M-6-34H4L6-14Q-1-11-8-14Z" fill={W.krem} />}
      {bawa && <g><path d="M7-27H25L22-14H10Z" fill={W.kayu} /><path d="M7-27H25L24.3-23.5H7.8Z" fill={W.kayuTua} /><circle cx="12" cy="-29" r="4" fill={W.tomat} /><path d="M17-27C14-34 17-39 20-41 23-36 23-31 20-27Z" fill={W.sayur} /></g>}
      <path d="M-6-36Q-3-27 8-25" stroke={gelap(baju, 0.12)} strokeWidth="5.5" fill="none" strokeLinecap="round" /><circle cx="10" cy="-24.5" r="2.8" fill={kulit} />
      {kepala === 'hijab' ? <g><path d="M-9-36C-11-52-6-58 0-58S11-52 9-36Q0-31-9-36Z" fill={penutup} /><ellipse cx="2.5" cy="-47.5" rx="4.6" ry="5.6" fill={kulit} /></g> : (
        <g><rect x="-2" y="-44" width="4" height="6" fill="#A56B42" /><circle cy="-48" r="6.6" fill={kulit} />
          {kepala === 'caping' && <g><path d="M-16-49 0-63 16-49Q0-43-16-49Z" fill="#DDB976" /><path d="M0-63 16-49Q9-46 3-46Z" fill="#BE9552" /></g>}
          {kepala === 'rambut' && <path d="M-7-47C-8-56-2-57 1-56 7-56 8-50 6-49 2-52-3-52-4-50Q-4-46-5-45Z" fill="#33291F" />}
          {kepala === 'peci' && <path d="M-6.8-50-6-58Q0-60 6-58L6.8-50Q0-53-6.8-50Z" fill="#26302B" />}
        </g>)}
    </g>
  )
}
