import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';
import { onReady } from './ready.js';

// circle-reveal: lingkaran clip-path membesar dari tengah.
export default function CircleReveal({ children, className = '', origin = '50% 50%' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      let tween;
      const off = onReady(() => {
        if (reduced()) {
          tween = gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2 });
          gsap.set(el, { clipPath: 'none' });
          return;
        }
        tween = gsap.fromTo(
          el,
          { clipPath: `circle(0% at ${origin})` },
          { clipPath: `circle(80% at ${origin})`, duration: 1.1, ease: 'power4.inOut', onComplete: () => gsap.set(el, { clearProps: 'clipPath' }) },
        );
      });
      if (!reduced()) gsap.set(el, { clipPath: `circle(0% at ${origin})` });
      return () => {
        off();
        tween?.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
