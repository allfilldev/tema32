import type { ProcessStep } from '@/lib/types'

export const processSteps: ProcessStep[] = [
  { no: '01', when: '12 bulan', name: 'Konsultasi privat', line: 'Kami mendengarkan dulu: rencana, kebiasaan keluarga, dan hal yang tidak boleh terlewat.' },
  { no: '02', when: '11 bulan', name: 'Konsep dan proposal', line: 'Gambaran suasana, denah awal, dan perkiraan anggaran yang terbuka.' },
  { no: '03', when: '10 sampai 4 bulan', name: 'Kurasi vendor', line: 'Pilihan dan penawaran kami tunjukkan apa adanya. Keputusan tetap di tangan keluarga.' },
  { no: '04', when: '3 sampai 1 bulan', name: 'Rapat teknis', line: 'Rundown per menit, siapa memegang apa, dan rencana bila ada yang meleset.' },
  { no: '05', when: 'H-1', name: 'Gladi', line: 'Seluruh prosesi dicoba di lokasi bersama keluarga inti. Besok tinggal dijalani.' },
  { no: '06', when: 'Hari H', name: 'Pelaksanaan', line: 'Tim kami memegang rundown. Keluarga cukup hadir dan menyambut tamu.' },
]
