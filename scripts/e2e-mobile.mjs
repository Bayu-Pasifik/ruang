// Emulasi iPhone (WebKit) dan Pixel (Chromium): galeri karya pilihan, menu, transisi halaman lewat ketuk.
// Ini bukan pengganti uji di perangkat fisik.
import { chromium, webkit, devices } from 'playwright-core';

const base = (process.argv[2] || 'http://localhost:5173').replace(/\/$/, '');
const targets = [
  ['iPhone 13 / WebKit', webkit, devices['iPhone 13'], undefined],
  ['Pixel 7 / Chromium', chromium, devices['Pixel 7'], process.env.CHROME_PATH],
];
let bad = 0;
for (const [name, engine, device, exe] of targets) {
  const browser = await engine.launch({ executablePath: exe, headless: true });
  const ctx = await browser.newContext({ ...device });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await page.goto(base + '/');
  await page.waitForTimeout(3500);
  const res = {};
  res.horizontal = await page.$eval('.hscroll', (e) => e.classList.contains('is-horizontal'));
  res.cursor = await page.evaluate(() => document.documentElement.classList.contains('has-cursor'));
  res.overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  await page.tap('.header__menu');
  await page.waitForTimeout(1200);
  res.menuOpen = await page.$eval('#menu-overlay', (e) => !e.inert);
  await page.tap('#menu-overlay a[href$="/karya"]');
  await page.waitForTimeout(2400);
  res.afterTap = new URL(page.url()).pathname;
  res.scrollY = await page.evaluate(() => Math.round(scrollY));
  res.curtainHidden = await page.$eval('.curtain', (e) => getComputedStyle(e).transform !== 'none' && new DOMMatrix(getComputedStyle(e).transform).m42 > 0);
  await page.goBack();
  await page.waitForTimeout(2200);
  res.back = new URL(page.url()).pathname;
  const ok = !res.horizontal && !res.cursor && !res.overflow && res.menuOpen && res.afterTap.endsWith('/karya') && res.scrollY === 0 && res.curtainHidden && errs.length === 0;
  console.log(ok ? 'OK   ' : 'GAGAL', name, JSON.stringify(res), errs.join(' | '));
  bad += ok ? 0 : 1;
  await browser.close();
}
process.exit(bad ? 1 : 0);
