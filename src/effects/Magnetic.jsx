import { useRef } from 'react';
import { gsap, useGSAP, reduced, isCoarse } from './gsap.js';

// Efek magnetik untuk tombol "Hubungi kami": jangkauan 60px, gerak maksimal 12px.
export default function Magnetic({ children, range = 60, max = 12 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reduced() || isCoarse()) return;
      const el = ref.current;
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const inside = Math.abs(dx) < r.width / 2 + range && Math.abs(dy) < r.height / 2 + range;
        x(inside ? gsap.utils.clamp(-max, max, dx * 0.25) : 0);
        y(inside ? gsap.utils.clamp(-max, max, dy * 0.25) : 0);
      };
      window.addEventListener('pointermove', move);
      return () => window.removeEventListener('pointermove', move);
    },
    { scope: ref },
  );

  return (
    <span ref={ref} style={{ display: 'inline-block' }}>
      {children}
    </span>
  );
}
