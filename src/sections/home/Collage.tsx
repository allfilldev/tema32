import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Photo } from '@/components/ui/Photo'
import { cn } from '@/lib/cn'

/** Satuan yang mengecil mengikuti lebar layar di bawah 1440 px, supaya kolase tetap proporsional. */
const u = (n: number) => `calc(${n} * min(1px, 100vw / 1440))`

const desktop = [
  { src: 'kolase-1', style: { left: u(96), top: u(56), width: u(210), height: u(280) }, plx: 8 },
  { src: 'kolase-2', style: { left: u(360), top: u(470), width: u(150), height: u(200) }, plx: 14 },
  { src: 'kolase-3', style: { right: u(120), top: u(56), width: u(380), height: u(214) }, plx: 5 },
  { src: 'kolase-4', style: { right: u(340), top: u(480), width: u(170), height: u(170) }, plx: 12 },
  { src: 'kolase-5', style: { right: u(72), top: u(350), width: u(200), height: u(250) }, plx: 9 },
]

const mobile = [
  { src: 'kolase-1', className: 'left-6 top-10 h-[200px] w-[150px]' },
  { src: 'kolase-4', className: 'right-6 top-[72px] size-[140px]' },
  { src: 'kolase-3', className: 'right-6 bottom-9 h-[90px] w-[160px]' },
]

/** Kolase 5 foto tersebar (3 di HP) dengan "Tidak ada yang kebetulan." Foto dekoratif, alt kosong. */
export function Collage() {
  return (
    <section data-tone="dark" className="on-dark relative h-[520px] overflow-clip bg-plum-900 text-on-plum lg:h-auto">
      <div className="relative mx-auto hidden max-w-[1440px] lg:block" style={{ height: u(680), minHeight: 520 }}>
        {desktop.map((p, n) => (
          <div key={p.src} className="absolute" style={p.style}>
            <Photo src={`/images/beranda/${p.src}.webp`} alt="" tone="dark" sizes="400px" className="size-full" reveal delay={n * 120} parallax={p.plx} />
          </div>
        ))}
        <Content className="absolute top-1/2 left-1/2 w-[640px] -translate-x-1/2 -translate-y-1/2 items-center text-center" />
      </div>
      <div className="lg:hidden">
        {mobile.map((p, n) => (
          <div key={p.src} className={cn('absolute', p.className)}>
            <Photo src={`/images/beranda/${p.src}.webp`} alt="" tone="dark" sizes="160px" className="size-full" reveal delay={n * 120} />
          </div>
        ))}
        <Content className="absolute inset-x-6 top-[268px]" />
      </div>
    </section>
  )
}

function Content({ className }: { className?: string }) {
  return (
    <div className={cn('z-10 flex flex-col gap-3 lg:gap-5', className)}>
      <RevealText as="h2" text="Tidak ada yang kebetulan." className="font-display text-[48px] leading-[1.04] font-light tracking-[-0.02em] lg:text-[84px] lg:leading-[1.02] lg:font-extralight lg:tracking-[-0.03em]" />
      <Reveal as="p" delay={200} className="t-body max-w-[150px] text-[15px] text-on-plum-muted lg:max-w-none lg:text-[17px]">
        Setiap kursi, cahaya, dan jeda kami pikirkan sebelum tamu datang.
      </Reveal>
    </div>
  )
}
