# PRD: Ruang, situs portofolio studio arsitektur

Versi 0.1 · 7 Desember 2026 · Status: draf untuk disetujui

## 1. Ringkasan

Ruang adalah situs portofolio untuk studio arsitektur dan interior fiktif. Foto karya menjadi pusat perhatian. Gerak dipakai untuk mengarahkan mata dan membangun suasana, bukan untuk pamer efek.

Proyek ini juga berfungsi sebagai etalase kemampuan pembuatnya. Efek diambil dari katalog Motion Lab (145 efek), dipilih yang berlabel Ringan atau Sedang.

## 2. Tujuan

1. Menampilkan 8 proyek karya dengan kualitas setara situs studio profesional.
2. Memakai 16 efek terpilih dari Motion Lab secara konsisten, dengan satu bahasa gerak.
3. Tetap lancar di HP kelas menengah: skor Lighthouse Performance minimal 90 di mobile.
4. Menjadi template yang bisa dijual ulang ke klien studio arsitek, fotografer, atau desainer interior.

Di luar tujuan: CMS, login, e-commerce, backend. Konten statis dari file JSON.

## 3. Pengguna

| Persona | Kebutuhan | Yang dicari di situs |
|---|---|---|
| Calon klien (pemilik rumah, pengembang kecil) | Menilai gaya dan kualitas studio | Foto besar, daftar karya, cara menghubungi |
| Rekruter / rekan studio | Menilai profil dan tim | Halaman tentang, daftar penghargaan |
| Pemilik portofolio (pembuat situs) | Menunjukkan kemampuan front-end | Gerak halus, performa, kode rapi |

## 4. Halaman dan fitur

### 4.1 Beranda
- Preloader dengan hitungan 0 sampai 100 lalu tirai terbuka.
- Hero: judul besar muncul per baris, satu foto utama dengan parallax di dalam bingkai.
- Pernyataan studio: teks panjang yang menyala kata demi kata saat di-scroll.
- Karya pilihan: galeri horizontal yang di-pin, 5 proyek.
- Angka studio: proyek selesai, tahun berdiri, penghargaan.
- Ajakan kontak di bagian bawah.

### 4.2 Karya (indeks)
- Daftar proyek berbentuk teks besar. Hover memunculkan pratinjau foto yang mengikuti kursor.
- Filter kategori: Rumah, Komersial, Interior.
- Di layar sentuh, daftar berubah menjadi kartu bergambar (tanpa hover).

### 4.3 Detail karya
- Masuk lewat transisi tirai antar halaman.
- Foto sampul dibuka dengan lingkaran yang membesar.
- Galeri foto bergantian dengan transisi irisan gambar.
- Perbandingan sebelum dan sesudah untuk proyek renovasi (1 proyek).
- Data proyek: lokasi, luas, tahun, peran.
- Navigasi ke proyek berikutnya.

### 4.4 Tentang
- Cerita studio dengan teks dan foto yang bergeser berbeda kecepatan (parallax berlapis).
- Tim: 4 orang, kartu dengan efek miring ringan.
- Penghargaan dan publikasi dalam daftar.

### 4.5 Kontak
- Formulir sederhana (nama, email, pesan) yang mengirim lewat `mailto:` atau layanan formulir pihak ketiga. Keputusan akhir ada di bagian Pertanyaan Terbuka.
- Alamat, jam kerja, tautan sosial.

### 4.6 Elemen global
- Kursor khusus berlabel ("Lihat", "Geser", "Tutup") di desktop. Mati di layar sentuh.
- Navigasi atas dengan indikator yang bergeser, menu layar penuh di mobile.
- Bar progres scroll tipis di atas.
- Scroll halus (Lenis).

## 5. Pemetaan efek ke fitur

| Efek (id di Motion Lab) | Dipakai di | Alasan |
|---|---|---|
| `preloader-counter-curtain` | Pembuka beranda | Kesan pertama |
| `page-transition-curtain`, `route-transition-react` | Pindah halaman | Tidak ada kedipan putih |
| `split-lines-mask-reveal` | Judul hero dan judul halaman | Rapi dan tegas |
| `parallax-gambar-dalam-bingkai` | Foto hero, foto Tentang | Kedalaman tanpa memindahkan layout |
| `layered-parallax` | Halaman Tentang | Cerita berlapis |
| `word-highlight-on-scroll` | Pernyataan studio | Teks panjang tetap terbaca |
| `horizontal-scroll-pinned` | Karya pilihan di beranda | Galeri terasa seperti pameran |
| `hover-preview-list` | Indeks karya | Cepat menjelajah banyak proyek |
| `custom-cursor-dengan-label` | Global desktop | Memberi petunjuk aksi |
| `cursor-blend-mode` | Kursor di atas foto | Kursor tetap terlihat di terang dan gelap |
| `circle-reveal` | Pembuka detail karya | Fokus ke foto sampul |
| `image-slice-transition` | Galeri detail | Ganti foto tanpa memotong ritme |
| `before-after-slider` | Proyek renovasi | Bukti hasil kerja |
| `tilt-card-3d` | Kartu tim | Interaksi kecil yang halus |
| `counter` | Angka studio | Ringan dan jelas |
| `sliding-nav-indicator`, `menu-fullscreen-overlay` | Navigasi | Konsisten di semua ukuran layar |
| `scroll-progress-indicator`, `smooth-scroll` | Global | Kenyamanan membaca |

Total: 17 id efek unik. Semuanya berlabel Ringan atau Sedang di katalog.

Sengaja tidak dipakai: semua efek berlabel Berat (partikel 3D, fluid cursor, distorsi WebGL), efek teks ekspresif (glitch, kinetic). Keduanya merusak nada tenang dan membebani HP.

## 6. Kebutuhan non-fungsional

- **Performa**: LCP di bawah 2,5 detik di mobile 4G. Foto dimuat lazy, format WebP atau AVIF, ukuran responsif lewat `srcset`.
- **Aksesibilitas**: hormati `prefers-reduced-motion` (semua efek diganti fade sederhana atau mati). Kontras teks minimal WCAG AA. Seluruh navigasi bisa dioperasikan dengan keyboard. Teks alternatif untuk semua foto.
- **Responsif**: diuji di 390px, 768px, 1280px, 1920px.
- **Peramban**: Chrome, Safari, Firefox, Edge dua versi terakhir.
- **Mobile**: galeri horizontal tetap bisa dipakai dengan jari. Kursor khusus dimatikan.
- **SEO**: judul dan deskripsi per halaman, Open Graph, `sitemap.xml`.

## 7. Konten

Semua konten fiktif. Foto memakai gambar bebas lisensi (misalnya Unsplash) dengan atribusi di halaman Tentang. Teks ditulis dalam bahasa Indonesia, dengan opsi bahasa Inggris di tahap lanjutan.

- 8 proyek, masing-masing 6 sampai 10 foto.
- 4 anggota tim.
- 3 penghargaan fiktif, ditandai jelas sebagai contoh di README agar tidak menyesatkan.

## 8. Stack

React, Vite, GSAP (ScrollTrigger), Lenis, React Router. CSS biasa dengan variabel (tanpa framework CSS). Deploy ke GitHub Pages dengan workflow yang sama seperti Motion Lab.

## 9. Metrik keberhasilan

- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95.
- Semua halaman bebas error di konsol.
- Seluruh 17 efek berjalan dan lolos uji `prefers-reduced-motion`.
- Waktu muat pertama di bawah 3 detik di throttling "Slow 4G".

## 10. Risiko

| Risiko | Dampak | Penanganan |
|---|---|---|
| Foto besar memperlambat halaman | Skor performa turun | Kompres, ukuran responsif, lazy load, preload hanya foto hero |
| Galeri horizontal bentrok dengan Lenis di iOS | Scroll macet | Uji di perangkat nyata, siapkan fallback scroll vertikal biasa |
| Transisi halaman membuat posisi scroll salah | Pengguna bingung | Reset scroll di akhir transisi, uji tombol back |
| Terlalu banyak efek membuat situs ramai | Foto kalah perhatian | Aturan: satu efek utama per bagian layar |

## 11. Pertanyaan terbuka

1. Formulir kontak: `mailto:` saja atau memakai layanan formulir pihak ketiga?
2. Perlu versi bahasa Inggris sejak awal?
3. Foto: memakai foto bebas lisensi, atau pengguna menyediakan foto sendiri?
