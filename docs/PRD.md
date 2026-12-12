# PRD: Ikrar

12 Desember 2026 · Alan

Tema showcase All Fill Dev kategori Company Profile: website Wedding Organizer kelas atas dengan brand mock **Ikrar** dan tagline **"Satu hari. Dijaga sepenuhnya."** Dokumen ini adalah acuan build. Siapa pun yang mengerjakan (Claude Code atau developer tim) harus bisa membangun situs hanya dari PRD ini, canvas mockup, dan storyboard motion.

## 1. Sumber kebenaran

Kalau ada perbedaan antar sumber, urutan prioritasnya:

| Prioritas | Sumber | Isi | Lokasi |
| --- | --- | --- | --- |
| 1 | PRD ini | Arsitektur, route, model konten, aturan, kriteria selesai | `ikrar/PRD-Ikrar.md` di project Menyala |
| 2 | Canvas mockup | Layout, copy final, warna, ukuran, data mock, foto | https://claude.ai/artifact/6apoGJ6ibURTX2sH7yvnUM (versi `1797047305-7fce`) |
| 3 | Storyboard motion | Semua animasi, urutan load, aturan HP dan reduced motion | `ikrar/Storyboard-Motion-Ikrar.md` di project Menyala |
| 4 | Dokumen prompt aset | Nama file foto, rasio, ukuran akhir | `ikrar/Prompt-Generate-Gambar-Ikrar.md` di project Menyala |
| Arsip | Storyboard awal | Token desain dan alasan keputusan. Struktur Beranda, sapaan "kalian", dan catatan motionnya sudah usang | `ikrar/Storyboard-Ikrar.md` |
| Arsip | Riset referensi | Pola dari 4 referensi | `ikrar/Riset-Referensi-Ikrar.md` |

Aset foto final: `ikrar-assets.zip` (48 file webp, sudah dicrop dan dinamai sesuai slot). File mentah Flow disimpan di `Company-Profile/_assets/ikrar/`.

## 2. Cara membaca canvas

### 2.1 Akses

- **Lewat browser:** buka link canvas. Page "Ikrar · Desktop" berisi 6 halaman dan 2 komponen, page "Varian hero" berisi 3 varian (A dipakai, B dan C arsip), page "Versi HP" berisi Beranda dan Konsultasi untuk HP. Tombol Play menjalankan alur dengan link antar halaman, slider, filter, accordion, lightbox, dan form.
- **Lewat tools (Claude Code dengan MCP artifacts):**
  - `list_files` dengan slug `2d36b1ad-cf94-44b3-a7d8-c876e67df30e` untuk daftar file.
  - `read_file` dengan `path` misalnya `project/Main.dc.html` untuk membaca satu artboard.
  - `project/canvas.json` berisi posisi, ukuran, dan judul tiap artboard.
- **Link langsung ke artboard:** `https://claude.ai/artifact/6apoGJ6ibURTX2sH7yvnUM#artboard-<nama tanpa .dc.html>`, misalnya `#artboard-Main`.

### 2.2 Peta artboard ke route

| Artboard | Judul di canvas | Route / komponen | Lebar |
| --- | --- | --- | --- |
| `Header.dc.html` | Komponen · Header | `components/layout/Header.tsx` | 1440 |
| `Footer.dc.html` | Komponen · Footer | `components/layout/Footer.tsx` | 1440 |
| `Main.dc.html` | Beranda | `/` | 1440 |
| `Layanan.dc.html` | Layanan | `/layanan` | 1440 |
| `RealWeddings.dc.html` | Real Weddings | `/real-weddings` | 1440 |
| `Cerita.dc.html` | Detail cerita · Rara dan Aditya | `/real-weddings/[slug]` | 1440 |
| `Tentang.dc.html` | Tentang | `/tentang` | 1440 |
| `Konsultasi.dc.html` | Konsultasi Privat | `/konsultasi` | 1440 |
| `HeroA.dc.html` | Hero A · Foto Penuh | Hero Beranda (sudah sama dengan isi `Main`) | 1440 |
| `HeroB.dc.html`, `HeroC.dc.html` | Varian arsip | Tidak dibangun | 1440 |
| `M-Beranda.dc.html` | HP · Beranda | Acuan responsif `/` di bawah 768 px | 390 |
| `M-Konsultasi.dc.html` | HP · Konsultasi Privat | Acuan responsif `/konsultasi` di bawah 768 px | 390 |

Halaman lain (Layanan, Real Weddings, Detail cerita, Tentang) tidak punya artboard HP. Versi HP-nya mengikuti aturan responsif di bagian 7.4.

### 2.3 Format file `.dc.html`

Setiap artboard adalah satu file HTML dengan template mirip JSX. Yang perlu diketahui saat menerjemahkan ke React:

- **Markup** ada di dalam `<x-dc>`. Gaya ditulis inline (`style="..."`); beberapa kelas bantu (`.wrap`, `.lbl`, `.h2`, `.tx`, `.btn`, `.lnk`) didefinisikan di `<helmet><style>`. Terjemahkan ke utility Tailwind dan token bagian 5, jangan salin inline style mentah.
- **Data mock** (layanan, langkah proses, testimoni, FAQ, opsi form, template pesan WhatsApp) ada di `<script type="text/x-dc">` pada method `renderVals()`. Pindahkan ke file `src/content/*` (bagian 6).
- `{{ nama }}` adalah nilai dari `renderVals()`. `<sc-for list="{{ x }}" as="item">` adalah perulangan (`.map`). `<sc-if value="{{ x }}">` adalah kondisi.
- `<dc-import name="Header" tone="dark" active="layanan" overlay="{{ true }}">` adalah pemakaian komponen dengan props. Prop `overlay` berarti header transparan di atas hero.
- **Gambar** memakai URL `/_blob/<id>` milik canvas. Saat build, ganti dengan file di `public/images/` sesuai tabel Lampiran A. Atribut `alt` di canvas boleh dipakai sebagai alt teks.
- Tinggi artboard di canvas adalah perkiraan, bukan spesifikasi. Yang mengikat adalah padding section, ukuran font, dan rasio gambar.

### 2.4 Yang tidak ada di canvas

- Motion: semuanya ada di storyboard motion. Canvas hanya menampilkan state akhir dan interaksi klik.
- Galeri lengkap untuk 5 cerita selain Rara dan Aditya.
- Halaman 404, `sitemap.xml`, dan `robots.txt`.
- ShowcaseCTA All Fill Dev (tombol beli tema).

## 3. Ruang lingkup

### Termasuk

- 6 route plus 5 halaman detail cerita tambahan dari template yang sama (total 11 halaman statis).
- Responsif 360 px sampai 1920 px.
- Semua interaksi di canvas: slider hero, hover daftar layanan, filter real weddings, lightbox, testimoni, FAQ, menu HP, form konsultasi 3 langkah dengan tinjau pesan dan layar selesai.
- Semua motion di storyboard motion.
- Semua copy, angka, dan pilihan form diatur dari file konten.
- SEO dasar, aksesibilitas, ShowcaseCTA, README.

### Tidak termasuk

- Backend, database, CMS, login, atau pengiriman email. Form hanya menyusun pesan WhatsApp.
- Cek ketersediaan tanggal. Situs statis tidak boleh terlihat seperti mengecek jadwal secara real-time.
- Analytics dan cookie banner.
- Halaman blog atau artikel.
- Multi-bahasa. Seluruh situs berbahasa Indonesia dengan sapaan "Anda".

## 4. Arsitektur

### 4.1 Stack

| Bagian | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 15.5, App Router | Semua route di-generate statis (SSG) |
| UI | React 19, TypeScript ~5.9 | TypeScript 7 belum kompatibel |
| Styling | Tailwind CSS 4 | Token di blok `@theme` di `globals.css` |
| Font | `next/font/local`, file di `src/fonts` | Noto Serif Display dan Jost, self-host |
| Smooth scroll | `lenis` | Satu-satunya dependensi animasi |
| Gambar | `next/image` | Sumber webp di `public/images` |
| Package manager | pnpm 10 | Lockfile ikut di-commit |
| Runtime produksi | `next start` di pm2 | Bukan `output: export`, supaya pola deploy sama dengan tema lain |

Tidak memakai GSAP, Framer Motion, atau library form. Semua motion cukup CSS, IntersectionObserver, dan Lenis.

### 4.2 Struktur folder

Folder kerja: `D:\Documents\1 Production\Assets\Brata\local-theme\Company-Profile\ikrar`

```
ikrar/
  public/
    brand/allfilldev-logo.png
    images/                      (lihat Lampiran A)
  src/
    app/
      layout.tsx                 font, SmoothScroll, Header, Footer, ShowcaseCTA
      template.tsx               fade antar halaman
      globals.css                @theme token, kelas motion, .afd-logo-mark, wa-ring
      page.tsx                   Beranda
      layanan/page.tsx
      real-weddings/page.tsx
      real-weddings/[slug]/page.tsx
      tentang/page.tsx
      konsultasi/page.tsx
      not-found.tsx
      sitemap.ts
      robots.ts
    components/
      layout/                    Header, Footer, MobileMenu, ToneHeader
      motion/                    SmoothScroll, Reveal, Parallax
      ui/                        Button, TextLink, Eyebrow, SectionHeading, Accordion, Chip, StepIndicator
      Logo.tsx
      ShowcaseCTA.tsx
      Lightbox.tsx
    sections/
      home/                      HeroSlider, Exclusive, ServicesPreview, WeddingsPreview, Collage, Process, Founder, Testimonials, Faq, ClosingCta
      services/                  ServicesHeader, ServiceRow, AlwaysIncluded, Investment
      weddings/                  WeddingsHeader, WeddingsGrid
      story/                     StoryHero, StoryIntro, StoryGallery, StoryQuote, StoryHighlights, StoryNav
      about/                     AboutHeader, AboutStory, Team, Values, Guarantees
      consultation/              ConsultationForm, StepAbout, StepEvent, StepBudget, ReviewMessage, DoneState
    content/
      site.ts  services.ts  stories.ts  team.ts  testimonials.ts  press.ts  faq.ts  process.ts  about.ts  consultation.ts
    lib/
      whatsapp.ts                buildConsultationMessage, waUrl
      format.ts                  formatRupiah, greetingByHour
      types.ts
    fonts/
```

### 4.3 Server dan client component

Default semua komponen adalah Server Component. Hanya komponen berikut yang `'use client'`:

| Komponen | Alasan |
| --- | --- |
| `SmoothScroll` | Inisialisasi Lenis |
| `Reveal`, `Parallax` | IntersectionObserver, cek reduced motion |
| `ToneHeader` (pembungkus Header) | Baca `data-tone` section, sembunyi saat scroll turun |
| `MobileMenu` | State buka tutup, kunci scroll |
| `HeroSlider` | Timer, crossfade, indikator |
| `ServicesPreview` (bagian daftar dan foto) | Hover mengganti foto |
| `WeddingsGrid` | Filter kategori |
| `Lightbox` | Galeri detail cerita |
| `Testimonials` | Ganti kutipan |
| `Accordion` | FAQ |
| `ConsultationForm` dan anaknya | State form, sessionStorage |

### 4.4 Route dan generate statis

| Route | Sumber data | Catatan |
| --- | --- | --- |
| `/` | `site`, `services`, `stories` (featured), `process`, `team` (founder), `testimonials`, `press`, `faq` | 10 section |
| `/layanan` | `services`, `about.alwaysIncluded`, `site.investment` | Anchor `#full`, `#destinasi`, `#adat`, `#intimate`, `#lamaran` |
| `/real-weddings` | `stories` | Filter di klien |
| `/real-weddings/[slug]` | `stories` | `generateStaticParams` dari 6 slug, `dynamicParams = false` |
| `/tentang` | `about`, `team` | |
| `/konsultasi` | `consultation`, `site` | Form di klien |

Setiap route mengekspor `metadata` (judul, deskripsi, Open Graph dengan gambar hero halaman itu). Detail cerita memakai `generateMetadata`.

## 5. Design system

### 5.1 Token warna (`@theme`)

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--color-plum-900` | `#2B1A26` | Latar hero, section gelap, footer, tombol utama di latar terang |
| `--color-plum-800` | `#3A2433` | Latar gambar sebelum muat di section gelap |
| `--color-plum-700` | `#4E3245` | Hover tombol gelap |
| `--color-champagne` | `#C9B38A` | Garis tipis, label, angka "4". Hanya di atas plum |
| `--color-on-plum` | `#F5F2F4` | Teks utama di atas plum |
| `--color-on-plum-muted` | `#B9AAB4` | Teks sekunder di atas plum |
| `--color-white` | `#FFFFFF` | Latar section terang |
| `--color-mist` | `#F4F4F6` | Latar section terang selang-seling |
| `--color-ink` | `#1E1A1D` | Teks utama di latar terang |
| `--color-ink-muted` | `#5E5A60` | Teks sekunder di latar terang |
| `--color-line` | `#E4E2E6` | Garis di latar putih |
| `--color-line-mist` | `#DCD9DF` | Garis di latar `mist` dan border input |
| `--color-logo` | `#2B1A26` | Logo di header terang |
| `--color-logo-light` | `#F5F2F4` | Logo di header gelap |

Aturan keras: champagne tidak pernah dipakai sebagai teks di atas putih atau `mist`.

### 5.2 Tipografi

Font: **Noto Serif Display** (200, 300, 400, italic 300, italic 400) dan **Jost** (400, 500). Variabel CSS `--font-display` dan `--font-sans`.

Aturan keras: **weight 200 dan 300 hanya untuk teks 48 px ke atas.** Di bawah 48 px selalu 400, termasuk kutipan miring.

| Peran | Desktop | HP | Font |
| --- | --- | --- | --- |
| Display hero | 96 / 1.0, tracking -0.03em, 200 | 48 / 1.05, 300 | Noto Serif Display |
| Display halaman | 88 / 1.02, 200 | 44 / 1.06, 400 | Noto Serif Display |
| H2 section | 56 sampai 64 / 1.08, 300 | 36 / 1.12, 400 | Noto Serif Display |
| Angka "4" | 160, 200 | 112, 200 | Noto Serif Display |
| H3, nama pasangan | 26 sampai 30 / 1.2, 400 | 21 sampai 24, 400 | Noto Serif Display |
| Kutipan | 36 sampai 44 / 1.3, italic 400 | 26 / 1.3, italic 400 | Noto Serif Display |
| Eyebrow | 12, tracking 0.24em, kapital, 500 | 11, tracking 0.2em | Jost |
| Body | 17 / 1.7, 400 | 16 / 1.65 | Jost |
| Body kecil | 14 sampai 15 / 1.6 | 13 sampai 14 | Jost |
| Tombol, nav | 13, tracking 0.16em, kapital, 500 | 13, tracking 0.12em | Jost |

### 5.3 Layout

- Kontainer: `max-width: 1312px`, padding sisi 64 px (desktop), 24 px (HP).
- Padding vertikal section: 96 px desktop, 56 px HP.
- Tombol: tinggi 54 px (desktop), 52 px (HP), tanpa radius. Target sentuh minimal 44 px.
- Foto tanpa radius. Garis 1 px sebagai pemisah, tanpa ornamen.
- Breakpoint: `sm` 640, `md` 768, `lg` 1024, `xl` 1280.

### 5.4 Logo

Salin `src/components/Logo.tsx` dan blok `.afd-logo-mark` dari `E-Commerce/kirana-parfum`. Logo dirender sebagai mask dari `/brand/allfilldev-logo.png` dengan `currentColor`, ditambah wordmark "IKRAR" (Jost 500, tracking 0.32em). Header gelap memakai `--color-logo-light`, header terang `--color-logo`.

## 6. Model konten

Semua copy dan angka di situs berasal dari file berikut. Isi awalnya disalin dari canvas (teks markup dan `renderVals()`).

```ts
// src/lib/types.ts
export type Tone = 'dark' | 'light'

export type Site = {
  name: 'Ikrar'
  tagline: string                       // "Satu hari. Dijaga sepenuhnya."
  url: string                           // 'https://temaN.allfilldev.com'
  topbar: string
  contact: {
    whatsapp: string                    // '62895326422692'
    whatsappDisplay: string             // '+62 895-3264-22692'
    email: string                       // 'info@allfilldev.com'
    address: string
    mapsUrl: string
    hours: string                       // 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB'
    instagram: { url: string; handle: string }
  }
  hero: {
    mode: 'photo' | 'video'             // default 'photo'
    slides: { image: string; mobileImage?: string; caption: string; alt: string }[]
    video?: { src: string; poster: string }
    intervalMs: number                  // 7000
  }
  quota: { perMonth: number; short: string; long: string }   // 4
  investment: { show: boolean; from: number; text: string }  // true, 150_000_000
}

export type Service = {
  slug: 'full' | 'destinasi' | 'adat' | 'intimate' | 'lamaran'
  no: string; name: string; teaser: string; summary: string
  fit: string; includes: string[]; scale: string
  image: string; detailImage: string
}

export type StoryCategory = 'ballroom' | 'adat' | 'intimate' | 'destination' | 'lamaran'

export type Story = {
  slug: string; couple: string; categoryLabel: string; category: StoryCategory
  location: string; guests: number; concept: string; year: number
  prepMonths: number; services: string[]
  intro: string; introNote?: string; quote: string
  highlights: string[]
  cover: string; coverPortrait: string
  gallery: { image: string; ratio: '16:9' | '4:5' | '3:4' | '1:1'; caption?: string; alt: string }[]
  featured: boolean
}

export type TeamMember = { name: string; role: string; bio?: string; image: string; size: 'large' | 'small' }
export type Testimonial = { quote: string; who: string; meta: string }
export type Press = { outlets: string[]; quote: { text: string; source: string } }
export type Faq = { q: string; a: string }
export type ProcessStep = { no: string; when: string; name: string; line: string }
```

| File | Isi | Catatan |
| --- | --- | --- |
| `site.ts` | Tipe `Site` | `url` diisi setelah nomor tema ditentukan |
| `services.ts` | 5 layanan | Teks dari `Layanan.dc.html`, teaser dari `Main.dc.html` |
| `stories.ts` | 6 cerita | Hanya `rara-aditya` punya galeri 10 foto. 5 lainnya: `gallery: []`, intro, quote, dan highlights ditulis 1 sampai 3 kalimat dengan pola yang sama |
| `team.ts` | 5 orang | Ratri dan Bagas `large`, sisanya `small` |
| `testimonials.ts` | 3 testimoni | Dari `renderVals()` di `Main.dc.html` |
| `press.ts` | 4 media mock dan 1 kutipan | Nama media fiktif, ditulis sebagai teks, bukan logo |
| `faq.ts` | 6 pertanyaan | Dari `renderVals()` di `Main.dc.html` |
| `process.ts` | 6 langkah | Dari `renderVals()` di `Main.dc.html` |
| `about.ts` | Cerita, 3 angka, 3 nilai, 3 jaminan, 6 butir "Selalu termasuk" | Dari `Tentang.dc.html` dan `Layanan.dc.html` |
| `consultation.ts` | Opsi chip dan teks bantu form | Dari `renderVals()` di `Konsultasi.dc.html` |

Aturan isi yang harus dijaga (hasil revisi mockup):

- Nilai "Tenang. Teliti. Tertutup." dan blok "Yang kami jamin" hanya tampil di Tentang.
- Kalimat "Satu lead planner dari awal sampai akhir" hanya di "Selalu termasuk" (Layanan) dan jaminan (Tentang).
- Kalimat investasi Rp150 juta hanya di Layanan dan langkah 3 form. Beranda cukup link "Lihat layanan dan investasi". Bila `investment.show` false, kalimat di Layanan dan di form hilang bersamaan.
- Sapaan "Anda" di seluruh situs. Tidak ada tanda seru, kata "murah", "promo", atau "diskon".
- Tidak ada em dash di teks mana pun.

## 7. Spesifikasi halaman

Kolom "Motion" merujuk ke bagian di `Storyboard-Motion-Ikrar.md`. Kolom "Canvas" adalah artboard acuan.

### 7.1 Beranda (`/`), canvas `Main.dc.html` dan `M-Beranda.dc.html`

| No | Section | Komponen | Tone | Isi pokok | Motion |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | `HeroSlider` | dark | 3 slide foto penuh, gradasi plum dari kiri, eyebrow, Display 2 baris, sub, tombol konsultasi, link real weddings, baris kuota, indikator dan caption lokasi | 2, 4 B01 |
| 2 | Eksklusif | `Exclusive` | dark | Foto 4:5, angka 4, H2 "Empat pernikahan setiap bulan.", body, link ke Tentang | 4 B02 |
| 3 | Layanan | `ServicesPreview` | light | 5 baris layanan, foto 4:5 yang berganti saat hover, link ke Layanan | 4 B03 |
| 4 | Real weddings | `WeddingsPreview` | light (`mist`) | 3 kartu cerita `featured`, offset vertikal, link ke Real Weddings | 4 B04 |
| 5 | Kolase | `Collage` | dark | 5 foto tersebar, "Tidak ada yang kebetulan." | 4 B05 |
| 6 | Proses | `Process` | light | H2 "Dirancang dengan tenang, dijaga sampai akhir.", garis progres, 6 langkah | 4 B06 |
| 7 | Founder | `Founder` | light (`mist`) | Potret, kutipan, nama, link ke Tentang | 4 B07 |
| 8 | Testimoni dan liputan | `Testimonials` | light | 3 kutipan dengan navigasi manual, baris 4 media mock dan 1 kutipan | 4 B08 |
| 9 | FAQ | `Faq` | light (`mist`) | 6 pertanyaan, satu terbuka, link "Lihat layanan dan investasi" | 4 B09 |
| 10 | Penutup | `ClosingCta` | dark | Foto penuh, overlay plum, H2 "Ceritakan hari yang Anda bayangkan.", tombol | 4 B10 |

HP mengikuti `M-Beranda.dc.html`: hero memakai `hero-hp.webp` (9:16), foto eksklusif dan layanan dipotong 16:9, real weddings menjadi carousel geser horizontal, kolase 3 foto, proses vertikal, founder berupa potret kecil di samping nama.

### 7.2 Layanan (`/layanan`), canvas `Layanan.dc.html`

| No | Section | Isi | Motion |
| --- | --- | --- | --- |
| 1 | Kepala (dark) | Eyebrow, Display "Setiap skala, dijaga dengan cara yang sama.", sub, 5 link jangkar | 5 L01 |
| 2 | 5 layanan (light) | Berselang-seling foto kiri dan kanan. Foto utama 4:5 dengan foto detail 1:1 menempel di pojok. Nomor, H2, paragraf, "Cocok untuk", 5 butir, skala tamu | 5 L02 |
| 3 | Selalu termasuk (`mist`) | 6 butir dalam grid 3 kolom | 5 L03 |
| 4 | Investasi (light) | Kalimat investasi dan catatan anggaran vendor. Disembunyikan bila `investment.show` false | 5 L04 |
| 5 | Penutup (dark) | Sama dengan Beranda, foto `layanan-cta` | 5 L05 |

### 7.3 Real Weddings (`/real-weddings`), canvas `RealWeddings.dc.html`

| No | Section | Isi | Motion |
| --- | --- | --- | --- |
| 1 | Kepala (light) | Display "Cerita yang pernah kami jaga.", catatan izin keluarga | 6 RW01 |
| 2 | Filter | Semua, Ballroom, Adat, Intimate, Destination, Lamaran. Tombol dengan `aria-pressed`. Pilihan tersimpan di query `?kategori=` supaya bisa dibagikan | 6 RW02 |
| 3 | Grid | Grid 6 kolom: kartu pertama selebar 6 kolom (16:9), dua kartu 3 kolom (4:5), tiga kartu 2 kolom (3:4). Kartu berisi sampul, kategori, nama pasangan, lokasi dan jumlah tamu | 6 RW03 |
| 4 | CTA (`mist`) | "Hari Anda bisa menjadi cerita berikutnya." dan tombol | 6 RW04 |

### 7.4 Detail cerita (`/real-weddings/[slug]`), canvas `Cerita.dc.html`

| No | Section | Isi | Motion |
| --- | --- | --- | --- |
| 1 | Hero (dark) | Foto `cover`, breadcrumb, nama pasangan, meta lokasi, tamu, konsep, tahun | 7 D01 |
| 2 | Pengantar dan fakta | Intro, catatan, kartu fakta (lokasi, tamu, konsep, persiapan, layanan) | 7 D02 |
| 3 | Galeri 1 | Foto 16:9 lalu dua foto 4:5 dengan caption | 7 D03 |
| 4 | Kutipan (dark) | Kutipan pasangan | 7 D04 |
| 5 | Yang kami kerjakan | 3 butir `highlights` | 7 D05 |
| 6 | Galeri 2 | Grid 3 kolom, 6 foto, klik membuka lightbox (keyboard, swipe, kunci fokus) | 7 D06 |
| 7 | Navigasi cerita | Cerita sebelumnya dan berikutnya, berputar dari urutan di `stories.ts` | 7 D07 |
| 8 | CTA | Sama dengan Real Weddings | 7 D08 |

Cerita tanpa galeri: section 3 dan 6 tidak dirender. Halaman tetap berisi hero, pengantar, kutipan, highlights, navigasi, dan CTA.

Responsif untuk halaman tanpa artboard HP (Layanan, Real Weddings, Detail cerita, Tentang): grid menjadi satu kolom di bawah 768 px, foto selalu di atas teks, foto detail Layanan tidak menempel (ditaruh di bawah foto utama), Display memakai ukuran HP di tabel 5.2.

### 7.5 Tentang (`/tentang`), canvas `Tentang.dc.html`

| No | Section | Isi | Motion |
| --- | --- | --- | --- |
| 1 | Kepala (dark) | Display "Kami memilih untuk tetap kecil.", body | 8 T01 |
| 2 | Cerita kami | Foto studio 4:5, H2, 2 paragraf, 3 angka (2014, 200+, 4) | 8 T02 |
| 3 | Tim inti (`mist`) | 2 potret besar 3:4 dengan bio, 3 potret kecil 1:1 | 8 T03 |
| 4 | Nilai (dark) | Tenang, Teliti, Tertutup | 8 T04 |
| 5 | Jaminan | 3 kolom jaminan | 8 T05 |
| 6 | Penutup (dark) | Foto `tentang-cta` | 8 T06 |

### 7.6 Konsultasi Privat (`/konsultasi`), canvas `Konsultasi.dc.html` dan `M-Konsultasi.dc.html`

Satu-satunya titik konversi. Layout desktop: panel plum kiri (sticky) dan form kanan. HP: kepala plum, lalu indikator langkah sticky, lalu form.

**Langkah dan field:**

| Langkah | Field | Wajib | Tipe |
| --- | --- | --- | --- |
| 1 Tentang Anda | Diisi oleh: Calon pengantin, Orang tua, Keluarga lain | Ya | Chip tunggal |
| | Nama pengisi | Ya | Teks |
| | Nama mempelai 1, Nama mempelai 2 | Ya | Teks |
| | Cara dihubungi: WhatsApp, Telepon, Email | Ya | Chip tunggal |
| | Email (muncul bila memilih Email) | Ya bila tampil | Email |
| | Waktu terbaik: Pagi, Siang, Sore, Malam | Tidak | Chip tunggal, bisa dibatalkan |
| 2 Tentang acara | Bulan dan tahun rencana, atau centang "Belum ditentukan" | Ya | Select dan checkbox |
| | Lokasi, dengan chip saran 7 kota | Ya | Teks |
| | Perkiraan tamu: 6 rentang | Ya | Chip tunggal |
| | Jenis acara: 6 pilihan | Minimal 1 | Chip ganda |
| 3 Anggaran dan catatan | Kisaran anggaran total: 5 rentang | Ya | Chip tunggal |
| | Preferensi konsultasi: Video call, Di kantor Ikrar, Di kediaman keluarga | Ya | Chip tunggal |
| | Catatan, maksimal 500 karakter dengan penghitung | Tidak | Textarea |

Pilihan tahun dibuat dari tahun berjalan sampai 2 tahun ke depan. Teks "Ketersediaan tanggal kami konfirmasi saat konsultasi." wajib tampil di panel dan di langkah 2.

**Tinjau pesan:** kartu berisi pesan persis seperti yang akan terkirim, tiga link ubah per langkah, tombol "Buka WhatsApp" dan "Salin pesan".

**Selesai:** setelah tombol WhatsApp diklik, tampil "Pesan Anda sudah disiapkan." (bukan "terkirim"), jam balas, nomor WhatsApp untuk kirim manual, tombol salin, "Ubah jawaban", link ke Beranda dan Real Weddings.

**Penyusun pesan** (`lib/whatsapp.ts`):

```ts
export function buildConsultationMessage(a: ConsultationAnswers, now = new Date()): string
export function waUrl(phone: string, text: string): string   // https://wa.me/<phone>?text=<encodeURIComponent>
```

Format pesan:

```text
Selamat <pagi|siang|sore|malam>, Tim Ikrar.

Perkenalkan, saya <nama pengisi>, <calon pengantin | orang tua dari calon pengantin | keluarga dari calon pengantin>. Kami bermaksud menjadwalkan konsultasi privat untuk rencana pernikahan berikut:

Nama pasangan: <mempelai 1> dan <mempelai 2>
Rencana tanggal: <Bulan Tahun | Belum ditentukan>
Lokasi: <lokasi>
Perkiraan tamu: <rentang>
Jenis acara: <daftar dipisah koma>
Kisaran anggaran: <rentang>
Preferensi konsultasi: <pilihan>
Dapat dihubungi melalui: <cara>[ (email)][, <waktu> hari]

[Catatan: <catatan>]

Mohon informasi jadwal konsultasi yang tersedia. Terima kasih atas perhatiannya.
```

Salam: sebelum 11.00 "pagi", sebelum 15.00 "siang", sebelum 18.00 "sore", selain itu "malam", berdasarkan jam perangkat. Baris opsional yang kosong dihapus. Teks dipangkas (`trim`) dan spasi ganda dirapikan.

**Perilaku:**

- Jawaban disimpan di `sessionStorage` dengan kunci `ikrar-konsultasi` setiap kali berubah, dan dimuat ulang saat halaman dibuka. Dibersihkan hanya saat tab ditutup.
- Validasi saat menekan "Lanjut". Pesan galat dalam warna `ink` dengan garis kiri plum, tanpa warna merah. Fokus pindah ke field pertama yang salah.
- Setiap berganti langkah, fokus pindah ke judul langkah dan halaman scroll ke atas form.
- Tombol "Buka WhatsApp" adalah `<a target="_blank" rel="noopener">`; klik juga mengubah state ke "selesai".
- "Salin pesan" memakai `navigator.clipboard`, dengan fallback memilih teks bila gagal. Label berubah menjadi "Pesan tersalin" selama 2,5 detik.
- Tidak ada data yang dikirim ke server mana pun.

## 8. Komponen global

| Komponen | Spesifikasi |
| --- | --- |
| `Header` | Topbar plum dengan teks area layanan. Bar 84 px: logo dan wordmark, nav (Layanan, Real Weddings, Tentang), tombol "Konsultasi privat". Prop `tone` mengikuti section di bawahnya, `overlay` untuk transparan di atas hero. Link aktif bergaris bawah. Sembunyi saat scroll turun setelah 600 px |
| `MobileMenu` | Di bawah 1024 px nav diganti tombol menu. Overlay plum layar penuh, item Display 40 px weight 400, tombol konsultasi di bawah. Kunci scroll dan fokus |
| `Footer` | Plum. Tagline besar, tombol konsultasi, 4 kolom (Navigasi, Kontak, Kantor, Ikuti), baris "© <tahun> Ikrar. Tema oleh All Fill Dev." |
| `ShowcaseCTA` | Salin dari `E-Commerce/bingkis-hampers/src/components/ShowcaseCTA.tsx`, render setelah `<Footer />`, tambahkan keyframes `wa-ring`. Pesan prefill sama dengan allfilldev.com. Ini satu-satunya tombol WhatsApp melayang |
| `Reveal` | Varian `text`, `line`, `image`, `fade`, `draw`. Prop `delay`, `as`. IntersectionObserver `once`, threshold 0.2 |
| `Parallax` | Kelas CSS dengan `animation-timeline: view()` dan faktor lewat custom property. Mati di bawah 768 px dan saat reduced motion |
| `SmoothScroll` | Lenis `lerp 0.08`. Mati di perangkat sentuh dan reduced motion. Scroll ke anchor memakai offset header |

## 9. Gambar

- Salin 48 file dari `ikrar-assets.zip` ke `public/images/` sesuai folder di Lampiran A.
- Semua gambar lewat `next/image` dengan `sizes` yang benar. Hero slide pertama `priority`, sisanya lazy.
- Latar placeholder sebelum gambar muncul: `plum-800` di section gelap, `mist` di section terang. Tanpa blur placeholder.
- Alt teks deskriptif dalam bahasa Indonesia. Gambar dekoratif di kolase memakai `alt=""`.
- Gambar Open Graph: `hero-1.webp` untuk halaman umum, `cover` untuk detail cerita.

Catatan aset: `tim-bagas` dan `tim-andra` wajahnya sangat mirip. Bila Alan generate ulang, cukup ganti file `tim-andra.webp`.

## 10. SEO, aksesibilitas, performa

**SEO**
- `metadata` per halaman: judul "<Halaman> · Ikrar", deskripsi 1 kalimat.
- `sitemap.ts` dan `robots.ts` memakai `site.url`.
- JSON-LD `LocalBusiness` di layout dengan kontak dan alamat dari `site.ts`.
- `lang="id"`.

**Aksesibilitas**
- Kontras teks minimal 4.5:1. Champagne hanya di atas plum.
- Semua interaksi memakai `<button>` atau `<a>` asli, bisa dipakai dengan keyboard, fokus terlihat (garis 1 px plum atau champagne, offset 3 px).
- Chip form memakai `aria-pressed`, grup memakai `fieldset` dan `legend`.
- Slider hero punya tombol jeda (ikon kecil di samping indikator) dan berhenti saat tab tidak aktif.
- Lightbox dan menu HP mengunci fokus dan bisa ditutup dengan Escape.
- Reduced motion mengikuti bagian 1 storyboard motion.

**Performa (target Lighthouse mobile)**
- Performance 90 atau lebih, Accessibility 95 atau lebih, SEO 100.
- LCP di bawah 2,5 detik pada hero.
- Font di-preload hanya untuk Display 200 dan Jost 400.

## 11. Kriteria selesai

Build dianggap selesai bila semua poin ini terpenuhi:

1. `pnpm build` lolos tanpa error dan tanpa peringatan TypeScript.
2. 11 halaman statis ter-generate: 5 route utama dan 6 detail cerita.
3. Setiap halaman desktop cocok dengan artboard canvas: urutan section, copy, warna, rasio foto. Perbedaan hanya boleh berasal dari aturan di PRD ini.
4. Beranda dan Konsultasi di lebar 390 px cocok dengan artboard HP.
5. Tidak ada weight 200 atau 300 pada teks di bawah 48 px.
6. Tidak ada kata "kalian", tanda seru, "murah", "promo", "diskon", atau em dash di seluruh teks (cek dengan grep di `src/`).
7. Form: validasi jalan, sessionStorage memulihkan jawaban setelah reload, pesan di tinjau sama persis dengan teks di URL WhatsApp, layar selesai memakai "disiapkan".
8. Motion sesuai storyboard motion, dan saat `prefers-reduced-motion` aktif tidak ada gerak selain fade singkat.
9. Mengubah `investment.show` ke `false` menghilangkan kalimat investasi di Layanan dan di form.
10. Mengubah `hero.mode` ke `'video'` dengan file video menampilkan video loop tanpa suara sebagai pengganti slider.
11. ShowcaseCTA tampil dan menjadi satu-satunya tombol WhatsApp melayang.
12. Screenshot desktop (1440) dan HP (390) untuk semua route dilampirkan saat serah. Blank karena lazy-load dicek ulang dengan screenshot viewport.
13. README berisi: Stack, Jalankan, Halaman, Ubah konten, Gambar (tabel folder, file, ukuran), Deploy.

## 12. Deploy

Mengikuti pola tema lain (aaPanel dan pm2):

1. Tentukan nomor tema N dan port 30NN, cek port kosong dengan `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`, lalu cek `curl -I http://127.0.0.1:30NN`.
5. Blok `location /` di conf nginx situs (proxy ke port, salin dari conf tema7), komentari blok cache statis aaPanel, `nginx -t && nginx -s reload`.
6. SSL Let's Encrypt di aaPanel.

Tidak menyentuh, me-restart, atau menjalankan `pm2 update` pada app lain.

## 13. Urutan pengerjaan

| No | Pekerjaan | Hasil yang bisa dicek |
| --- | --- | --- |
| 1 | Scaffold Next.js, Tailwind token, font, Logo, layout, Header, Footer, ShowcaseCTA | Halaman kosong dengan header dan footer sesuai canvas |
| 2 | File konten dan tipe, disalin dari canvas | `pnpm build` lolos |
| 3 | Komponen motion: SmoothScroll, Reveal, Parallax, ToneHeader | Reveal jalan di halaman kosong |
| 4 | Beranda lengkap, desktop dan HP | Bandingkan dengan `Main` dan `M-Beranda` |
| 5 | Layanan dan Tentang | Bandingkan dengan artboard |
| 6 | Real Weddings dan Detail cerita dengan lightbox | Filter dan 6 slug |
| 7 | Konsultasi dengan penyusun pesan, sessionStorage, layar selesai | Uji 3 skenario isi form |
| 8 | SEO, sitemap, 404, README, audit aksesibilitas dan reduced motion | Kriteria 1 sampai 13 |
| 9 | Deploy | Situs hidup di temaN.allfilldev.com |

## 14. Pertanyaan terbuka

1. Nomor tema dan port belum ditentukan.
2. Isi detail 5 cerita lain: cukup teks tanpa galeri (usulan PRD ini), atau generate galeri tambahan?
3. `tim-andra` perlu generate ulang supaya tidak mirip `tim-bagas`?
4. Opsi video hero: perlu disiapkan contoh video di repo, atau cukup kode yang siap dipakai?


## Lampiran A. Peta gambar

Kolom terakhir adalah id aset di canvas (`/_blob/<id>`), untuk mencocokkan `<img>` di file `.dc.html` dengan file di repo.

| File di repo | Ukuran | Id aset canvas |
| --- | --- | --- |
| `public/images/hero/hero-1.webp` | 1920 × 1080 | `c13bb561b5809524e322c3c91227245d` |
| `public/images/hero/hero-2.webp` | 1920 × 1080 | `acee71867edbddad9df14c97c040a324` |
| `public/images/hero/hero-3.webp` | 1920 × 1080 | `1b9593ea3388c0e2df550dbbda00bede` |
| `public/images/hero/hero-hp.webp` | 1080 × 1920 | `ea20ca7d0105fb3f5fc28107eac5c6f6` |
| `public/images/beranda/eksklusif.webp` | 1080 × 1350 | `a3abfee6eaac95ac568d2ac457b53c31` |
| `public/images/beranda/founder.webp` | 1080 × 1440 | `ae98de090e1d528ff081e1cea8446e39` |
| `public/images/beranda/kolase-1.webp` | 840 × 1120 | `63372ffbded1d4f1296d9117d3eb1ae4` |
| `public/images/beranda/kolase-2.webp` | 600 × 800 | `38c92746642de104612e75b4b845965b` |
| `public/images/beranda/kolase-3.webp` | 760 × 428 | `01896f0b6bba02dada317caf52385373` |
| `public/images/beranda/kolase-4.webp` | 800 × 800 | `a8df975ed3cea9d1b9ea6524544ce274` |
| `public/images/beranda/kolase-5.webp` | 800 × 1000 | `93f6e5841699e82f8422bede0cae85bd` |
| `public/images/beranda/penutup.webp` | 1920 × 1080 | `be1b90e7e283663d1f8ed1e551605c40` |
| `public/images/layanan/layanan-adat.webp` | 1080 × 1350 | `d09e6d1a9eaa6c53edf93a79d87119ec` |
| `public/images/layanan/layanan-adat-detail.webp` | 800 × 800 | `6b6e8d2248f2ceb04f0f9dd674d66199` |
| `public/images/layanan/layanan-cta.webp` | 1920 × 1080 | `6cf185117d30c122b8ee2e5dbe705c2e` |
| `public/images/layanan/layanan-destinasi.webp` | 1080 × 1350 | `4820ca03695dbe739859a372b80ec98f` |
| `public/images/layanan/layanan-destinasi-detail.webp` | 800 × 800 | `af9fb0f4b6c51a862de316c76310e864` |
| `public/images/layanan/layanan-full.webp` | 1080 × 1350 | `6448ecfbd2c67f5fa8f66443defdb1df` |
| `public/images/layanan/layanan-full-detail.webp` | 800 × 800 | `43779154661f4d5964f1fd9d816c277b` |
| `public/images/layanan/layanan-intimate.webp` | 1080 × 1350 | `650c0cf15f4173f9ca3c04824ccf2070` |
| `public/images/layanan/layanan-intimate-detail.webp` | 800 × 800 | `ba9797b4d1a1e04ddfaa20bd2921a5d2` |
| `public/images/layanan/layanan-lamaran.webp` | 1080 × 1350 | `c6e1817c185baabc1aa8dffbe67dc0bf` |
| `public/images/layanan/layanan-lamaran-detail.webp` | 800 × 800 | `489a3d931eacb4b38e6b8173e48fdad7` |
| `public/images/cerita/cover-anindya-kevin.webp` | 1080 × 1440 | `776bcef95bbdfda20e2243c29b47fc1f` |
| `public/images/cerita/cover-clarissa-evan.webp` | 1080 × 1440 | `498fa127aa04b337562cc2f0c56f4a55` |
| `public/images/cerita/cover-laras-yudha.webp` | 1080 × 1440 | `c24cfa1a50372cd31bf16392071125ab` |
| `public/images/cerita/cover-nadia-rafi.webp` | 1080 × 1350 | `7c823e21ec45942c8b3c7e691e166455` |
| `public/images/cerita/cover-rara-aditya.webp` | 1920 × 1080 | `65f562d7e33c32035b09d0ac28621f8f` |
| `public/images/cerita/cover-sekar-bima.webp` | 1080 × 1350 | `5f8bee2b83b79448c376b010e1e85ad6` |
| `public/images/cerita/rara-aditya-g01.webp` | 1600 × 900 | `9ee611aec283a53d3ded8121b987612f` |
| `public/images/cerita/rara-aditya-g02.webp` | 1080 × 1350 | `02e4d433445a0077991961ab8b26e9b5` |
| `public/images/cerita/rara-aditya-g03.webp` | 1080 × 1350 | `122ae5f73ee23016ea3f6fd5cc152c7f` |
| `public/images/cerita/rara-aditya-g04.webp` | 1080 × 1440 | `4c65d36f78cff4cf15ac8d817a34f3c3` |
| `public/images/cerita/rara-aditya-g05.webp` | 1000 × 1000 | `d670c88d347a8db00c036aa185405c0a` |
| `public/images/cerita/rara-aditya-g06.webp` | 1080 × 1440 | `4486a93a7621cb70825f444ddbef80c4` |
| `public/images/cerita/rara-aditya-g07.webp` | 1000 × 1000 | `34270a7fa33842a34824847ecf84a8ea` |
| `public/images/cerita/rara-aditya-g08.webp` | 1080 × 1440 | `55f00508b1ec5bdea481619e0b93d23c` |
| `public/images/cerita/rara-aditya-g09.webp` | 1000 × 1000 | `f3893742069cc7a0a6effb5ecb9a4a1e` |
| `public/images/cerita/rw-clarissa-evan.webp` | 1080 × 1350 | `f4df259876f7cd04096f05b07ea88325` |
| `public/images/cerita/rw-nadia-rafi.webp` | 1080 × 1350 | `5fab6f265a030df306eb28e535ed15f8` |
| `public/images/cerita/rw-rara-aditya.webp` | 1080 × 1350 | `61132771ca7316546517447501a97a55` |
| `public/images/tentang/tentang-cta.webp` | 1920 × 1080 | `50570466d1fad90a824e37fd8380b328` |
| `public/images/tentang/tentang-studio.webp` | 1080 × 1350 | `c804e47324f80b79852e3af30699bd12` |
| `public/images/tentang/tim-andra.webp` | 600 × 600 | `e641b9ead646389ef805afdd31aec677` |
| `public/images/tentang/tim-bagas.webp` | 1080 × 1440 | `becdc23c90923843a2341db341fd2f38` |
| `public/images/tentang/tim-maya.webp` | 600 × 600 | `6e64b460606d9dded2a98b007c2c8169` |
| `public/images/tentang/tim-ratri.webp` | 1080 × 1440 | `d8d933a328ae14b5116dd11e5b7b38f5` |
| `public/images/tentang/tim-sri.webp` | 600 × 600 | `e05f1ce1db750e01ae86e76b5e640398` |

Ketentuan pemakaian:
- `founder.webp` dan `tim-ratri.webp` adalah foto yang sama.
- `rw-nadia-rafi.webp` dan `rw-clarissa-evan.webp` adalah potongan 4:5 dari sampul cerita masing-masing, dipakai di kartu Beranda.
- `rw-rara-aditya.webp` adalah foto potret terpisah untuk kartu Beranda; `cover-rara-aditya.webp` (16:9) untuk hero detail dan kartu besar Real Weddings.
- `hero-hp.webp` hanya untuk hero di bawah 768 px (`site.hero.slides[0].mobileImage`).
