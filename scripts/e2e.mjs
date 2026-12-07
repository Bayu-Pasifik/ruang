// Uji semua rute di 390, 768, dan 1280 px: tanpa error konsol, tanpa overflow horizontal, gambar termuat.
// Pakai: node scripts/e2e.mjs [BASE_URL]   (CHROME_PATH opsional untuk peramban sendiri)
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:5173').replace(/\/$/, '');
const projects = JSON.parse(readFileSync('src/data/projects.json', 'utf8'));
const routes = ['/', '/karya', '/tentang', '/kontak', '/tidak-ada', ...projects.map((p) => `/karya/${p.slug}`)];
const widths = [390, 768, 1280];

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: true });
let failures = 0;
for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 } });
  for (const route of routes) {
    const page = await ctx.newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && route !== '/tidak-ada' && problems.push(`console: ${m.text()}`));
    page.on('response', (r) => r.status() >= 400 && !r.url().includes('/tidak-ada') && problems.push(`${r.status()} ${r.url()}`));
    await page.goto(base + route, { waitUntil: 'load' });
    await page.waitForTimeout(route === '/' ? 3200 : 1800);
    // gulir seluruh halaman agar gambar lazy dan efek scroll terpicu
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 600) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(80);
    }
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      h1: document.querySelector('h1')?.textContent?.trim().slice(0, 30) ?? null,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    }));
    if (info.overflow) problems.push('overflow horizontal');
    if (!info.h1) problems.push('tidak ada h1');
    if (info.broken) problems.push(`${info.broken} gambar rusak`);
    if (info.noAlt) problems.push(`${info.noAlt} gambar tanpa alt`);
    console.log(`${problems.length ? 'GAGAL' : 'OK   '} ${width}px ${route} ${problems.join(' | ')}`);
    failures += problems.length ? 1 : 0;
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(failures ? `${failures} halaman bermasalah` : 'Semua rute lolos');
process.exit(failures ? 1 : 0);
