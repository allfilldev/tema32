# Ikrar · Tema Company Profile Wedding Organizer

Tema company profile untuk wedding organizer kelas atas, bagian dari katalog tema All Fill Dev. Brand **Ikrar**, tagline "Satu hari. Dijaga sepenuhnya.", nama pasangan, tim, media, dan angka fiktif. Spesifikasi lengkap ada di [`docs/PRD.md`](docs/PRD.md); acuan visual adalah canvas mockup yang ditautkan di PRD.

## Stack

- Next.js 15.5 (App Router, semua halaman prerender statis), React 19, TypeScript 5.9
- Tailwind CSS 4 (token desain di blok `@theme` pada `src/app/globals.css`)
- Font self-host: Jost (`src/fonts`, lewat `next/font/local`) dan Noto Serif Display 200, 300, 400, italic 300 dan 400 (`public/fonts`, `@font-face` di `globals.css` supaya hanya weight 200 yang di-preload). Lisensi OFL.
- Lenis untuk smooth scroll (mati di perangkat sentuh dan saat reduced motion). Motion lain cukup CSS dan IntersectionObserver, tanpa GSAP atau Framer Motion.
- Vitest untuk uji penyusun pesan WhatsApp
- Tanpa backend, database, CMS, atau analitik. Form konsultasi menyusun pesan WhatsApp di browser, tidak ada data yang dikirim ke server.

## Jalankan

```bash
pnpm i
pnpm dev        # http://localhost:3000
pnpm build      # build produksi (11 halaman statis)
pnpm start      # menyajikan hasil build
pnpm test       # uji unit penyusun pesan WhatsApp
pnpm typecheck
pnpm lint
pnpm icons      # buat ulang favicon dari logo
```

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Beranda: hero slider, eksklusivitas (4 pernikahan per bulan), layanan, real weddings, kolase, proses, founder, testimoni dan liputan, FAQ, penutup |
| `/layanan` | 5 layanan dengan anchor `#full`, `#destinasi`, `#adat`, `#intimate`, `#lamaran`, "Selalu termasuk", investasi, penutup |
| `/real-weddings` | Grid cerita dengan filter kategori (tersimpan di `?kategori=`) |
| `/real-weddings/[slug]` | Detail cerita: hero, pengantar dan fakta, galeri, kutipan, yang kami kerjakan, lightbox, navigasi cerita. 6 slug dari `stories.ts` |
| `/tentang` | Cerita, angka, tim inti, nilai, jaminan, penutup |
| `/konsultasi` | Form 3 langkah, tinjau pesan, buka WhatsApp, layar selesai |

Ditambah halaman 404, `sitemap.xml`, dan `robots.txt`.

## Ubah konten

Semua teks, angka, dan pilihan form ada di `src/content`. Komponen di `src/sections` dan `src/components` hanya mengatur tampilan.

| File | Yang diatur |
| --- | --- |
| `site.ts` | `url` situs, kontak (WhatsApp tanpa tanda plus), alamat, jam, Instagram, topbar, hero (`mode`, slide, video, interval), kuota per bulan, investasi, CTA All Fill Dev |
| `services.ts` | 5 layanan: nomor, nama, teaser Beranda (desktop dan HP), ringkasan, cocok untuk, 5 butir, skala, foto |
| `stories.ts` | 6 cerita, urutan grid dan navigasi, kategori filter. Hanya `rara-aditya` punya galeri |
| `team.ts` | 5 orang tim (2 besar, 3 kecil) dan kutipan founder |
| `testimonials.ts`, `press.ts`, `faq.ts`, `process.ts` | Testimoni, media liputan (teks), FAQ, 6 langkah proses |
| `about.ts` | Halaman Tentang, "Selalu termasuk" Layanan, teks section penutup |
| `consultation.ts` | Opsi chip form, teks bantu, pesan galat, kunci `sessionStorage` |

Pengaturan penting:

- **Investasi**: `site.investment.show = false` menyembunyikan kalimat investasi di Layanan dan di langkah 3 form sekaligus. Angka di `site.investment.from`.
- **Hero video**: `site.hero.mode = 'video'` mengganti slider dengan video loop tanpa suara. Taruh file di `public/video/hero.mp4` (atau ubah `site.hero.video.src`) dan poster webp.
- **Cerita baru**: tambah objek di `stories.ts`. Halaman detail otomatis dibuat. Galeri: foto 1 sampai 3 tampil sebagai galeri pertama (16:9, 4:5, 4:5), sisanya grid 3 kolom dengan lightbox. Tanpa galeri, kedua bagian itu tidak dirender.
- **Pesan WhatsApp**: format di `src/lib/whatsapp.ts` (`buildConsultationMessage`), diuji di `whatsapp.test.ts`.
- **Domain**: ganti `site.url` setelah nomor tema ditentukan. Sitemap, canonical, Open Graph, dan JSON-LD ikut berubah.

Aturan isi: sapaan "Anda", tanpa tanda seru, tanpa kata "murah", "promo", "diskon", dan tanpa em dash. Champagne hanya dipakai di atas plum. Weight 200 dan 300 hanya untuk teks 48 px ke atas.

## Gambar

48 foto webp di `public/images/` (dari aset canvas mockup, sama dengan `ikrar-assets.zip`). Setelah mengganti gambar dengan ukuran berbeda, hapus folder `.next` lalu build ulang.

| Folder | File | Ukuran |
| --- | --- | --- |
| `hero/` | `hero-1`, `hero-2`, `hero-3` | 1920 × 1080 |
| `hero/` | `hero-hp` (hero di bawah 768 px) | 1080 × 1920 |
| `beranda/` | `eksklusif` | 1080 × 1350 |
| `beranda/` | `founder` (sama dengan `tim-ratri`) | 1080 × 1440 |
| `beranda/` | `kolase-1` sampai `kolase-5` | 840 × 1120, 600 × 800, 760 × 428, 800 × 800, 800 × 1000 |
| `beranda/` | `penutup` | 1920 × 1080 |
| `layanan/` | `layanan-<slug>` | 1080 × 1350 |
| `layanan/` | `layanan-<slug>-detail` | 800 × 800 |
| `layanan/` | `layanan-cta` | 1920 × 1080 |
| `cerita/` | `cover-rara-aditya` | 1920 × 1080 |
| `cerita/` | `cover-<slug>` lain | 1080 × 1350 atau 1080 × 1440 |
| `cerita/` | `rw-<slug>` (potret kartu Beranda) | 1080 × 1350 |
| `cerita/` | `rara-aditya-g01` | 1600 × 900 |
| `cerita/` | `rara-aditya-g02` sampai `g09` | 1080 × 1350, 1080 × 1440, 1000 × 1000 |
| `tentang/` | `tentang-studio` | 1080 × 1350 |
| `tentang/` | `tentang-cta` | 1920 × 1080 |
| `tentang/` | `tim-ratri`, `tim-bagas` | 1080 × 1440 |
| `tentang/` | `tim-maya`, `tim-sri`, `tim-andra` | 600 × 600 |

Gambar Open Graph: `hero-1` untuk halaman umum, sampul cerita untuk detail cerita. Favicon (`src/app/icon.png`, `apple-icon.png`) dibuat dari `public/brand/allfilldev-logo.png` dengan `pnpm icons`.

## Deploy

Pola sama dengan tema lain di VPS aaPanel (ganti `temaN` dan port `30NN`):

1. Cari port kosong: `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`, cek `curl -I http://127.0.0.1:30NN` (harus 200).
5. Backup conf Nginx domain, tambah `location /` dengan `proxy_pass http://127.0.0.1:30NN` (salin dari conf tema7), komentari blok cache statis aaPanel, lalu `nginx -t && nginx -s reload`.
6. Pasang SSL Let's Encrypt di aaPanel.

Jangan menjalankan `pm2 update` atau me-restart app lain di VPS.
