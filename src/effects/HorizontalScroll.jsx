import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// horizontal-scroll-pinned: di layar lebar panel bergeser ke samping; di layar sempit tetap vertikal.
export default function HorizontalScroll({ children, className = '' }) {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      if (reduced()) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const el = root.current;
        const t = track.current;
        el.classList.add('is-horizontal');
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
        gsap.to(t, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            pin: true,
            scrub: 0.6,
            start: 'top top',
            end: () => '+=' + dist(),
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        return () => el.classList.remove('is-horizontal');
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`hscroll ${className}`}>
      <div ref={track} className="hscroll__track">
        {children}
      </div>
    </div>
  );
}
