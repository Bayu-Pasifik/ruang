import { useSyncExternalStore } from 'react';

const KEY = 'ruang:theme';
const root = () => document.documentElement;

export const getTheme = () => root().dataset.theme === 'dark' ? 'dark' : 'light';

export function setTheme(theme) {
  root().dataset.theme = theme;
  try { localStorage.setItem(KEY, theme); } catch { /* abaikan */ }
  window.dispatchEvent(new Event('ruang:theme'));
}

const subscribe = (cb) => {
  window.addEventListener('ruang:theme', cb);
  return () => window.removeEventListener('ruang:theme', cb);
};

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'light');
