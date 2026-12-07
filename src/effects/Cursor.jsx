import { useEffect, useRef } from 'react';
import { gsap, reduced } from './gsap.js';

// custom-cursor-dengan-label: lingkaran 12px, melebar jadi 72px berlabel di atas elemen [data-cursor].
// Mati di layar sentuh (pointer: coarse) dan saat reduced motion.
export default function Cursor() {
  const dot = useRef(null);
  const text = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || reduced()) return undefined;

    const root = document.documentElement;
    const d = dot.current;
    const t = text.current;
    root.classList.add('has-cursor');

    gsap.set([d, t], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, 'x', { duration: 0.18, ease: 'power3.out' });
    const dy = gsap.quickTo(d, 'y', { duration: 0.18, ease: 'power3.out' });
    const tx = gsap.quickTo(t, 'x', { duration: 0.18, ease: 'power3.out' });
    const ty = gsap.quickTo(t, 'y', { duration: 0.18, ease: 'power3.out' });

    let visible = false;
    let current = '';
    const setState = (label, scale) => {
      if (label !== current) t.textContent = label;
      current = label;
      gsap.to(d, { scale, duration: 0.35, ease: 'power4.out', overwrite: 'auto' });
      gsap.to(t, { opacity: label ? 1 : 0, duration: 0.2, overwrite: 'auto' });
    };

    const move = (e) => {
      if (!visible) {
        visible = true;
        gsap.set([d, t], { x: e.clientX, y: e.clientY });
        gsap.to(d, { opacity: 1, duration: 0.2 });
      }
      dx(e.clientX); dy(e.clientY); tx(e.clientX); ty(e.clientY);
    };
    const over = (e) => {
      const el = e.target.closest?.('[data-cursor]');
      if (el) return setState(el.dataset.cursor, 6);
      if (e.target.closest?.('a, button, [role="slider"], summary')) return setState('', 3);
      if (e.target.closest?.('input, textarea')) return setState('', 0);
      return setState('', 1);
    };
    const leave = () => {
      visible = false;
      gsap.to([d, t], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      gsap.killTweensOf([d, t]);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor" aria-hidden="true" />
      <div ref={text} className="cursor__label label" aria-hidden="true" />
    </>
  );
}
