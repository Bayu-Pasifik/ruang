import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { TLink } from '@/effects/PageTransition.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import SlidingNav from '@/effects/SlidingNav.jsx';
import MenuOverlay from '@/effects/MenuOverlay.jsx';
import { nav, site } from '@/data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setOpen(false), [pathname]);
  const wasOpen = useRef(false);
  useEffect(() => {
    // kembalikan fokus ke tombol Menu hanya setelah menu ditutup
    if (wasOpen.current && !open) btn.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  const items = [{ to: '/', label: 'Beranda' }, ...nav];

  return (
    <>
      <header className="header">
        <div className="header__inner container">
          <TLink to="/" className="header__logo" aria-label={`${site.name}, beranda`}>
            <em>{site.name}</em>
          </TLink>
          <SlidingNav as={TLink} items={nav} className="header__nav" linkClass="header__link label" />
          <div className="header__tools">
          <ThemeToggle />
          <button
            ref={btn}
            type="button"
            className="header__menu label"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
          </div>
        </div>
      </header>
      <MenuOverlay as={TLink} open={open} onClose={close} items={items}>
        <p className="menu__foot label container">{site.email}</p>
      </MenuOverlay>
    </>
  );
}
