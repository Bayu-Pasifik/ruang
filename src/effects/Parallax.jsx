import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// parallax-gambar-dalam-bingkai: bingkai diam, isi bergeser pelan.
export default function Parallax({ children, amount = 10, className = '', style }) {
  const frame = useRef(null);
  const inner = useRef(null);
  const scale = 1 + (amount * 2.2) / 100;

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        inner.current,
        { yPercent: -amount, scale },
        {
          yPercent: amount,
          scale,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={`parallax ${className}`} style={{ overflow: 'hidden', position: 'relative', ...style }}>
      <div ref={inner} className="parallax__inner" style={{ position: 'absolute', inset: 0, willChange: 'transform' }}>
        {children}
      </div>
    </div>
  );
}
