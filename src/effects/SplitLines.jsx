import { useRef } from 'react';
import { gsap, SplitText, useGSAP, reduced } from './gsap.js';
import { onReady } from './ready.js';

// split-lines-mask-reveal: tiap baris naik dari balik mask.
export default function SplitLines({ as: Tag = 'h2', children, className, delay = 0, scroll = false, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      let split;
      let tween;
      let cancelled = false;

      const run = () => {
        if (cancelled) return;
        if (reduced()) {
          tween = gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
          return;
        }
        split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
        split.masks?.forEach((m) => {
          m.style.paddingBottom = '0.12em';
          m.style.marginBottom = '-0.12em';
        });
        gsap.set(split.lines, { yPercent: 110 });
        gsap.set(el, { autoAlpha: 1 });
        tween = gsap.to(split.lines, {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.06,
          delay,
          scrollTrigger: scroll ? { trigger: el, start: 'top 88%', once: true } : undefined,
          onComplete: () => split?.revert(),
        });
      };

      const off = onReady(() => document.fonts.ready.then(run));
      return () => {
        cancelled = true;
        off();
        tween?.kill();
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} style={{ visibility: 'hidden' }} {...rest}>
      {children}
    </Tag>
  );
}
