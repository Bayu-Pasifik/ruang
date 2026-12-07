import { setTheme, useTheme } from '@/effects/theme.js';
import { useT } from '@/i18n/index.js';

export default function ThemeToggle({ className = '' }) {
  const theme = useTheme();
  const t = useT();
  const dark = theme === 'dark';
  return (
    <button type="button" className={`label theme-toggle ${className}`} aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
      <span className="sr-only">{t('theme.label')}</span>
      <span aria-hidden="true">{dark ? t('theme.toLight') : t('theme.toDark')}</span>
    </button>
  );
}
