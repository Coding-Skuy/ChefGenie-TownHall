// Logo tiap tim, dari profil tim GitHub. Lihat logo/README.md.
const berkas = import.meta.glob('../../logo/*.webp', { eager: true, import: 'default' })
export const logo = (slug) => berkas[`../../logo/${slug}.webp`]
export const Lambang = ({ n = 'chefgenie' }) => <img className="lambang" src={logo(n.toLowerCase())} alt="" width="44" height="44" />
