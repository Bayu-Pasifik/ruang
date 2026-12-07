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

const sceneAltEn = {
  facade: 'Front view of the building with rhythmic window openings and trees in the yard',
  interior: 'Interior with tall windows, a wooden floor, and slanted daylight',
  courtyard: 'Central courtyard with a single tree between two building masses and a timber canopy',
  detail: 'Wall detail with diagonal shadows and a wooden panel',
  stairs: 'Stepped stairs of concrete and wood rising to the upper floor',
};

const en = {
  'rumah-teduh': { role: 'Architecture and interior', summary: 'A family house with a central courtyard that keeps the air moving.', text: 'We read the narrow plot on the northern slope as a central courtyard. Every room faces it. A wide roof shields from rain and heat, while the exposed brick walls are left to age without paint.' },
  'kantor-lantai-9': { role: 'Interior and site supervision', summary: 'A consultancy office with one open floor and nine small meeting rooms.', text: 'The client asked for a workplace without partitions. We answered with one open floor, then placed the meeting rooms as free-standing timber boxes. Acoustics are handled with felt panels on the ceiling.' },
  'paviliun-kopi': { role: 'Architecture', summary: 'A single-storey coffee shop of red brick with a long timber canopy.', text: 'Red brick from local makers forms two long walls. Between them is an open space with a tree that was there before we arrived, and we kept it.' },
  'rumah-di-lereng': { role: 'Architecture and landscape', summary: 'A multi-level house that follows the contour of the land, with gardens on three levels.', text: 'This house does not flatten the land. The floors follow the contour, the stairs become the spine, and each level has a small garden of its own.' },
  'galeri-cahaya': { role: 'Interior', summary: 'An art gallery where natural light is filtered through a layered ceiling.', text: 'Art needs calm light. We filter daylight through three layers of lattice, so the walls stay bright without glare in the eyes of visitors.' },
  'apartemen-kenanga': { role: 'Interior renovation', summary: 'Renovation of an old apartment: walls opened up, light let in, the floor replaced with timber.', text: 'The apartment was dark and chopped up. We opened two walls, replaced the floor with reclaimed teak, and joined the kitchen with the main room. Drag the slider to see before and after.' },
  'toko-roti-tanah': { role: 'Architecture and interior', summary: 'A small bakery with earthen walls and an oven visible from the street.', text: 'The oven is the show, so we put it in the front window. The earth walls were rammed in place and left in their natural color.' },
  'rumah-halaman': { role: 'Architecture', summary: 'A single-storey house around a lawn courtyard for four generations.', text: 'Four generations live under one roof. We gave them a shared courtyard and private rooms that face it, so they can be together without getting in the way of one another.' },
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
    alt_en: `${m.title}, photo ${n + 1}: ${sceneAltEn[p.scene]}`,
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
    role_en: en[m.slug].role,
    summary_en: en[m.slug].summary,
    text_en: en[m.slug].text,
    featured: ['rumah-teduh', 'kantor-lantai-9', 'paviliun-kopi', 'galeri-cahaya', 'rumah-di-lereng'].indexOf(m.slug),
    cover: photos[0],
    photos,
  };
  if (m.renovation) {
    out.compare = {
      before: { src: 'img/projects/apartemen-kenanga/before', w: 1920, h: 1080, alt: 'Apartemen Kenanga sebelum renovasi: ruang gelap dan terbagi dinding', alt_en: 'Apartemen Kenanga before renovation: a dark room divided by walls' },
      after: { src: 'img/projects/apartemen-kenanga/after', w: 1920, h: 1080, alt: 'Apartemen Kenanga sesudah renovasi: ruang terbuka, lantai kayu, cahaya masuk', alt_en: 'Apartemen Kenanga after renovation: an open room, timber floor, light coming in' },
    };
  }
  return out;
});

writeFileSync('src/data/projects.json', JSON.stringify(projects, null, 2));
console.log(projects.length, 'proyek');
