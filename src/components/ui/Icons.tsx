type P = { className?: string; size?: number }

export function ArrowRight({ className, size = 20 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" className={className}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  )
}

export function ArrowLeft({ className, size = 20 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" className={className}>
      <path d="M16 10H4M9 5l-5 5 5 5" />
    </svg>
  )
}

export function Close({ className, size = 22 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" className={className}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}

export function Plus({ className, size = 20 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" className={className}>
      <path d="M10 3v14M3 10h14" />
    </svg>
  )
}

export function Pause({ className, size = 14 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <rect x="3" y="2" width="2" height="10" />
      <rect x="9" y="2" width="2" height="10" />
    </svg>
  )
}

export function Play({ className, size = 14 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M3.5 2v10l8-5z" />
    </svg>
  )
}
