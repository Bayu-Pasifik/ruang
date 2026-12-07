import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages tidak punya rute SPA. Dua lapis:
// 1) tiap rute yang dikenal mendapat index.html sendiri (status 200, baik untuk SEO),
// 2) 404.html = salinan index.html untuk rute lain, agar muat ulang tetap jalan.
const spaFallback = () => ({
  name: 'spa-routes',
  apply: 'build',
  closeBundle() {
    const dist = resolve(process.cwd(), 'dist');
    const projects = JSON.parse(readFileSync(resolve(process.cwd(), 'src/data/projects.json'), 'utf8'));
    const routes = ['karya', 'tentang', 'kontak', 'gaya', ...projects.map((p) => 'karya/' + p.slug)];
    for (const route of routes) {
      mkdirSync(resolve(dist, route), { recursive: true });
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, route, 'index.html'));
    }
    copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'));
  },
});

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ruang/' : '/',
  plugins: [react(), spaFallback()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}));
