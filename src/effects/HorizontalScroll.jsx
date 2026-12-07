import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';
import { getLenis } from './smoothScroll.js';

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
        const tween = gsap.to(t, {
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
        // Fokus keyboard pada kartu di luar layar: gulir halaman sampai kartu terlihat.
        const onFocus = (e) => {
          const st = tween.scrollTrigger;
          const item = e.target.closest('.card, .selected__intro');
          if (!st || !item) return;
          const max = Math.max(1, dist());
          const want = Math.min(max, Math.max(0, item.getBoundingClientRect().left - t.getBoundingClientRect().left - parseFloat(getComputedStyle(t).paddingLeft)));
          const y = st.start + (want / max) * (st.end - st.start);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
          else window.scrollTo(0, y);
        };
        const noScroll = () => (el.scrollLeft = 0);
        el.addEventListener('scroll', noScroll);
        t.addEventListener('focusin', onFocus);
        return () => {
          t.removeEventListener('focusin', onFocus);
          el.removeEventListener('scroll', noScroll);
          el.classList.remove('is-horizontal');
        };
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
