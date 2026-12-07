import { setTheme, useTheme } from '@/effects/theme.js';

export default function ThemeToggle({ className = '' }) {
  const theme = useTheme();
  const dark = theme === 'dark';
  return (
    <button type="button" className={`label theme-toggle ${className}`} aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
      <span className="sr-only">Mode gelap</span>
      <span aria-hidden="true">{dark ? 'Terang' : 'Gelap'}</span>
    </button>
  );
}
