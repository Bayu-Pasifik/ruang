# TASKS: Ruang

Urutan kerja dari awal sampai rilis. Centang `[x]` saat selesai. Estimasi dalam jam kerja, untuk satu orang.

Total estimasi: sekitar 52 jam.

## Fase 0: Persiapan (3 jam)

- [x] T0.1 Buat folder project `ruang`, inisialisasi Vite + React. (0,5)
- [x] T0.2 Pasang dependensi: `gsap`, `lenis`, `react-router-dom`. (0,5)
- [x] T0.3 Salin hanya kode demo yang diperlukan dari Motion Lab (17 efek) ke `src/effects/`. Jangan salin yang tidak dipakai. (1)
- [x] T0.4 Atur struktur folder, alias impor, dan skrip build. (0,5)
- [x] T0.5 Siapkan repo GitHub dan workflow GitHub Pages (`base: '/ruang/'`). (0,5)

Selesai bila: `npm run dev` menampilkan halaman kosong dan `npm run build` lolos.

## Fase 1: Fondasi desain (4 jam)

- [x] T1.1 Tulis token desain di `src/styles/tokens.css` sesuai DESIGN.md: warna, jenis huruf, jarak, easing, durasi. (1,5)
- [x] T1.2 Pasang font (self-host, `font-display: swap`). (0,5)
- [x] T1.3 Gaya dasar: reset, tipografi, grid 12 kolom, utilitas. (1)
- [x] T1.4 Aturan global `prefers-reduced-motion` dan fokus keyboard. (1)

Selesai bila: halaman uji menampilkan semua gaya tipografi dan warna sesuai DESIGN.md.

## Fase 2: Kerangka global (6 jam)

- [x] T2.1 Layout utama: header, footer, slot konten. (1)
- [x] T2.2 Scroll halus Lenis terhubung ke ScrollTrigger. (1)
- [x] T2.3 Navigasi atas dengan `sliding-nav-indicator`. (1)
- [x] T2.4 Menu layar penuh untuk mobile (`menu-fullscreen-overlay`). (1,5)
- [x] T2.5 Bar progres scroll. (0,5)
- [x] T2.6 Transisi halaman: tirai + reset scroll + dukungan tombol back. (1)

Selesai bila: pindah antar halaman kosong terasa mulus di desktop dan mobile.

## Fase 3: Konten dan data (4 jam)

- [x] T3.1 Kumpulkan dan kompres foto. Format WebP, tiga ukuran (640, 1280, 1920). (2)
- [x] T3.2 Tulis `projects.json`: 8 proyek, kategori, data, daftar foto, teks alternatif. (1)
- [x] T3.3 Tulis `team.json` dan `awards.json`. (0,5)
- [x] T3.4 Komponen gambar responsif dengan `srcset`, lazy load, dan rasio tetap agar tidak ada lompatan layout. (0,5)

Selesai bila: semua foto tampil tanpa lompatan layout.

## Fase 4: Beranda (9 jam)

- [x] T4.1 Preloader dengan hitungan dan tirai. Hanya tampil sekali per sesi. (1,5)
- [x] T4.2 Hero: judul `split-lines-mask-reveal`, foto `parallax-gambar-dalam-bingkai`. (2)
- [x] T4.3 Pernyataan studio dengan `word-highlight-on-scroll`. (1)
- [x] T4.4 Galeri horizontal ter-pin untuk 5 karya pilihan. Fallback vertikal di layar sempit. (3)
- [x] T4.5 Bagian angka dengan `counter`. (0,5)
- [x] T4.6 Ajakan kontak. (1)

Selesai bila: beranda berjalan penuh di 390px dan 1280px tanpa error di konsol.

## Fase 5: Karya dan detail karya (9 jam)

- [x] T5.1 Indeks karya: daftar teks besar dengan filter kategori. (2)
- [x] T5.2 Pratinjau foto yang mengikuti kursor (`hover-preview-list`). (2)
- [x] T5.3 Versi mobile indeks: kartu bergambar tanpa hover. (1)
- [x] T5.4 Halaman detail: sampul dengan `circle-reveal`, blok data proyek. (2)
- [x] T5.5 Galeri dengan `image-slice-transition`. (1,5)
- [x] T5.6 `before-after-slider` untuk proyek renovasi, termasuk dukungan keyboard. (0,5)
- [x] T5.7 Navigasi ke proyek berikutnya. (0)

Selesai bila: 8 halaman detail bisa dibuka dari indeks dan dari URL langsung.

## Fase 6: Tentang dan Kontak (5 jam)

- [x] T6.1 Halaman Tentang dengan `layered-parallax`. (2)
- [x] T6.2 Kartu tim dengan `tilt-card-3d`. (1)
- [x] T6.3 Daftar penghargaan. (0,5)
- [x] T6.4 Halaman Kontak dan formulir dengan validasi dasar. (1,5)

## Fase 7: Kursor khusus (3 jam)

- [x] T7.1 `custom-cursor-dengan-label` dengan label berubah per konteks. (2)
- [x] T7.2 `cursor-blend-mode` di atas foto. (0,5)
- [x] T7.3 Matikan seluruh kursor khusus di perangkat sentuh (`pointer: coarse`). (0,5)

## Fase 8: Aksesibilitas dan performa (6 jam)

- [x] T8.1 Uji `prefers-reduced-motion` di semua 17 efek. Ganti dengan fade atau matikan. (1,5)
- [x] T8.2 Audit keyboard: urutan fokus, menu, galeri, slider. (1)
- [x] T8.3 Audit kontras dan teks alternatif. (0,5)
- [x] T8.4 Lighthouse mobile pada semua halaman. Perbaiki sampai target tercapai. (2)
- [x] T8.5 Pecah bundel per rute (lazy import) dan periksa ukuran JS awal. (1)

Selesai bila: Performance ≥ 90, Accessibility ≥ 95 di semua halaman.

## Fase 9: Uji lintas perangkat (3 jam)

- [x] T9.1 Playwright: semua rute dimuat tanpa error di 390px, 768px, 1280px. (1,5)
- [x] T9.2 Uji manual di iOS Safari dan Android Chrome, khusus galeri horizontal dan transisi halaman. (1)
  - Dikerjakan lewat emulasi (`npm run e2e:mobile`: iPhone 13 di WebKit, Pixel 7 di Chromium). Uji di perangkat fisik belum dilakukan.
- [x] T9.3 Perbaiki temuan. (0,5)

## Fase 10: Rilis (3 jam)

- [x] T10.1 SEO: judul, deskripsi, Open Graph, `sitemap.xml`, `robots.txt`. (1)
- [x] T10.2 README: tujuan, stack, cara menjalankan, atribusi foto, catatan bahwa konten fiktif. (1)
- [x] T10.3 Push ke GitHub dan verifikasi deploy di GitHub Pages, termasuk muat ulang di rute dalam. (1)

Catatan: GitHub Pages tidak mendukung rute SPA langsung. Gunakan `HashRouter` atau salin `index.html` menjadi `404.html`. Putuskan di T0.4.

## Fase 11: Opsional

- [x] Versi bahasa Inggris.
- [x] Mode gelap.
- [x] Animasi halaman 404.
- [ ] Domain khusus. (Belum: butuh domain milik pemilik. Langkah: beli domain, tambahkan `public/CNAME`, ubah `base` di `vite.config.js` menjadi `/`, dan perbarui `SITE_URL` di `src/data/seo.js`.)

## Urutan prioritas jika waktu terbatas

Kerjakan Fase 0, 1, 2, 3, 4, 5, 8, 10 dulu. Fase 6, 7, 9 menyusul. Hasilnya sudah situs yang utuh dan layak tampil.
