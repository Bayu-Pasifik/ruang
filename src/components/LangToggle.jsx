import { setLang, useT } from '@/i18n/index.js';

export default function LangToggle({ className = '' }) {
  const t = useT();
  return (
    <button
      type="button"
      className={`label lang-toggle ${className}`}
      lang={t.lang === 'id' ? 'en' : 'id'}
      aria-label={t('lang.otherName')}
      onClick={() => setLang(t.lang === 'id' ? 'en' : 'id')}
    >
      {t('lang.other')}
    </button>
  );
}
