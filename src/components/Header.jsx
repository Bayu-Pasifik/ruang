import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { TLink } from '@/effects/PageTransition.jsx';
import SlidingNav from '@/effects/SlidingNav.jsx';
import MenuOverlay from '@/effects/MenuOverlay.jsx';
import { nav, site } from '@/data/site.js';
import { useT } from '@/i18n/index.js';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';

export default function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const wasOpen = useRef(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    // kembalikan fokus ke tombol Menu hanya setelah menu ditutup
    if (wasOpen.current && !open) btn.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  const links = nav.map((n) => ({ to: n.to, label: t(n.key) }));
  const items = [{ to: '/', label: t('nav.home') }, ...links];

  return (
    <>
      <header className="header">
        <div className="header__inner container">
          <TLink to="/" className="header__logo" aria-label={t('nav.homeAria')}>
            <em>{site.name}</em>
          </TLink>
          <SlidingNav as={TLink} items={links} label={t('nav.main')} className="header__nav" linkClass="header__link label" />
          <div className="header__tools">
            <LangToggle />
            <ThemeToggle />
            <button
              ref={btn}
              type="button"
              className="header__menu label"
              aria-expanded={open}
              aria-controls="menu-overlay"
              onClick={() => setOpen(true)}
            >
              {t('menu.open')}
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay as={TLink} open={open} onClose={close} items={items} label={t('menu.open')} closeLabel={t('menu.close')}>
        <p className="menu__foot label container">{site.email}</p>
      </MenuOverlay>
    </>
  );
}
