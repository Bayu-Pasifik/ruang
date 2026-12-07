import { lazy } from 'react';

// Pemecahan bundel per rute. preloadRoute dipanggil sebelum tirai terbuka agar tidak ada kedipan.
const loaders = {
  home: () => import('./Home.jsx'),
  work: () => import('./Work.jsx'),
  project: () => import('./Project.jsx'),
  about: () => import('./About.jsx'),
  contact: () => import('./Contact.jsx'),
  notFound: () => import('./NotFound.jsx'),
  styleguide: () => import('./Styleguide.jsx'),
};

export const pages = Object.fromEntries(Object.entries(loaders).map(([k, fn]) => [k, lazy(fn)]));

export function preloadRoute(path) {
  const p = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  if (p === '/') return loaders.home();
  if (p === '/karya') return loaders.work();
  if (p.startsWith('/karya/')) return loaders.project();
  if (p === '/tentang') return loaders.about();
  if (p === '/kontak') return loaders.contact();
  if (p === '/gaya') return loaders.styleguide();
  return loaders.notFound();
}
