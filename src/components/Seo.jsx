import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '@/data/seo.js';
import { useT } from '@/i18n/index.js';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// Memperbarui judul, deskripsi, Open Graph, dan canonical per halaman (tag dasar ada di index.html).
export default function Seo({ title, description, path = '', image }) {
  const t = useT();
  const desc = description || t('seo.default');
  useEffect(() => {
    const full = title ? `${title} · ${SITE_NAME}` : t('seo.defaultTitle');
    const clean = path.replace(/^\/|\/$/g, '');
    const url = SITE_URL + clean + (clean ? '/' : '');
    document.title = full;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', full);
    setMeta('meta[name="twitter:description"]', 'content', desc);
    setMeta('link[rel="canonical"]', 'href', url);
    if (image) setMeta('meta[property="og:image"]', 'content', SITE_URL + image);
  }, [title, desc, path, image, t.lang]);
  return null;
}
