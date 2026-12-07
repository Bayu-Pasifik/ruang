// Menyusun src/data/projects.json dari manifest foto + metadata proyek (fiktif).
import { readFileSync, writeFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('scripts/photos.manifest.json', 'utf8'));

const sceneAlt = {
  facade: 'Tampak depan bangunan dengan bukaan jendela berirama dan pohon di halaman',
  interior: 'Ruang dalam dengan jendela tinggi, lantai kayu, dan cahaya siang yang masuk miring',
  courtyard: 'Halaman tengah dengan satu pohon di antara dua massa bangunan dan kanopi kayu',
  detail: 'Detail dinding dengan bayangan diagonal dan panel kayu',
  stairs: 'Tangga bertingkat dari beton dan kayu yang naik ke ruang atas',
};

const meta = [
  { slug: 'rumah-teduh', title: 'Rumah Teduh', category: 'Rumah', year: 2025, location: 'Bandung', area: 240, role: 'Arsitektur dan interior', summary: 'Rumah keluarga dengan halaman tengah yang menjaga udara tetap bergerak.', text: 'Lahan sempit di lereng utara kami baca sebagai halaman tengah. Semua ruang menghadap ke sana. Atap lebar menahan hujan dan panas, sementara dinding bata ekspos dibiarkan menua tanpa cat.' },
  { slug: 'kantor-lantai-9', title: 'Kantor Lantai 9', category: 'Komersial', year: 2024, location: 'Jakarta', area: 820, role: 'Interior dan pengawasan', summary: 'Kantor konsultan dengan satu lantai terbuka dan sembilan ruang rapat kecil.', text: 'Klien meminta ruang kerja tanpa sekat. Kami menjawab dengan satu lantai terbuka, lalu menaruh ruang rapat sebagai kotak kayu yang berdiri sendiri. Akustik diselesaikan dengan panel felt di langit-langit.' },
  { slug: 'paviliun-kopi', title: 'Paviliun Kopi', category: 'Komersial', year: 2024, location: 'Yogyakarta', area: 160, role: 'Arsitektur', summary: 'Kedai kopi satu lantai dari bata merah dengan kanopi kayu panjang.', text: 'Bata merah dari pengrajin setempat membentuk dua dinding panjang. Di antaranya ada ruang terbuka dengan satu pohon yang sudah ada sebelum kami datang, dan kami menjaganya.' },
  { slug: 'rumah-di-lereng', title: 'Rumah di Lereng', category: 'Rumah', year: 2023, location: 'Malang', area: 310, role: 'Arsitektur dan lanskap', summary: 'Rumah bertingkat yang mengikuti kontur tanah, dengan taman di tiga level.', text: 'Rumah ini tidak meratakan tanah. Lantai mengikuti kontur, tangga menjadi tulang punggung, dan setiap level punya taman kecil sendiri.' },
  { slug: 'galeri-cahaya', title: 'Galeri Cahaya', category: 'Interior', year: 2025, location: 'Surabaya', area: 420, role: 'Interior', summary: 'Galeri seni dengan cahaya alami yang disaring lewat langit-langit berlapis.', text: 'Karya seni butuh cahaya yang tenang. Kami menyaring cahaya siang lewat tiga lapis kisi, sehingga dinding tetap terang tanpa silau di mata pengunjung.' },
  { slug: 'apartemen-kenanga', title: 'Apartemen Kenanga', category: 'Interior', year: 2025, location: 'Jakarta', area: 96, role: 'Renovasi interior', summary: 'Renovasi apartemen tua: dinding dibuka, cahaya masuk, lantai kayu diganti.', text: 'Apartemen ini gelap dan terpotong-potong. Kami membuka dua dinding, mengganti lantai dengan kayu jati bekas, dan menyatukan dapur dengan ruang tengah. Geser untuk melihat sebelum dan sesudah.', renovation: true },
  { slug: 'toko-roti-tanah', title: 'Toko Roti Tanah', category: 'Komersial', year: 2023, location: 'Semarang', area: 88, role: 'Arsitektur dan interior', summary: 'Toko roti kecil dengan dinding tanah dan oven yang terlihat dari jalan.', text: 'Oven adalah pertunjukannya, jadi kami menaruhnya di jendela depan. Dinding tanah dipadatkan setempat dan dibiarkan berwarna asli.' },
  { slug: 'rumah-halaman', title: 'Rumah Halaman', category: 'Rumah', year: 2022, location: 'Depok', area: 180, role: 'Arsitektur', summary: 'Rumah satu lantai yang mengelilingi halaman berumput untuk empat generasi.', text: 'Empat generasi tinggal di satu atap. Kami memberi mereka halaman bersama dan kamar masing-masing yang menghadap ke sana, supaya bisa bersama tanpa saling mengganggu.' },
];

const projects = meta.map((m, i) => {
  const shots = manifest[m.slug];
  const photos = shots.map((p, n) => ({
    src: `img/projects/${m.slug}/${p.name}`,
    w: p.w,
    h: p.h,
    alt: `${m.title}, foto ${n + 1}: ${sceneAlt[p.scene]}`,
  }));
  const out = {
    slug: m.slug,
    title: m.title,
    number: String(i + 1).padStart(2, '0'),
    category: m.category,
    year: m.year,
    location: m.location,
    area: m.area,
    role: m.role,
    summary: m.summary,
    text: m.text,
    featured: ['rumah-teduh', 'kantor-lantai-9', 'paviliun-kopi', 'galeri-cahaya', 'rumah-di-lereng'].indexOf(m.slug),
    cover: photos[0],
    photos,
  };
  if (m.renovation) {
    out.compare = {
      before: { src: 'img/projects/apartemen-kenanga/before', w: 1920, h: 1080, alt: 'Apartemen Kenanga sebelum renovasi: ruang gelap dan terbagi dinding' },
      after: { src: 'img/projects/apartemen-kenanga/after', w: 1920, h: 1080, alt: 'Apartemen Kenanga sesudah renovasi: ruang terbuka, lantai kayu, cahaya masuk' },
    };
  }
  return out;
});

writeFileSync('src/data/projects.json', JSON.stringify(projects, null, 2));
console.log(projects.length, 'proyek');
