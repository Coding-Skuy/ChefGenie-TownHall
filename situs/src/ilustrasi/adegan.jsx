import { P, Bidang, Garis, Kotak, SisiKiri, SisiKanan, Lantai, Lempeng, Tabung, Bayang, AtapJoglo, Tenda, W, Bulat, Rumpun, Peti, Toples, Kelapa, Pohon, Orang } from './iso.jsx'

// Tiap adegan menempati petak 200 x 200.
const Petak = ({ warna = '#DCE5C3', sisi = '#A9B98A' }) => <Lempeng w={200} d={200} z={-16} h={16} r={24} c={sisi} atas={warna} />
const Setapak = ({ d }) => <Lantai><path d={d} fill="none" stroke="#F4E9CF" strokeWidth="26" strokeLinecap="round" /></Lantai>

function Sawah({ x, y, z, w, d }) {
  return (
    <g>
      <Lempeng {...{ x, y, z, w, d }} h={11} r={16} c="#94704C" atas="#7FA35A" />
      <Lantai x={x + 6} y={y + 6} z={z + 11}><rect width={w - 12} height={d - 12} rx="11" fill="#BFD9C4" /></Lantai>
      {Array.from({ length: Math.floor((d - 18) / 11) }, (_, i) => Array.from({ length: Math.floor((w - 18) / 10) }, (_, j) => {
        const [a, b] = P(x + 13 + j * 10, y + 14 + i * 11, z + 11)
        return <path key={`${i}-${j}`} d={`M${a} ${b}l-3-7M${a} ${b}v-9M${a} ${b}l3-7`} stroke={(i + j) % 3 ? '#5E8C45' : '#87A951'} strokeWidth="1.7" strokeLinecap="round" />
      }))}
    </g>
  )
}
const Lumbung = () => (
  <>
    <Petak />
    <Setapak d="M150 200V120" />
    <Sawah x={8} y={8} z={0} w={98} d={134} /><Sawah x={8} y={8} z={11} w={78} d={100} /><Sawah x={8} y={8} z={22} w={56} d={64} />
    <Kelapa x={112} y={14} s={0.95} />
    {/* lumbung padi panggung */}
    <Bayang x={155} y={60} r={42} />
    {[[126, 34], [178, 34], [126, 78], [178, 78]].map(([a, b]) => <Kotak key={a + b} x={a} y={b} w={6} d={6} h={18} c={W.kayuTua} />)}
    <Kotak x={122} y={30} z={18} w={66} d={58} h={5} c={W.kayuTua} /><Kotak x={127} y={35} z={23} w={56} d={48} h={30} c={W.kayu} />
    <SisiKiri x={127} y={83} z={53}>{[9, 18, 38, 47].map((a) => <path key={a} d={`M${a} 0V30`} stroke="#94704C" strokeWidth="1.5" />)}<rect x="20" y="6" width="16" height="24" fill="#6F4F34" /></SisiKiri>
    <AtapJoglo x={116} y={24} z={51} w={78} d={70} h={50} c="#A9764A" />
    <Orang x={96} y={158} kepala="caping" baju={W.hutan} bawa />
    <Peti x={122} y={112} isi="sayur" /><Peti x={158} y={112} isi="cabai" /><Peti x={128} y={146} isi="bawang" /><Peti x={164} y={146} isi="sayur" />
    <Orang x={186} y={186} kepala="rambut" baju={W.emas} balik />
  </>
)
function Lapak({ x, y, w, c, isi, penjual }) {
  const d = 58
  return (
    <g>
      <Bayang x={x + w / 2} y={y + d / 2} r={w * 0.52} />
      {[x, x + w - 4].map((a) => <Kotak key={a} x={a} y={y} w={4} d={4} h={78} c={W.kayuTua} />)}
      <Bidang f="#FFFCF5" p={[[x + 3, y + 2, 70], [x + w - 3, y + 2, 70], [x + w - 3, y + 2, 26], [x + 3, y + 2, 26]]} />
      {penjual}
      <Kotak x={x} y={y + 30} w={w} d={28} h={22} c={W.kayu} />
      <SisiKiri x={x} y={y + d} z={22}>{[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${w * k} 0V22`} stroke="#94704C" strokeWidth="1.5" />)}</SisiKiri>
      {isi.map((v, i) => <Peti key={v} x={x + 3 + (i * (w - 4)) / isi.length} y={y + 32} z={22} w={(w - 10) / isi.length} d={23} h={7} isi={v} />)}
      {[x, x + w - 4].map((a) => <Kotak key={a} x={a} y={y + d - 1} w={3} d={3} h={60} c={W.kayuTua} />)}
      <Tenda x={x - 5} y={y - 4} z={62} w={w + 10} d={d + 12} turun={22} n={7} c={c} />
    </g>
  )
}
const Pasaree = () => (
  <>
    <Petak />
    <Setapak d="M20 160H180" />
    <Lapak x={14} y={22} w={78} c={W.bata} isi={['tomat', 'sayur', 'jeruk']} penjual={<Orang x={52} y={42} kepala="hijab" penutup={W.hutan} baju={W.emas} />} />
    <Lapak x={112} y={22} w={76} c={W.hutan} isi={['bawang', 'kentang', 'cabai']} penjual={<Orang x={150} y={42} kepala="peci" baju="#F3E6CC" />} />
    <Peti x={16} y={98} w={26} d={22} isi="kentang" />
    <Orang x={92} y={138} kepala="hijab" penutup={W.bata} baju={W.bata} bawah="#6B3F31" bawa /><Orang x={152} y={132} kepala="rambut" baju={W.hutan} balik />
    <Rumpun x={182} y={182} s={1.2} /><Rumpun x={16} y={184} s={1.2} />
  </>
)
const Roda = ({ x, y, r = 14 }) => (
  <SisiKiri x={x} y={y} z={r}><circle r={r} fill="#FFF8E6" stroke="#3B3A31" strokeWidth="4" />{[0, 60, 120].map((s) => <path key={s} d={`M${-r} 0H${r}`} transform={`rotate(${s})`} stroke="#3B3A31" strokeWidth="1.8" />)}<circle r="3" fill="#3B3A31" /></SisiKiri>
)
const TitipO = () => (
  <>
    <Petak />
    <Setapak d="M14 164H186M58 164V90" />
    <Kelapa x={16} y={18} s={0.9} />
    <Kotak x={24} y={26} w={86} d={56} h={42} c={W.dinding} />
    <SisiKiri x={24} y={82} z={42}><rect x="28" y="9" width="18" height="33" fill="#94704C" /><circle cx="42" cy="27" r="1.5" fill={W.emas} /><rect x="56" y="11" width="20" height="16" fill="#94704C" /><rect x="58" y="13" width="16" height="12" fill="#BFD9C4" /><path d="M66 13V25" stroke="#94704C" strokeWidth="1.5" /></SisiKiri>
    <SisiKanan x={110} y={72} z={42}><rect y="11" width="26" height="16" fill="#6F4F34" /><rect x="2" y="13" width="22" height="12" fill="#A9C6B1" /></SisiKanan>
    <AtapJoglo x={13} y={14} z={41} w={108} d={80} h={44} />
    {/* daftar titipan di ponsel */}
    <Bayang x={160} y={52} r={24} />
    <Kotak x={138} y={46} w={46} d={6} h={84} c={W.tua} />
    <SisiKiri x={138} y={52} z={84}><rect x="4" y="6" width="38" height="70" rx="3" fill="#FFFCF5" /><rect x="4" y="6" width="38" height="13" rx="3" fill={W.hutan} />{[28, 41, 54].map((v, i) => <g key={v}><rect x="8" y={v} width="7" height="7" rx="2" fill={i < 2 ? W.daunMuda : '#E8DDC8'} />{i < 2 && <path d={`M9.5 ${v + 3.5}l1.5 1.8 2.8-3.3`} stroke="#fff" strokeWidth="1.4" fill="none" />}<path d={`M19 ${v + 3.5}H${36 - i * 3}`} stroke="#C9BB9C" strokeWidth="3" strokeLinecap="round" /></g>)}<rect x="8" y="66" width="30" height="6" rx="3" fill={W.emas} /></SisiKiri>
    <Orang x={32} y={112} kepala="hijab" penutup={W.emas} baju={W.bata} bawah="#7A4333" bawa />
    {/* gerobak sayur */}
    <Bayang x={136} y={130} r={38} />
    <Kotak x={104} y={108} z={14} w={66} d={38} h={22} c={W.hutan} />
    <Peti x={106} y={110} z={36} w={30} d={33} h={5} isi="sayur" /><Peti x={138} y={110} z={36} w={30} d={33} h={5} isi="tomat" />
    {[[104, 108], [167, 108], [104, 143], [167, 143]].map(([a, b]) => <Kotak key={a + b} x={a} y={b} z={36} w={3} d={3} h={36} c={W.kayuTua} />)}
    <Tenda x={98} y={102} z={70} w={78} d={50} turun={10} n={6} c={W.hutan} />
    <Garis c={W.kayuTua} t={5} p={[[104, 140, 32], [84, 140, 36]]} />
    <Roda x={120} y={148} /><Roda x={156} y={148} />
    <Orang x={82} y={156} kepala="caping" baju={W.emas} />
  </>
)
const Ruang = ({ c = W.dinding, t = 100 }) => (
  <g>
    <Lantai x={6} y={6}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 21 + 14} 4V184`} stroke="#94704C" strokeOpacity=".16" strokeWidth="1.5" />)}</Lantai>
    <Bidang f={c} p={[[8, 8, t], [192, 8, t], [192, 8, 0], [8, 8, 0]]} /><Bidang f="#E4D3B2" p={[[8, 8, t], [8, 192, t], [8, 192, 0], [8, 8, 0]]} />
    <Bidang f="#CDB88F" p={[[2, 2, t], [192, 2, t], [192, 8, t], [8, 8, t], [8, 192, t], [2, 192, t]]} />
    <Bidang f="#A98B60" p={[[192, 8, t], [192, 2, t], [192, 2, 0], [192, 8, 0]]} /><Bidang f="#BFA377" p={[[2, 192, t], [8, 192, t], [8, 192, 0], [2, 192, 0]]} />
  </g>
)
const Jendela = ({ x, z = 80 }) => <SisiKiri x={x} y={8} z={z}><rect width="46" height="38" fill={W.kayuTua} /><rect x="3" y="3" width="40" height="32" fill="#CFE2CF" /><path d="M3 35C12 20 20 26 27 18 33 14 40 22 43 24V35Z" fill={W.daunMuda} /><path d="M23 3V35" stroke={W.kayuTua} strokeWidth="2.5" /></SisiKiri>
// potong: dinding rendah, dipakai di gambar gabungan supaya petak belakang terlihat.
const Pawonee = ({ potong }) => (
  <>
    <Petak warna="#EBD9B8" sisi="#B79A6C" /><Ruang t={potong ? 40 : 100} />
    {!potong && <Jendela x={22} z={86} />}
    {!potong && <SisiKiri x={92} y={8} z={84}><path d="M0 0H84" stroke={W.kayuTua} strokeWidth="3" />{[10, 30, 50, 70].map((a, i) => <g key={a}><path d={`M${a} 0V${14}`} stroke="#5B5A50" strokeWidth="2" />{i % 2 ? <rect x={a - 4} y="13" width="8" height="12" rx="3" fill="#5B5A50" /> : <circle cx={a} cy="19" r="7" fill={W.kayu} />}</g>)}</SisiKiri>}
    <Kotak x={10} y={10} w={180} d={40} h={36} c="#7B8F5E" atas="#FFF8E6" />
    <SisiKiri x={10} y={50} z={36}>{[45, 90, 135].map((a) => <path key={a} d={`M${a} 3V36`} stroke={W.hutan} strokeOpacity=".5" strokeWidth="1.5" />)}{[38, 52, 128, 142].map((a) => <circle key={a} cx={a} cy="14" r="2" fill={W.emas} />)}</SisiKiri>
    <Toples x={26} y={22} z={36} isi="#E3C27B" h={18} /><Toples x={46} y={22} z={36} isi={W.bata} h={15} />
    <Bulat x={34} y={40} z={36} c={W.tomat} r={6} /><Bulat x={46} y={42} z={36} c={W.tomat} r={5.5} /><Rumpun x={62} y={38} z={36} s={0.95} />
    {/* kompor dan wajan */}
    <Kotak x={92} y={12} z={36} w={56} d={36} h={5} c="#4E544B" />
    {(() => { const [a, b] = P(120, 30, 41); return (
      <g transform={`translate(${a} ${b})`}>
        <path d="M-15-3q-3-7 1-11 0 5 4 6 0-7 5-10 1 7 5 8 1-6 5-8 0 7 4 9 2 4-1 6Z" fill={W.emas} />
        <path d="M27-20 52-31" stroke="#3B3A31" strokeWidth="6" strokeLinecap="round" /><path d="M-32-20C-29 1-15 6 0 6S29 1 32-20Z" fill="#3E443C" /><path d="M10-20H32C29 1 15 6 0 6 12 2 14-8 10-20Z" fill="#262C26" />
        <ellipse cy="-20" rx="32" ry="13" fill="#5E655B" /><ellipse cy="-19" rx="27" ry="10" fill="#2E342D" />
        <path d="M-20-20q2-10 9-9 2 6-1 10ZM2-17q0-13 8-14 5 8 0 15Z" fill={W.sayur} /><circle cx="-4" cy="-21" r="6" fill={W.tomat} /><circle cx="14" cy="-17" r="5" fill={W.jeruk} /><path d="M-13-15q6 3 13-1" stroke={W.cabai} strokeWidth="4" strokeLinecap="round" fill="none" />
        <g className="uap" stroke="#FFFCF5" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9"><path d="M-10-42c-7-8 7-13 0-23" /><path d="M8-46c-7-8 7-13 0-23" /></g>
      </g>) })()}
    <Bulat x={168} y={30} z={36} c={W.jeruk} r={7} /><Bulat x={180} y={36} z={36} c={W.jeruk} r={6} />
    <Orang x={86} y={82} kepala="hijab" penutup={W.hutan} baju={W.bata} bawah="#6B3F31" celemek s={1.25} />
    {/* meja makan */}
    <Bayang x={136} y={138} r={42} />
    {[[104, 162], [164, 162], [164, 114]].map(([a, b]) => <Kotak key={a + b} x={a} y={b} w={5} d={5} h={25} c={W.kayuTua} />)}
    <Kotak x={98} y={108} z={25} w={76} d={62} h={5} c={W.kayu} />
    {[[118, 126, W.sayur], [154, 126, W.jeruk], [136, 152, W.tomat]].map(([a, b, c]) => <g key={a + c}><Tabung x={a} y={b} z={30} r={11} h={3} c="#FFFCF5" atas="#FFFCF5" /><Bulat x={a - 3} y={b} z={33} r={4.5} c={c} /><Bulat x={a + 4} y={b + 2} z={33} r={4} c={W.kentang} /></g>)}
    <Orang x={40} y={150} kepala="rambut" baju={W.emas} s={0.86} />
  </>
)
const Pedaree = ({ potong }) => (
  <>
    <Petak warna="#EBD9B8" sisi="#B79A6C" /><Ruang c="#EFE4CB" t={potong ? 40 : 108} />
    {/* rak stok */}
    <Kotak x={52} y={10} w={134} d={28} h={26} c="#7B8F5E" />
    <SisiKiri x={52} y={38} z={26}>{[45, 90].map((a) => <path key={a} d={`M${a} 2V26`} stroke={W.hutan} strokeOpacity=".5" strokeWidth="1.5" />)}{[38, 52, 97].map((a) => <circle key={a} cx={a} cy="12" r="2" fill={W.emas} />)}</SisiKiri>
    {[[70, '#F1E3BF'], [94, W.bata], [118, W.daunMuda], [142, W.emas], [168, '#A56B42']].map(([a, c]) => <Toples key={a} x={a} y={24} z={26} isi={c} h={19} />)}
    {potong && [52, 182].map((a) => <Kotak key={a} x={a} y={32} z={26} w={4} d={4} h={32} c={W.kayuTua} />)}
    <Kotak x={52} y={10} z={58} w={134} d={26} h={4} c={W.kayu} />
    <Toples x={68} y={22} z={62} isi={W.emas} h={16} /><Toples x={90} y={22} z={62} isi="#F1E3BF" h={16} />
    <Peti x={106} y={12} z={62} w={32} d={22} h={9} isi="kentang" /><Peti x={146} y={12} z={62} w={32} d={22} h={9} isi="bawang" />
    {/* kulkas */}
    <Kotak x={10} y={64} w={40} d={48} h={92} c="#DCE3D3" />
    <SisiKanan x={50} y={112} z={92}><path d="M0 32H48" stroke={W.hutan} strokeOpacity=".5" strokeWidth="2" /><path d="M7 12V24M7 40V60" stroke={W.hutan} strokeWidth="3" strokeLinecap="round" /><rect x="20" y="42" width="20" height="24" fill="#FFFCF5" />{[48, 54, 60].map((v) => <path key={v} d={`M23 ${v}H36`} stroke={W.daunMuda} strokeWidth="2" />)}</SisiKanan>
    {/* meja catat */}
    <Bayang x={138} y={128} r={40} />
    {[[106, 148], [168, 148], [168, 104]].map(([a, b]) => <Kotak key={a + b} x={a} y={b} w={5} d={5} h={25} c={W.kayuTua} />)}
    <Kotak x={100} y={98} z={25} w={78} d={60} h={5} c={W.kayu} />
    <Peti x={104} y={104} z={30} w={32} d={28} h={12} isi="sayur" /><Peti x={142} y={104} z={30} w={30} d={26} h={12} isi="tomat" />
    <Lantai x={112} y={138} z={30.5}><rect width="26" height="16" fill="#FFFCF5" /><path d="M4 5H20M4 10H16" stroke={W.daunMuda} strokeWidth="2" /></Lantai>
    <Bulat x={156} y={146} z={30} c={W.jeruk} r={6} />
    <Orang x={74} y={142} kepala="rambut" baju={W.hutan} celemek s={1.2} />
  </>
)
const Titeny = () => {
  const lalu = [[14, 62], [34, 52], [54, 57], [74, 38], [94, 43]], depan = [[94, 43], [112, 30], [130, 22]]
  const garis = (a) => a.map((p) => p.join()).join(' ')
  return (
    <>
      <Petak />
      <Setapak d="M20 170H180" />
      <Pohon x={14} y={20} s={0.95} />
      <Bayang x={106} y={44} r={64} />
      <Kotak x={32} y={36} w={150} d={10} h={104} c={W.tua} />
      <SisiKiri x={32} y={46} z={104}>
        <rect x="5" y="6" width="140" height="78" rx="4" fill={W.hutan} />
        {[24, 42, 60].map((v) => <path key={v} d={`M14 ${v}H136`} stroke="#FAF5E9" strokeOpacity=".16" strokeWidth="1.3" />)}
        <path d={`M14 74L${garis(lalu).replaceAll(' ', 'L')}L94 74Z`} fill={W.daunMuda} opacity=".3" />
        <polyline points={garis(lalu)} fill="none" stroke="#FAF5E9" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" /><polyline points={garis(depan)} fill="none" stroke={W.emas} strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
        {lalu.map(([a, b]) => <circle key={a} cx={a} cy={b} r="3.6" fill="#FAF5E9" />)}<circle cx="130" cy="22" r="6" fill={W.emas} />
      </SisiKiri>
      {[[40, 22, W.daunMuda], [68, 32, W.daunMuda], [96, 27, W.daunMuda], [124, 44, W.hutan], [152, 56, W.emas]].map(([a, h, c]) => <g key={a}><Bayang x={a + 9} y={96} r={15} /><Kotak x={a} y={86} w={18} d={18} h={h} c={c} /></g>)}
      <Peti x={16} y={132} isi="cabai" />
      <Orang x={84} y={156} kepala="rambut" baju={W.emas} /><Orang x={146} y={150} kepala="caping" baju={W.hutan} balik />
      <Rumpun x={184} y={182} s={1.2} />
    </>
  )
}
export const adegan = { lumbung: Lumbung, pasaree: Pasaree, titipo: TitipO, pedaree: Pedaree, pawonee: Pawonee, titeny: Titeny }

export function Diorama({ slug, label }) {
  const A = adegan[slug]
  return <svg className="diorama" viewBox="-184 -118 368 346" role="img" aria-label={label}><Lantai x={8} y={8} z={-20}><rect width="200" height="200" rx="26" fill="#10372F" opacity=".12" /></Lantai><A /></svg>
}

// Enam petak dalam satu putaran: hulu ke hilir, lalu wawasan kembali ke hulu.
const JX = 236, JY = 262
const letak = { lumbung: [0, 0], pasaree: [1, 0], titipo: [2, 0], titeny: [0, 1], pawonee: [1, 1], pedaree: [2, 1] }
const Titian = ({ x, y, w, d }) => <Lempeng x={x} y={y} z={-14} w={w} d={d} h={8} r={5} c="#C9A45C" atas="#F2D590" />
// Papan nama: baris belakang di kanan atas, baris depan di kiri bawah.
const Papan = ({ s, teks }) => {
  const [i, j] = letak[s]
  const a = j ? P(i * JX + 88, JY + 200, -8) : P(i * JX + (i === 2 ? 190 : 168), 0, 0)
  const b = j ? [a[0] - 34, a[1] + 58] : [a[0] + (i === 2 ? 0 : 44), a[1] - 92]
  return (
    <g className="papan">
      <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#174B3D" strokeWidth="2.5" /><circle cx={a[0]} cy={a[1]} r="5" fill="#174B3D" />
      <g transform={`translate(${b[0]} ${b[1]})`}><g className="papan-isi"><rect x="-62" y="-21" width="124" height="42" rx="21" fill="#174B3D" /><text y="7.5" textAnchor="middle" fill="#FAF5E9">{teks}</text></g></g>
    </g>
  )
}
export function Ekosistem({ nama, label }) {
  const urut = ['lumbung', 'pasaree', 'titeny', 'titipo', 'pawonee', 'pedaree']
  const jalur = [[100, 100], [100 + 2 * JX, 100], [100 + 2 * JX, 100 + JY], [100, 100 + JY]]
  return (
    <svg className="ekosistem" viewBox="-446 -112 1086 762" role="img" aria-label={label}>
      <Lantai x={-12} y={-12} z={-34}><rect width={JX * 2 + 252} height={JY + 252} rx="52" fill="#10372F" opacity=".1" /></Lantai>
      <Lempeng x={-26} y={-26} z={-34} w={JX * 2 + 252} d={JY + 252} h={18} r={48} c="#DCCBA4" atas="#F1E6CB" />
      {[0, 1].flatMap((i) => [0, JY].map((y) => <Titian key={`${i}${y}`} x={i * JX + 194} y={y + 84} w={48} d={32} />))}
      {[0, 2 * JX].map((x) => <Titian key={x} x={x + 84} y={194} w={32} d={74} />)}
      <Lantai z={-5.5}><polygon className="arus" points={jalur.map((p) => p.join()).join(' ')} fill="none" stroke="#174B3D" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" /></Lantai>
      {urut.map((s) => { const [i, j] = letak[s], A = adegan[s], [a, b] = P(i * JX, j * JY); return <g key={s} transform={`translate(${a} ${b})`}><A potong /></g> })}
      {urut.map((s) => <Papan key={s} s={s} teks={nama[s]} />)}
    </svg>
  )
}
