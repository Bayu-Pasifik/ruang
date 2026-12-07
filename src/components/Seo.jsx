import { useEffect } from 'react';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL } from '@/data/seo.js';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// Memperbarui judul, deskripsi, Open Graph, dan canonical per halaman (tag dasar ada di index.html).
export default function Seo({ title, description = DEFAULT_DESCRIPTION, path = '', image }) {
  useEffect(() => {
    const full = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
    const clean = path.replace(/^\/|\/$/g, '');
    const url = SITE_URL + clean + (clean ? '/' : '');
    document.title = full;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', full);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    if (image) setMeta('meta[property="og:image"]', 'content', SITE_URL + image);
  }, [title, description, path, image]);
  return null;
}
