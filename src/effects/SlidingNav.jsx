import { useCallback, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { gsap, reduced } from './gsap.js';

// sliding-nav-indicator: garis 1px --clay bergeser ke tautan yang di-hover atau aktif.
export default function SlidingNav({ items, className = '', linkClass = '', as: Link = NavLink, onNavigate, label = 'Main' }) {
  const nav = useRef(null);
  const bar = useRef(null);
  const { pathname } = useLocation();

  const place = useCallback((link, instant) => {
    const b = bar.current;
    if (!b) return;
    if (!link) {
      gsap.to(b, { opacity: 0, duration: 0.2 });
      return;
    }
    const navBox = nav.current.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    const vars = { x: box.left - navBox.left, scaleX: box.width, opacity: 1 };
    if (instant || reduced()) gsap.set(b, vars);
    else gsap.to(b, { ...vars, duration: 0.3, ease: 'power4.out', overwrite: true });
  }, []);

  const active = useCallback(
    (instant) => place(nav.current?.querySelector('[aria-current="page"]'), instant),
    [place],
  );

  useEffect(() => {
    const t = requestAnimationFrame(() => active(false));
    const onResize = () => active(true);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => active(true));
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener('resize', onResize);
    };
  }, [pathname, active]);

  return (
    <nav ref={nav} className={className} aria-label={label} onPointerLeave={() => active(false)}>
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={linkClass}
          onPointerEnter={(e) => place(e.currentTarget, false)}
          onFocus={(e) => place(e.currentTarget, false)}
          onBlur={() => active(false)}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
      <span
        ref={bar}
        aria-hidden="true"
        style={{
          position: 'absolute', left: 0, bottom: 0, width: 1, height: 1,
          background: 'var(--clay)', transformOrigin: '0 50%', opacity: 0, pointerEvents: 'none',
        }}
      />
    </nav>
  );
}
