import localFont from 'next/font/local'

/** Jost self-host (variable, dipakai 400 dan 500). Di-preload (PRD 10). */
export const jost = localFont({
  src: [{ path: './Jost-Variable.woff2', weight: '400 500', style: 'normal' }],
  variable: '--font-jost',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})
