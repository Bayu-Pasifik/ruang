import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// layered-parallax: anak ber-atribut data-speed bergerak dengan kecepatan berbeda.
export default function LayeredParallax({ children, className = '', as: Tag = 'div' }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reduced()) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.utils.toArray('[data-speed]', root.current).forEach((el) => {
          const speed = parseFloat(el.dataset.speed) || 0;
          gsap.fromTo(
            el,
            { y: () => speed * 90 },
            {
              y: () => speed * -90,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={className}>
      {children}
    </Tag>
  );
}
