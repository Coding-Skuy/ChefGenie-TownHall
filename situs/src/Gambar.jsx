// Ilustrasi sederhana per divisi. Cahaya datang dari kiri atas.
const Lantai = ({ c }) => <ellipse cx="240" cy="338" rx="194" ry="16" fill={c.gelap} opacity=".14" />
const Daun = ({ x, y, r = 0, f = '#4C9A4F' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 0C-26-22-24-62 0-84 24-62 26-22 0 0Z" fill={f} />
    <path d="M0 0C26-22 24-62 0-84Z" fill="#000" opacity=".12" />
    <path d="M0 4V-68" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" />
  </g>
)
const Cabai = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-9 0C-12 34-4 58 12 74 10 50 14 24 9 0Z" fill="#D0342C" />
    <path d="M-4 6C-6 28-2 44 4 54" stroke="#fff" strokeOpacity=".45" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M-11 2Q0-10 11 2ZM0-4Q0-16 8-20" fill="#3E7F3A" stroke="#3E7F3A" strokeWidth="4" strokeLinecap="round" />
  </g>
)
const Bawang = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-40C4-24 30-18 30 6 30 24 16 32 0 32S-30 24-30 6C-30-18-4-24 0-40Z" fill="#A83E63" />
    <path d="M0-40C4-24 30-18 30 6 30 24 16 32 0 32 16 14 14-14 0-40Z" fill="#7E2748" />
    <path d="M-14-8Q-22 4-14 20" stroke="#fff" strokeOpacity=".45" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)
const Tomat = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="27" fill="#D9432F" /><path d="M10-25A27 27 0 0 1-8 26 34 34 0 0 0 10-25Z" fill="#A92C1D" opacity=".7" />
    <path d="M0-20-12-28-3-29 0-38 4-29 13-27Z" fill="#3E7F3A" /><ellipse cx="-11" cy="-9" rx="5" ry="8" fill="#fff" opacity=".4" transform="rotate(30 -11 -9)" />
  </g>
)
const Roda = ({ x, y, r = 36 }) => (
  <g transform={`translate(${x} ${y})`} stroke="#3A332C" fill="none">
    <circle r={r} strokeWidth="8" fill="#fff" fillOpacity=".5" />
    {[0, 45, 90, 135].map((a) => <path key={a} d={`M${-r} 0H${r}`} transform={`rotate(${a})`} strokeWidth="3" />)}
    <circle r="6" fill="#3A332C" />
  </g>
)
const Tenda = ({ x, y, w, n, c }) => Array.from({ length: n }, (_, i) => {
  const l = w / n, a = x + i * l
  return <path key={i} d={`M${a} ${y}h${l}v44a${l / 2} ${l / 2} 0 0 1-${l} 0Z`} fill={i % 2 ? '#fff' : c.utama} />
})

const adegan = {
  lumbung: () => <>
    <Daun x={120} y={226} r={-22} /><Daun x={158} y={222} r={-6} f="#5FAE57" /><Daun x={196} y={226} r={14} />
    <Cabai x={246} y={168} r={14} /><Cabai x={280} y={160} r={-8} /><Cabai x={226} y={180} r={34} />
    <Bawang x={326} y={204} /><Bawang x={370} y={210} s={0.85} />
    <rect x="80" y="216" width="320" height="120" rx="6" fill="#8A5A2F" />
    {[222, 261, 300].map((y) => <g key={y}><rect x="72" y={y} width="336" height="31" rx="4" fill="#C98F52" /><rect x="72" y={y + 23} width="336" height="8" rx="4" fill="#A97138" /></g>)}
    {[92, 370].map((x) => <g key={x}><rect x={x} y="214" width="20" height="122" rx="3" fill="#B67D42" />{[237, 276, 315].map((y) => <circle key={y} cx={x + 10} cy={y} r="3" fill="#6B431F" />)}</g>)}
    <g transform="rotate(-4 240 276)"><rect x="180" y="250" width="120" height="50" rx="5" fill="#FFF8E6" /><text x="240" y="282" textAnchor="middle" fontSize="20" fontWeight="700" fill="#4A331C">Grade A</text></g>
  </>,
  titipo: ({ c }) => <>
    <path d="M100 92V214M380 92V214" stroke="#7A5431" strokeWidth="9" />
    <Daun x={150} y={214} r={-14} /><Daun x={180} y={214} r={8} f="#5FAE57" /><Tomat x={232} y={190} /><Tomat x={278} y={194} s={0.85} /><Bawang x={330} y={186} s={0.9} />
    <Tenda x={76} y={62} w={328} n={8} c={c} /><rect x="70" y="50" width="340" height="16" rx="6" fill={c.gelap} />
    <rect x="80" y="210" width="320" height="86" rx="8" fill={c.utama} /><path d="M80 272H400V288a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8Z" fill={c.gelap} opacity=".45" />
    <rect x="72" y="204" width="336" height="14" rx="5" fill={c.aksen} />
    <text x="240" y="257" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff">Titip di sini</text>
    <path d="M400 226H446" stroke="#7A5431" strokeWidth="10" strokeLinecap="round" /><Roda x={148} y={300} /><Roda x={332} y={300} />
  </>,
  pasaree: ({ c }) => <>
    <rect x="86" y="110" width="308" height="226" fill="#fff" opacity=".75" /><path d="M86 90V336M394 90V336" stroke="#7A5431" strokeWidth="11" />
    <Tenda x={62} y={66} w={356} n={8} c={c} /><rect x="56" y="52" width="368" height="18" rx="6" fill={c.gelap} />
    <path d="M150 116V140M330 116V140" stroke="#7A5431" strokeWidth="3" /><rect x="128" y="138" width="224" height="42" rx="6" fill={c.aksen} /><text x="240" y="166" textAnchor="middle" fontSize="21" fontWeight="700" fill="#3B2500">Produk lokal</text>
    <Tomat x={132} y={236} /><Tomat x={174} y={238} /><Tomat x={153} y={214} s={0.9} />
    <Bawang x={222} y={234} /><Bawang x={262} y={236} s={0.9} />
    <rect x="304" y="204" width="34" height="56" rx="7" fill="#E7B34B" /><rect x="308" y="194" width="26" height="13" rx="3" fill="#7A5431" /><rect x="304" y="222" width="34" height="20" fill="#FFF8E6" />
    <rect x="350" y="214" width="30" height="46" rx="7" fill="#9C5A3C" /><rect x="353" y="205" width="24" height="12" rx="3" fill="#5C3019" /><rect x="350" y="228" width="30" height="17" fill="#FFF8E6" />
    <rect x="72" y="258" width="336" height="80" rx="5" fill="#C98F52" /><rect x="64" y="254" width="352" height="14" rx="5" fill="#8A5A2F" />{[156, 240, 324].map((x) => <path key={x} d={`M${x} 268V338`} stroke="#8A5A2F" strokeWidth="3" />)}
  </>,
  pawonee: ({ c }) => <>
    {[180, 226, 272].map((x) => <path key={x} d={`M${x} 118c-16-20 16-30 0-54`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" />)}
    <Daun x={150} y={222} r={-32} f="#5FAE57" /><Tomat x={194} y={196} /><Cabai x={246} y={146} r={16} /><Daun x={272} y={218} r={20} /><Tomat x={306} y={204} s={0.85} />
    <path d="M356 214 452 180" stroke="#3A332C" strokeWidth="17" strokeLinecap="round" /><path d="M404 197 452 180" stroke="#8A5A2F" strokeWidth="17" strokeLinecap="round" />
    <path d="M76 212H372C366 278 306 306 224 306S82 278 76 212Z" fill="#4B443D" /><path d="M300 212H372C366 278 306 306 224 306 280 290 300 256 300 212Z" fill="#2C2722" />
    <rect x="66" y="204" width="316" height="15" rx="7.5" fill="#6A6158" /><path d="M108 236Q118 268 150 282" stroke="#fff" strokeOpacity=".3" strokeWidth="7" fill="none" strokeLinecap="round" />
    {[166, 206, 246, 286].map((x, i) => <path key={x} d={`M${x} 340c-15-8-12-24 0-34 12 10 15 26 0 34Z`} fill={i % 2 ? c.utama : '#F2A03D'} />)}
  </>,
  pedaree: ({ c }) => {
    const Toples = ({ x, y, h, isi, f, t }) => <g><rect x={x} y={y - 92} width="66" height="92" rx="10" fill="#fff" opacity=".85" /><path d={`M${x + 5} ${y - h}H${x + 61}V${y - 12}a7 7 0 0 1-7 7H${x + 12}a7 7 0 0 1-7-7Z`} fill={f} /><rect x={x + 5} y={y - 104} width="56" height="16" rx="5" fill="#8A5A2F" /><rect x={x + 10} y={y - 46} width="46" height="22" rx="3" fill="#FFF8E6" /><text x={x + 33} y={y - 30} textAnchor="middle" fontSize="13" fontWeight="700" fill="#3A332C">{isi}</text><path d={`M${x + 12} ${y - 80}V${y - 54}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />{t && <g><circle cx={x + 62} cy={y - 96} r="15" fill={c.aksen} /><path d={`M${x + 62} ${y - 104}v9m0 5v1`} stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>}</g>
    return <>
      <rect x="66" y="40" width="348" height="298" rx="10" fill="#A97138" /><rect x="80" y="54" width="320" height="270" fill="#6F4825" />
      <Toples x={98} y={182} h={74} isi="Beras" f="#F1E7D0" /><Toples x={180} y={182} h={58} isi="Gula" f="#E9D3A2" /><Toples x={262} y={182} h={22} isi="Garam" f="#fff" t />
      <rect x="80" y="182" width="320" height="14" fill="#C98F52" />
      <Daun x={128} y={308} r={-16} /><Daun x={154} y={308} r={6} f="#5FAE57" /><Tomat x={214} y={282} /><Tomat x={262} y={284} s={0.9} /><Bawang x={318} y={278} /><Bawang x={362} y={282} s={0.8} />
      <rect x="80" y="310" width="320" height="14" fill="#C98F52" />
    </>
  },
  titeny: ({ c }) => <>
    <path d="M150 336 176 280M330 336 304 280" stroke="#7A5431" strokeWidth="11" strokeLinecap="round" />
    <rect x="58" y="48" width="364" height="240" rx="12" fill="#8A5A2F" /><rect x="72" y="62" width="336" height="212" rx="4" fill="#2F4A3A" />
    <text x="94" y="96" fontSize="19" fontWeight="700" fill="#fff">Harga cabai</text>
    <path d="M96 116V244H386" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" />
    <path d="M100 214 144 190 188 204 232 158 276 172" stroke="#fff" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M276 172 320 140 372 122" stroke="#F4C542" strokeWidth="6" strokeDasharray="3 13" fill="none" strokeLinecap="round" />
    {[[144, 190], [188, 204], [232, 158], [276, 172]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#fff" />)}<circle cx="372" cy="122" r="10" fill="#F4C542" />
    <text x="372" y="102" textAnchor="middle" fontSize="15" fontWeight="600" fill="#F4C542">Besok?</text>
    <text x="100" y="264" fontSize="13" fill="#fff" fillOpacity=".8">Contoh gambar</text>
    <Cabai x={398} y={262} r={18} /><Cabai x={426} y={266} r={-6} />
  </>,
}
// Suasana pasar untuk halaman induk: lapak, gerobak, dan peti panen.
export function GambarPasar({ divisi, c, label }) {
  const taruh = (slug, x, y, w) => {
    const Adegan = adegan[slug], warna = divisi[slug].warna
    return <svg x={x} y={y} width={w} height={(w * 330) / 420} viewBox="40 30 420 330"><Lantai c={c} /><Adegan c={warna} /></svg>
  }
  return <svg viewBox="0 0 560 430" role="img" aria-label={label}>{taruh('pasaree', 0, 0, 340)}{taruh('titipo', 250, 66, 310)}{taruh('lumbung', 90, 216, 270)}</svg>
}
export default function Gambar({ slug, c, label }) {
  const Adegan = adegan[slug]
  return <svg viewBox="40 30 420 330" role="img" aria-label={label}><Lantai c={c} /><Adegan c={c} /></svg>
}
