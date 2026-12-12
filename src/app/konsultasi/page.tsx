import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { ConsultationForm } from '@/sections/consultation/ConsultationForm'

export const metadata: Metadata = pageMeta({
  title: 'Konsultasi Privat',
  description: 'Ceritakan rencana pernikahan Anda dalam tiga langkah singkat, lalu kirim lewat WhatsApp untuk menjadwalkan konsultasi privat tanpa biaya.',
  path: '/konsultasi',
})

export default function KonsultasiPage() {
  return <ConsultationForm />
}
