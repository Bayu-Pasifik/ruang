# Ruang

Situs portofolio untuk studio arsitektur dan interior **fiktif**. Foto menjadi pusat perhatian, gerak hanya mengarahkan mata. Proyek ini juga etalase kemampuan front-end: 17 efek terpilih dari katalog [Motion Lab](https://github.com/Bayu-Pasifik/motion-lab), semuanya berlabel Ringan atau Sedang.

Demo: https://bayu-pasifik.github.io/ruang/

Dokumen perencanaan: [PRD](PRD.md), [DESIGN](DESIGN.md), [TASKS](TASKS.md).

## Konten fiktif, gambar buatan sendiri

- Studio, tim, proyek, alamat, dan penghargaan semuanya **fiktif**. Penghargaan ditandai "(contoh)" di halaman Tentang agar tidak menyesatkan.
- Semua gambar adalah **ilustrasi prosedural** yang dibuat oleh `scripts/make-photos.mjs` (SVG dirender dengan `sharp` ke WebP). Tidak ada foto pihak ketiga, jadi tidak ada atribusi lisensi yang perlu dicantumkan. Untuk memakai foto asli, ganti isi `public/img/` dengan file `nama-640.webp`, `nama-1280.webp`, `nama-1920.webp` dan sesuaikan `src/data/projects.json`.
- Formulir kontak memakai `mailto:` (tanpa backend). Alamat email di `src/data/site.js` adalah contoh.

## Stack

React 19, Vite, GSAP (ScrollTrigger, SplitText, ScrambleText), Lenis, React Router. CSS biasa dengan variabel, tanpa framework CSS. Font self-host: Instrument Serif, Geist, Geist Mono.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil di dist/, termasuk 404.html
npm run preview
```

Skrip bantu:

| Perintah | Fungsi |
|---|---|
| `node scripts/make-photos.mjs` | Membuat ulang semua gambar di `public/img/` |
| `node scripts/build-projects.mjs` | Menyusun `src/data/projects.json` dari manifest foto |
| `npm run seo` | Membuat `sitemap.xml`, `robots.txt`, `og.jpg` |
| `npm run contrast` | Memeriksa kontras pasangan warna desain (WCAG) |
| `npm run e2e [url]` | Playwright: 13 rute di 390, 768, 1280 px tanpa error konsol dan overflow |
| `npm run e2e:mobile [url]` | Emulasi iPhone (WebKit) dan Pixel (Chromium) |

Skrip e2e memakai `playwright-core`. Beri `CHROME_PATH` bila peramban bawaan belum terpasang.

## Efek yang dipakai

| Efek | Berkas | Dipakai di |
|---|---|---|
| `smooth-scroll` | `effects/smoothScroll.js` | Global |
| `scroll-progress-indicator` | `effects/ScrollProgress.jsx` | Global |
| `sliding-nav-indicator` | `effects/SlidingNav.jsx` | Header |
| `menu-fullscreen-overlay` | `effects/MenuOverlay.jsx` | Menu mobile |
| `page-transition-curtain`, `route-transition-react` | `effects/PageTransition.jsx` | Pindah halaman |
| `preloader-counter-curtain` | `effects/Preloader.jsx` | Pembuka beranda, sekali per sesi |
| `split-lines-mask-reveal` | `effects/SplitLines.jsx` | Judul |
| `parallax-gambar-dalam-bingkai` | `effects/Parallax.jsx` | Hero, Tentang |
| `layered-parallax` | `effects/LayeredParallax.jsx` | Tentang |
| `word-highlight-on-scroll` | `effects/WordHighlight.jsx` | Pernyataan studio |
| `horizontal-scroll-pinned` | `effects/HorizontalScroll.jsx` | Karya pilihan |
| `hover-preview-list` | `effects/HoverPreview.jsx` | Indeks karya |
| `custom-cursor-dengan-label`, `cursor-blend-mode` | `effects/Cursor.jsx` | Desktop |
| `circle-reveal` | `effects/CircleReveal.jsx` | Sampul detail karya |
| `image-slice-transition` | `effects/ImageSlice.jsx` | Galeri detail |
| `before-after-slider` | `effects/BeforeAfter.jsx` | Apartemen Kenanga |
| `tilt-card-3d` | `effects/TiltCard.jsx` | Kartu tim |
| `counter` | `effects/Counter.jsx` | Angka studio |

Tambahan kecil dari DESIGN.md: `Magnetic.jsx` (tombol "Hubungi kami") dan `Scramble.jsx` (judul footer).

## Bahasa dan tema

- **Dua bahasa**: Indonesia dan Inggris. Tombol ID/EN di header; pilihan tersimpan, dan kunjungan pertama mengikuti bahasa peramban. Teks ada di `src/i18n/id.js` dan `src/i18n/en.js`, data proyek memakai bidang `*_en`.
- **Mode gelap**: tombol di header, tersimpan, awalnya mengikuti preferensi sistem. Token di `tokens.css`; kontrasnya dicek oleh `npm run contrast`.
- Halaman 404 memakai animasi denah yang digambar garis demi garis.

## Aksesibilitas dan gerak

- `prefers-reduced-motion: reduce`: preloader dilewati, tirai dan mask diganti fade, parallax, pin horizontal, tilt, dan kursor khusus mati, Lenis mati. Galeri karya pilihan menjadi daftar vertikal.
- Kursor khusus mati di layar sentuh (`pointer: coarse`).
- Keyboard: tautan lewati konten, fokus terlihat, menu penuh layar mengunci fokus dan tertutup dengan Esc, slider sebelum/sesudah bisa digeser dengan panah, fokus pada kartu galeri horizontal menggulir halaman ke kartu itu.
- Kontras warna dicek dengan `npm run contrast`. `--clay` bernilai `#A64A24` (5,0:1 di atas `--paper`).

## Hasil ukur

Lighthouse mobile pada situs yang sudah live di GitHub Pages (simulasi Slow 4G):

| Halaman | Performance | Accessibility | Best Practices | SEO | LCP |
|---|---|---|---|---|---|
| Beranda | 90 | 100 | 100 | 100 | 2,2 s |
| Karya | 90 | 100 | 100 | 100 | 2,0 s |
| Detail karya (Rumah Teduh) | 91 | 100 | 100 | 100 | 2,2 s |
| Detail karya (Apartemen Kenanga) | 90 | 100 | 100 | 100 | 2,3 s |
| Tentang | 94 | 100 | 100 | 100 | 1,7 s |
| Kontak | 91 | 100 | 100 | 100 | 2,1 s |

Skor Performance berada tepat di atas target 90 dan bisa bergeser beberapa poin antar-pengukuran. 39 kombinasi rute dan lebar layar lolos `npm run e2e` terhadap situs live. JS awal sekitar 144 kB (gzip); tiap halaman dimuat lewat `import()` terpisah.

Uji perangkat: emulasi iPhone dan Pixel lolos. **Belum diuji di perangkat fisik** (iOS Safari, Android Chrome).

## Deploy

Workflow `.github/workflows/pages.yml` membangun dan menerbitkan ke GitHub Pages dengan `base: '/ruang/'`. GitHub Pages tidak punya rute SPA. Build membuat `index.html` sendiri untuk setiap rute yang dikenal (status 200, baik untuk SEO) dan menyalin `index.html` menjadi `404.html` untuk rute lain, sehingga muat ulang di rute dalam tetap berjalan.

Rute `/gaya` adalah halaman uji gaya untuk pengembangan.
