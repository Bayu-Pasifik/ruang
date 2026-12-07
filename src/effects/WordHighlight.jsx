import { useRef } from 'react';
import { useTheme } from './theme.js';
import { gsap, SplitText, useGSAP, reduced } from './gsap.js';

// word-highlight-on-scroll: kata menyala dari --ink-2 ke --ink saat di-scroll.
export default function WordHighlight({ children, className = '', as: Tag = 'p' }) {
  const ref = useRef(null);
  const theme = useTheme();

  useGSAP(
    () => {
      if (reduced()) return;
      const el = ref.current;
      const css = getComputedStyle(document.documentElement);
      const dim = css.getPropertyValue('--ink-2').trim() || '#5C5850';
      const lit = css.getPropertyValue('--ink').trim() || '#1B1A18';
      let split;
      let tween;
      const run = () => {
        split = SplitText.create(el, { type: 'words', wordsClass: 'hl-word', aria: 'none' });
        gsap.set(split.words, { color: dim });
        tween = gsap.to(split.words, {
          color: lit,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
        });
      };
      document.fonts.ready.then(run);
      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split?.revert();
      };
    },
    { scope: ref, dependencies: [theme] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
