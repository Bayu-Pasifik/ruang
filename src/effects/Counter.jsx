import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// counter: angka naik dari 0 saat masuk layar.
export default function Counter({ value, suffix = '', className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reduced()) return;
      const el = ref.current;
      const state = { n: 0 };
      el.textContent = '0' + suffix;
      gsap.to(state, {
        n: value,
        duration: 1.6,
        ease: 'power3.out',
        snap: { n: 1 },
        onUpdate: () => (el.textContent = Math.round(state.n) + suffix),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
