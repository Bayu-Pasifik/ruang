import { useRef } from 'react';
import { gsap, useGSAP } from './gsap.js';

// scroll-progress-indicator: garis 2px di tepi atas.
export default function ScrollProgress() {
  const bar = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.2, invalidateOnRefresh: true },
      },
    );
  });
  return (
    <div className="progress" aria-hidden="true">
      <div className="progress__bar" ref={bar} />
    </div>
  );
}
