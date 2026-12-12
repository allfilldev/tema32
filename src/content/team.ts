import type { TeamMember } from '@/lib/types'

export const team: TeamMember[] = [
  {
    name: 'Ratri Anindita',
    role: 'Founder dan Creative Director',
    bio: 'Memimpin konsep dan desain setiap acara, dan selalu ada di setiap hari H.',
    image: '/images/tentang/tim-ratri.webp',
    alt: 'Ratri Anindita, perempuan 40-an berblazer gelap, latar abu terang',
    size: 'large',
  },
  {
    name: 'Bagas Pradipta',
    role: 'Lead Planner',
    bio: 'Orang yang Anda hubungi sehari-hari, dari rapat pertama sampai rundown hari H.',
    image: '/images/tentang/tim-bagas.webp',
    alt: 'Bagas Pradipta, laki-laki 30-an berkemeja gelap, latar abu terang',
    size: 'large',
  },
  { name: 'Maya Larasati', role: 'Design Lead', image: '/images/tentang/tim-maya.webp', alt: 'Potret Maya Larasati', size: 'small' },
  { name: 'Sri Rahayu', role: 'Penasihat Adat Jawa dan Sunda', image: '/images/tentang/tim-sri.webp', alt: 'Potret Sri Rahayu', size: 'small' },
  { name: 'Andra Wicaksono', role: 'Operations Lead', image: '/images/tentang/tim-andra.webp', alt: 'Potret Andra Wicaksono', size: 'small' },
]

export const founder = {
  member: team[0],
  image: '/images/beranda/founder.webp',
  alt: 'Ratri Anindita, founder Ikrar, duduk di studio terang',
  quote: 'Pernikahan yang baik terasa ringan bagi keluarga. Beratnya biar kami yang pikul.',
}
