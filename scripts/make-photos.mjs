// Membuat foto "render" arsitektur fiktif secara prosedural (tanpa foto pihak ketiga, tanpa lisensi).
// Keluaran: public/img/<kategori>/<nama>-<lebar>.webp dalam tiga ukuran (640, 1280, 1920).
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const SIZES = [640, 1280, 1920];
const RATIOS = { '16:9': 16 / 9, '4:5': 4 / 5, '1:1': 1, '3:4': 3 / 4 };

const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const P = {
  sand:   { skyA: '#e9dcc8', skyB: '#f3ead9', wall: '#d8c6a8', wall2: '#bfa985', wood: '#8a5a3a', shade: '#3a2e22', ground: '#b9a47f', green: '#6b7a4e' },
  stone:  { skyA: '#d9dde0', skyB: '#eceeed', wall: '#c9c6bf', wall2: '#a9a59c', wood: '#7a5638', shade: '#2b2a27', ground: '#9d998f', green: '#5f6e55' },
  clay:   { skyA: '#ecd6c4', skyB: '#f5e8da', wall: '#c98a63', wall2: '#a96d49', wood: '#5e3b27', shade: '#35241a', ground: '#b79a80', green: '#7a7a4a' },
  white:  { skyA: '#e3e7ea', skyB: '#f3f2ee', wall: '#ebe8e1', wall2: '#cfcbc1', wood: '#a0764f', shade: '#34322e', ground: '#bdb8ac', green: '#66775a' },
  dusk:   { skyA: '#c9b9a8', skyB: '#e9cfae', wall: '#8d8277', wall2: '#6b6258', wood: '#b07a4c', shade: '#1f1b17', ground: '#7d725f', green: '#55603f' },
  moss:   { skyA: '#dfe3d6', skyB: '#eef0e4', wall: '#b9bfa6', wall2: '#8f9879', wood: '#7b5236', shade: '#2a2e22', ground: '#9aa186', green: '#56683f' },
  ink:    { skyA: '#bfc3c4', skyB: '#dcdddb', wall: '#6d6f6d', wall2: '#4c4e4d', wood: '#a7794f', shade: '#161615', ground: '#5d5f5c', green: '#4e5d46' },
  bone:   { skyA: '#efe6d7', skyB: '#f7f1e6', wall: '#e2d6c0', wall2: '#c8b898', wood: '#94603b', shade: '#3b3126', ground: '#cdbd9c', green: '#788457' },
};

const defs = (c, W, H) => `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.skyA}"/><stop offset="1" stop-color="${c.skyB}"/></linearGradient>
  <linearGradient id="lightL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="shadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.shade}" stop-opacity=".0"/><stop offset="1" stop-color="${c.shade}" stop-opacity=".35"/></linearGradient>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .09 0"/></filter>
</defs>`;

const finish = (W, H) => `<rect width="${W}" height="${H}" fill="url(#shadeV)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;

function facade(c, r, W, H) {
  const gy = H * 0.82;
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect y="${gy}" width="${W}" height="${H - gy}" fill="${c.ground}"/>`;
  const blocks = 3 + Math.floor(r() * 2);
  let x = W * 0.08;
  for (let i = 0; i < blocks; i++) {
    const bw = W * (0.16 + r() * 0.2), bh = H * (0.3 + r() * 0.4), by = gy - bh;
    const fill = i % 2 ? c.wall2 : c.wall;
    s += `<rect x="${x}" y="${by}" width="${bw}" height="${bh}" fill="${fill}"/>`;
    const cols = 2 + Math.floor(r() * 3), rows = Math.max(1, Math.floor(bh / (H * 0.12)));
    for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) {
      if (r() < 0.25) continue;
      const wx = x + bw * 0.1 + (a * bw * 0.8) / cols, wy = by + bh * 0.08 + (b * bh * 0.84) / rows;
      s += `<rect x="${wx}" y="${wy}" width="${(bw * 0.8) / cols * 0.7}" height="${(bh * 0.84) / rows * 0.62}" fill="${c.shade}" opacity="${0.55 + r() * 0.3}"/>`;
    }
    if (r() < 0.6) s += `<rect x="${x}" y="${by - H * 0.012}" width="${bw * 1.08}" height="${H * 0.014}" fill="${c.wood}"/>`;
    s += `<rect x="${x}" y="${by}" width="${bw}" height="${bh}" fill="url(#lightL)"/>`;
    x += bw + W * (0.01 + r() * 0.03);
  }
  for (let i = 0; i < 5; i++) {
    const tx = r() * W, tr = H * (0.04 + r() * 0.05);
    s += `<rect x="${tx - 2}" y="${gy - tr}" width="4" height="${tr}" fill="${c.shade}" opacity=".6"/><circle cx="${tx}" cy="${gy - tr * 1.2}" r="${tr}" fill="${c.green}"/>`;
  }
  return s;
}

function interior(c, r, W, H) {
  const fy = H * 0.7;
  let s = `<rect width="${W}" height="${H}" fill="${c.wall}"/><rect y="${fy}" width="${W}" height="${H - fy}" fill="${c.wood}" opacity=".85"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${(i * W) / 12}" y="${fy}" width="1.5" height="${H - fy}" fill="${c.shade}" opacity=".18"/>`;
  const wx = W * (0.1 + r() * 0.15), ww = W * (0.35 + r() * 0.2), wy = H * 0.1, wh = fy - H * 0.2;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#sky)"/>`;
  const mullions = 2 + Math.floor(r() * 2);
  for (let i = 1; i <= mullions; i++) s += `<rect x="${wx + (ww * i) / (mullions + 1) - 3}" y="${wy}" width="6" height="${wh}" fill="${c.shade}" opacity=".8"/>`;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="${c.shade}" stroke-width="8" opacity=".85"/>`;
  s += `<polygon points="${wx},${wy + wh} ${wx + ww},${wy + wh} ${wx + ww + W * 0.3},${H} ${wx - W * 0.1},${H}" fill="#fff" opacity=".22"/>`;
  s += `<rect x="${W * 0.62}" y="${fy - H * 0.16}" width="${W * 0.28}" height="${H * 0.16}" fill="${c.wall2}"/><rect x="${W * 0.62}" y="${fy - H * 0.2}" width="${W * 0.28}" height="${H * 0.05}" fill="${c.shade}" opacity=".75"/>`;
  s += `<circle cx="${W * 0.5}" cy="${fy - H * 0.08}" r="${H * 0.06}" fill="${c.green}"/><rect x="${W * 0.5 - 8}" y="${fy - H * 0.04}" width="16" height="${H * 0.04}" fill="${c.wood}"/>`;
  return s;
}

function courtyard(c, r, W, H) {
  const gy = H * 0.75;
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect y="${gy}" width="${W}" height="${H - gy}" fill="${c.ground}"/>`;
  s += `<rect x="0" y="${H * 0.28}" width="${W * 0.34}" height="${gy - H * 0.28}" fill="${c.wall}"/><rect x="${W * 0.66}" y="${H * 0.18}" width="${W * 0.34}" height="${gy - H * 0.18}" fill="${c.wall2}"/>`;
  s += `<rect x="${W * 0.1}" y="${H * 0.14}" width="${W * 0.8}" height="${H * 0.06}" fill="${c.wood}"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${W * 0.1 + (i * W * 0.8) / 8 - 3}" y="${H * 0.2}" width="6" height="${gy - H * 0.2}" fill="${c.shade}" opacity=".35"/>`;
  const tx = W * (0.4 + r() * 0.2);
  s += `<rect x="${tx - 5}" y="${H * 0.45}" width="10" height="${gy - H * 0.45}" fill="${c.shade}" opacity=".7"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${tx + (r() - 0.5) * W * 0.18}" cy="${H * 0.4 + (r() - 0.5) * H * 0.12}" r="${H * (0.07 + r() * 0.05)}" fill="${c.green}" opacity=".92"/>`;
  s += `<polygon points="0,${H} ${W * 0.3},${gy} ${W * 0.7},${gy} ${W},${H}" fill="${c.wall2}" opacity=".35"/>`;
  return s;
}

function detail(c, r, W, H) {
  let s = `<rect width="${W}" height="${H}" fill="${c.wall}"/>`;
  const n = 7 + Math.floor(r() * 5);
  for (let i = 0; i < n; i++) {
    const x = (i * W) / n;
    s += `<polygon points="${x},0 ${x + W / n * 0.5},0 ${x + W / n * 0.5 + W * 0.25},${H} ${x + W * 0.25},${H}" fill="${c.shade}" opacity="${0.12 + (i % 2) * 0.18}"/>`;
  }
  s += `<rect x="${W * 0.55}" y="${H * 0.12}" width="${W * 0.3}" height="${H * 0.76}" fill="${c.wood}"/>`;
  for (let i = 0; i < 14; i++) s += `<rect x="${W * 0.55}" y="${H * 0.12 + (i * H * 0.76) / 14}" width="${W * 0.3}" height="2" fill="${c.shade}" opacity=".35"/>`;
  s += `<rect x="${W * 0.1}" y="${H * 0.6}" width="${W * 0.3}" height="${H * 0.3}" fill="${c.wall2}"/>`;
  return s;
}

function stairs(c, r, W, H) {
  let s = `<rect width="${W}" height="${H}" fill="${c.wall2}"/>`;
  const n = 9;
  for (let i = 0; i < n; i++) {
    const y = H * 0.18 + (i * H * 0.8) / n, x = W * 0.12 + i * W * 0.07;
    s += `<rect x="${x}" y="${y}" width="${W - x}" height="${(H * 0.8) / n}" fill="${i % 2 ? c.wall : c.wood}"/><rect x="${x}" y="${y}" width="${W - x}" height="3" fill="#fff" opacity=".35"/>`;
  }
  s += `<rect x="0" y="0" width="${W * 0.12}" height="${H}" fill="${c.shade}" opacity=".5"/><rect x="${W * 0.7}" y="0" width="${W * 0.04}" height="${H}" fill="${c.shade}" opacity=".6"/>`;
  return s;
}

const SCENES = { facade, interior, courtyard, detail, stairs };

async function render(name, dir, scene, ratioKey, palette, seed, mono = false) {
  const ratio = RATIOS[ratioKey];
  const c = P[palette];
  const W = 1000, H = Math.round(1000 / ratio);
  const body = SCENES[scene](c, rng(seed), W, H);
  mkdirSync(`public/img/${dir}`, { recursive: true });
  for (const w of SIZES) {
    const h = Math.round(w / ratio);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs(c, W, H)}${body}${finish(W, H)}</svg>`;
    let img = sharp(Buffer.from(svg));
    if (mono) img = img.modulate({ saturation: 0.25, brightness: 0.82 });
    await img.webp({ quality: 74 }).toFile(`public/img/${dir}/${name}-${w}.webp`);
  }
  return { name, w: 1920, h: Math.round(1920 / ratio), ratio: ratioKey, scene };
}

// Rencana foto: urutan scene dan rasio per proyek.
const PLAN = [
  ['rumah-teduh',     'sand',  ['facade:16:9', 'interior:4:5', 'detail:1:1', 'courtyard:16:9', 'stairs:4:5', 'interior:1:1']],
  ['kantor-lantai-9', 'ink',   ['facade:16:9', 'interior:16:9', 'stairs:4:5', 'detail:1:1', 'interior:4:5', 'courtyard:16:9']],
  ['paviliun-kopi',   'clay',  ['courtyard:16:9', 'interior:4:5', 'detail:1:1', 'facade:16:9', 'interior:1:1', 'stairs:4:5']],
  ['rumah-di-lereng', 'moss',  ['facade:16:9', 'courtyard:16:9', 'interior:4:5', 'stairs:4:5', 'detail:1:1', 'interior:16:9']],
  ['galeri-cahaya',   'white', ['interior:16:9', 'facade:16:9', 'detail:1:1', 'stairs:4:5', 'interior:4:5', 'courtyard:16:9']],
  ['apartemen-kenanga','bone', ['interior:16:9', 'interior:4:5', 'detail:1:1', 'interior:1:1', 'stairs:4:5', 'facade:16:9']],
  ['toko-roti-tanah', 'dusk',  ['facade:16:9', 'interior:4:5', 'detail:1:1', 'interior:16:9', 'stairs:4:5', 'courtyard:16:9']],
  ['rumah-halaman',   'stone', ['courtyard:16:9', 'facade:16:9', 'interior:4:5', 'detail:1:1', 'stairs:4:5', 'interior:1:1']],
];

const manifest = {};
let seed = 11;
for (const [slug, pal, shots] of PLAN) {
  manifest[slug] = [];
  for (let i = 0; i < shots.length; i++) {
    const [scene, a, b] = shots[i].split(':');
    manifest[slug].push(await render(String(i + 1).padStart(2, '0'), `projects/${slug}`, scene, `${a}:${b}`, pal, (seed += 7)));
  }
}
// Proyek renovasi: sebelum (pudar, gelap) dan sesudah (hangat)
manifest['apartemen-kenanga-before'] = await render('before', 'projects/apartemen-kenanga', 'interior', '16:9', 'bone', 91, true);
manifest['apartemen-kenanga-after'] = await render('after', 'projects/apartemen-kenanga', 'interior', '16:9', 'bone', 91, false);

// Tim (3:4), Tentang (4:5 dan 16:9), Beranda
const team = ['laras', 'dimas', 'sekar', 'bayu'];
const tp = ['sand', 'stone', 'clay', 'moss'];
manifest.team = [];
for (let i = 0; i < team.length; i++) manifest.team.push(await render(team[i], 'team', ['detail', 'stairs', 'interior', 'detail'][i], '3:4', tp[i], 300 + i * 13));
manifest.about = [
  await render('studio', 'about', 'interior', '4:5', 'bone', 501),
  await render('maket', 'about', 'detail', '4:5', 'sand', 502),
  await render('lapangan', 'about', 'courtyard', '16:9', 'moss', 503),
];
manifest.hero = [await render('hero', 'home', 'facade', '4:5', 'sand', 777)];

writeFileSync('scripts/photos.manifest.json', JSON.stringify(manifest, null, 1));
console.log('selesai', Object.keys(manifest).length);
