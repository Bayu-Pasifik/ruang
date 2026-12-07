// Membuat public/sitemap.xml, public/robots.txt, dan public/og.jpg.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const SITE = 'https://bayu-pasifik.github.io/ruang/';
const projects = JSON.parse(readFileSync('src/data/projects.json', 'utf8'));
const paths = ['', 'karya', ...projects.map((p) => `karya/${p.slug}`), 'tentang', 'kontak'];
const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}${p ? "/" : ""}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync('public/sitemap.xml', xml);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);

await sharp('public/img/projects/rumah-teduh/01-1920.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/og.jpg');
console.log(paths.length, 'URL di sitemap');
