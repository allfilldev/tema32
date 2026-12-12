/** Rp150.000.000 */
export function formatRupiah(value: number): string {
  return 'Rp' + value.toLocaleString('id-ID')
}

/** Rp150 juta, Rp1,5 miliar. Untuk kalimat, bukan tabel. */
export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000_000) return `Rp${(value / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} miliar`
  if (value >= 1_000_000) return `Rp${(value / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta`
  return formatRupiah(value)
}

/** 1500 menjadi "1.500". */
export function formatNumber(value: number): string {
  return value.toLocaleString('id-ID')
}

/** Salam berdasarkan jam perangkat (PRD 7.6): sebelum 11 pagi, sebelum 15 siang, sebelum 18 sore, selain itu malam. */
export function greetingByHour(hour: number): 'pagi' | 'siang' | 'sore' | 'malam' {
  if (hour < 11) return 'pagi'
  if (hour < 15) return 'siang'
  if (hour < 18) return 'sore'
  return 'malam'
}
