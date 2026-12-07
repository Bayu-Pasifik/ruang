import { TLink } from '@/effects/PageTransition.jsx';
import Scramble from '@/effects/Scramble.jsx';
import { site } from '@/data/site.js';
import { useT } from '@/i18n/index.js';

export default function Footer() {
  const t = useT();
  return (
    <footer className="footer section--night">
      <div className="container footer__inner">
        <h2 className="display-xl footer__title">
          <Scramble text={t('footer.title')} />
        </h2>
        <div className="footer__cols grid">
          <address className="label footer__col">
            <span className="footer__line">{t('site.address1')}</span>
            <span className="footer__line">{t('site.address2')}</span>
          </address>
          <div className="label footer__col">
            <a className="link footer__line" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="link footer__line" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          </div>
          <ul className="label footer__col">
            {site.social.map((s) => (
              <li key={s.label}>
                <a className="link footer__line" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="label footer__fine">
          <span>{t('footer.fine')}</span>
          <TLink className="link" to="/tentang">{t('footer.credit')}</TLink>
        </p>
      </div>
    </footer>
  );
}
