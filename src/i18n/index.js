import { useSyncExternalStore } from 'react';
import id from './id.js';
import en from './en.js';

const KEY = 'ruang:lang';
const dicts = { id, en };

export const getLang = () => (document.documentElement.lang === 'en' ? 'en' : 'id');

export function setLang(lang) {
  document.documentElement.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* abaikan */ }
  window.dispatchEvent(new Event('ruang:lang'));
}

// Dipanggil sekali saat start: bahasa tersimpan, atau bahasa peramban.
export function initLang() {
  let lang = 'id';
  try {
    const saved = localStorage.getItem(KEY);
    lang = saved || ((navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'id');
  } catch { /* abaikan */ }
  document.documentElement.lang = lang;
}

const subscribe = (cb) => {
  window.addEventListener('ruang:lang', cb);
  return () => window.removeEventListener('ruang:lang', cb);
};

export const useLang = () => useSyncExternalStore(subscribe, getLang, () => 'id');

const format = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s);

export function useT() {
  const lang = useLang();
  const t = (key, vars) => format(dicts[lang][key] ?? dicts.id[key] ?? key, vars);
  t.lang = lang;
  // Ambil bidang berbahasa dari data: field atau field_en.
  t.field = (obj, name) => (lang === 'en' && obj[`${name}_en`]) || obj[name];
  return t;
}
