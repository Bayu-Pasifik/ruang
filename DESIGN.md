# DESIGN: Ruang

Panduan desain visual dan gerak. Acuan untuk semua halaman. Bila ada keraguan, pilih yang lebih tenang.

## 1. Arah desain

**Satu kalimat:** galeri yang sepi, di mana foto bicara dan teks menunggu.

Prinsip:
1. **Foto lebih besar dari teks.** Teks mendukung, tidak bersaing.
2. **Ruang kosong adalah bahan.** Jarak lega sengaja dipakai, jangan diisi.
3. **Satu gerakan utama per layar.** Kalau dua efek bersaing, salah satu dibuang.
4. **Gerak mengikuti benda berat.** Lambat di awal, berhenti dengan tenang. Tidak ada pantulan atau goyangan.

Hindari: gradien ungu, kartu bergaris tebal dengan bayangan, ikon bulat berwarna, efek kaca, animasi yang berjalan terus tanpa sebab.

## 2. Warna

Paleta hangat dan mineral, terinspirasi beton, plester, dan kayu.

| Token | Nilai | Pemakaian |
|---|---|---|
| `--paper` | `#F1EEE8` | Latar utama |
| `--paper-2` | `#E7E2D9` | Latar bagian berselang, kartu |
| `--ink` | `#1B1A18` | Teks utama |
| `--ink-2` | `#5C5850` | Teks pendukung, keterangan |
| `--line` | `#C9C3B7` | Garis tipis, pemisah |
| `--clay` | `#A64A24` | Satu-satunya aksen: tautan aktif, penanda, hitungan |
| `--night` | `#14130F` | Latar bagian gelap (tirai, preloader, penutup) |

Aturan:
- Aksen `--clay` hanya dipakai pada elemen kecil. Tidak pernah sebagai latar besar.
- Kontras: `--ink` di atas `--paper` sekitar 15:1. `--ink-2` di atas `--paper` minimal 6:1. `--clay` di atas `--paper` 5,0:1 (lolos AA untuk teks kecil). Di atas `--night` hanya 3,2:1, jadi di sana hanya untuk teks besar atau ikon.
- Bagian gelap (`--night`) memakai teks `--paper`.
- Semua nilai di atas harus diperiksa ulang dengan alat kontras sebelum dikunci.

## 3. Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Tampilan (judul) | **Instrument Serif** | Reguler dan miring. Kesan editorial |
| Isi dan antarmuka | **Geist** atau **Inter Tight** | Bobot 400 dan 500 |
| Angka dan label kecil | **Geist Mono** | Huruf kapital, jarak huruf lebar |

Skala (desktop → mobile), memakai `clamp()`:

| Gaya | Ukuran | Tinggi baris | Dipakai di |
|---|---|---|---|
| `display-xl` | 9rem → 3.5rem | 0,92 | Judul hero |
| `display-l` | 5.5rem → 2.5rem | 0,95 | Judul halaman, daftar karya |
| `display-m` | 3rem → 1.75rem | 1,05 | Judul bagian |
| `body-l` | 1.5rem → 1.125rem | 1,4 | Pernyataan studio |
| `body` | 1rem | 1,6 | Teks isi |
| `label` | 0.75rem, kapital, jarak huruf 0,12em | 1,3 | Kategori, nomor, tahun |

Aturan:
- Judul memakai Instrument Serif, kata penting boleh dimiringkan.
- Lebar baris teks isi maksimal 62 karakter.
- Judul ditulis dalam huruf kecil kalimat, bukan kapital semua.

## 4. Grid dan jarak

- Grid 12 kolom, jarak antar kolom 24px (desktop), 16px (mobile).
- Margin sisi: 48px (desktop), 20px (mobile).
- Skala jarak: 4, 8, 16, 24, 40, 64, 104, 168 px.
- Jarak antar bagian besar: 168px di desktop, 104px di mobile.
- Susunan sengaja tidak simetris: judul di kolom 1 sampai 8, keterangan di kolom 10 sampai 12.
- Foto bisa menembus margin sisi (full-bleed) satu kali per halaman, tidak lebih.

## 5. Gerak

### 5.1 Token

| Token | Nilai | Pemakaian |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Muncul, buka |
| `--ease-in-out` | `cubic-bezier(0.76, 0, 0.24, 1)` | Tirai, transisi halaman |
| `--dur-s` | 300ms | Hover, indikator |
| `--dur-m` | 700ms | Muncul teks, foto |
| `--dur-l` | 1100ms | Tirai, transisi halaman, preloader |
| `--stagger` | 60ms | Jeda antar baris atau kata |

Padanan GSAP: `power4.out` untuk `--ease-out`, `power4.inOut` untuk `--ease-in-out`.

### 5.2 Aturan
- Hanya animasikan `transform` dan `opacity`. Pengecualian: `clip-path` untuk mask dan reveal.
- Jangan animasikan `width`, `height`, `top`, `left`.
- Satu bahasa gerak: **tirai dan mask**. Elemen dibuka dari tepi, tidak muncul dari kabur atau bergoyang.
- Muncul saat masuk layar sekali saja, tidak diulang saat menggulir balik.
- Durasi lebih dari 1100ms hanya untuk preloader.

### 5.3 Reduced motion
Dengan `prefers-reduced-motion: reduce`:
- Preloader dilewati.
- Tirai dan mask diganti fade 200ms.
- Parallax, horizontal pin, dan kursor khusus dimatikan. Galeri menjadi daftar vertikal.
- Lenis dimatikan, scroll bawaan peramban dipakai.

## 6. Komponen

### Header
Tinggi 72px. Logo kata "Ruang" (Instrument Serif, miring) di kiri. Tautan di tengah atau kanan: Karya, Tentang, Kontak, dengan indikator garis 1px `--clay` yang bergeser. Di mobile, tombol "Menu" membuka overlay layar penuh `--night` dengan tautan `display-l`.

### Bar progres
Garis 2px `--clay` di tepi atas, mengikuti scroll.

### Tombol
- Primer: teks `label` di dalam kotak sudut 0, garis 1px `--ink`. Hover: latar `--ink`, teks `--paper`, isi naik dari bawah (mask).
- Tautan teks: garis bawah 1px yang tergambar dari kiri saat hover.
- Tombol "Hubungi kami" memakai efek magnetik, jangkauan 60px, gerak maksimal 12px.

### Kursor khusus (desktop saja)
Lingkaran 12px, mode `difference` agar terlihat di atas foto terang dan gelap. Di atas foto karya melebar menjadi 72px dengan label "Lihat". Di galeri horizontal berlabel "Geser". Disembunyikan di `pointer: coarse`.

### Daftar karya
Baris tinggi 120px, garis `--line` di bawah. Isi: nomor (mono, kiri), judul `display-l` (tengah), kategori dan tahun (kanan, `label`). Hover: baris lain meredup ke 35%, pratinjau foto 320×420 mengikuti kursor dengan jeda halus.

### Kartu karya (galeri horizontal, mobile indeks)
Foto rasio 4:5, di bawahnya baris kecil: judul, kategori, tahun. Tanpa bingkai, tanpa bayangan, tanpa sudut membulat.

### Kartu tim
Foto rasio 3:4, nama di bawah dalam `body`, peran dalam `label`. Miring maksimal 6° saat hover.

### Slider sebelum dan sesudah
Gagang garis vertikal 1px dengan lingkaran 40px berpanah. Bisa digeser dengan jari, mouse, dan tombol panah. Atribut `role="slider"`, nilai 0 sampai 100.

### Formulir
Hanya garis bawah 1px per kolom, label kecil di atas. Fokus: garis berubah `--clay`. Kesalahan: teks pesan `--clay` di bawah kolom, bukan hanya warna.

### Footer
Latar `--night`. Judul besar "Mari bicara." memakai efek acak huruf (text-scramble) satu kali saat masuk layar. Di bawahnya alamat, surel, dan tautan sosial dalam `label`.

## 7. Susunan per halaman

**Beranda**
1. Hero: judul `display-xl` di kiri bawah, foto utama di kanan dengan bingkai tinggi, keterangan kecil di pojok.
2. Pernyataan: satu paragraf `body-l` selebar 8 kolom, kata menyala dari `--ink-2` ke `--ink`.
3. Karya pilihan: bagian `--night` dengan galeri horizontal, 5 panel.
4. Angka: tiga angka besar dalam satu baris, garis `--line` di atasnya.
5. Penutup: ajakan kontak dalam footer.

**Indeks karya**: judul halaman, baris filter (Semua, Rumah, Komersial, Interior), lalu daftar.

**Detail karya**: sampul penuh layar dibuka dengan lingkaran, judul dan data proyek dua kolom, foto besar bergantian satu kolom dan dua kolom, slider (jika ada), tautan "Karya berikutnya" dengan judul besar.

**Tentang**: judul, dua foto dengan kecepatan parallax berbeda diapit teks, tim, penghargaan dalam daftar bergaris.

**Kontak**: judul, formulir di kiri, alamat dan jam kerja di kanan.

## 8. Foto

- Pilih foto dengan cahaya alami dan komposisi tenang. Hindari foto yang terlalu jenuh warnanya.
- Satu tampilan warna untuk semua: sedikit hangat, kontras sedang. Samakan di tahap penyuntingan, bukan lewat filter CSS.
- Rasio yang dipakai: 4:5 (kartu), 16:9 (sampul), 3:4 (tim), 1:1 (detail).
- Semua gambar punya `width`, `height`, dan latar `--paper-2` sebagai placeholder.

## 9. Suara teks

Singkat, tenang, konkret. Kalimat pendek. Tidak memakai kata seperti "inovatif", "revolusioner", atau "solusi".

Contoh judul hero: *Ruang yang tenang untuk hidup yang ramai.*
Contoh tombol: "Lihat karya", "Hubungi kami", "Karya berikutnya".

## 10. Daftar periksa sebelum rilis

- [x] Semua warna dan kontras diperiksa dengan alat (`node scripts/contrast.mjs`).
- [ ] Tidak ada gerakan yang menganimasikan layout (`width`, `top`, dan sejenisnya).
- [ ] Setiap bagian layar punya paling banyak satu efek utama.
- [ ] Mode reduced motion diuji di setiap halaman.
- [ ] Aksen `--clay` tidak muncul sebagai latar besar.
- [ ] Semua foto punya teks alternatif dan ukuran tetap.
