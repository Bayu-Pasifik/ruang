import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, reduced } from './gsap.js';
import { lockScroll } from './smoothScroll.js';

// menu-fullscreen-overlay: tirai --night naik dari bawah, tautan masuk berurutan.
export default function MenuOverlay({ open, onClose, items, as: LinkTag = Link, children }) {
  const root = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const el = root.current;
    const links = el.querySelectorAll('[data-menu-item]');
    const isFirst = first.current;
    first.current = false;
    if (isFirst) {
      gsap.set(el, { yPercent: 100, autoAlpha: 0 });
      return;
    }
    gsap.killTweensOf([el, links]);
    if (reduced()) {
      gsap.to(el, { autoAlpha: open ? 1 : 0, yPercent: 0, duration: 0.2 });
      gsap.set(links, { yPercent: 0 });
    } else if (open) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.to(el, { yPercent: 0, duration: 0.8, ease: 'power4.inOut' });
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.06, delay: 0.35 });
    } else {
      gsap.to(el, { yPercent: 100, duration: 0.7, ease: 'power4.inOut', onComplete: () => gsap.set(el, { autoAlpha: 0 }) });
    }
    lockScroll(open);
    if (open) el.querySelector('a')?.focus({ preventScroll: true });
    return undefined;
  }, [open]);

  useEffect(() => () => lockScroll(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = root.current.querySelectorAll('a[href], button');
        if (!f.length) return;
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      id="menu-overlay"
      className="menu section--night"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      style={{ visibility: 'hidden' }}
    >
      <div className="menu__top container">
        <span className="header__logo"><em>Ruang</em></span>
        <button type="button" className="label menu__close" onClick={onClose}>Tutup</button>
      </div>
      <ul className="menu__list container">
        {items.map((item, i) => (
          <li key={item.to} className="menu__row">
            <LinkTag to={item.to} className="menu__link display-l" data-menu-item onClick={onClose}>
              <span className="label accent menu__num">0{i + 1}</span>
              {item.label}
            </LinkTag>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}
