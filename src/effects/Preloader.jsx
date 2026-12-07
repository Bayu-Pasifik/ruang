import { useRef, useState } from 'react';
import { useT } from '@/i18n/index.js';
import { gsap, useGSAP, reduced } from './gsap.js';
import { setReady } from './ready.js';
import { lockScroll } from './smoothScroll.js';

const KEY = 'ruang:intro';
const seen = () => {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return true; }
};

// preloader-counter-curtain: hitungan 0 sampai 100, lalu tirai terangkat. Sekali per sesi, dilewati bila reduced motion.
export default function Preloader() {
  const t = useT();
  const [done, setDone] = useState(() => reduced() || seen());
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    () => {
      if (done) {
        setReady(true);
        return undefined;
      }
      try { sessionStorage.setItem(KEY, '1'); } catch { /* abaikan */ }
      lockScroll(true);
      const state = { n: 0 };
      const tl = gsap.timeline({ onComplete: () => { lockScroll(false); setDone(true); } });
      tl.to(state, {
        n: 100,
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: () => (num.current.textContent = String(Math.round(state.n)).padStart(3, '0')),
      })
        .to('.preloader__meta', { opacity: 0, duration: 0.3 }, '+=0.1')
        .to(root.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' })
        .call(() => setReady(true), null, '-=0.6');
      return () => tl.kill();
    },
    { scope: root, dependencies: [done] },
  );

  if (done) return null;
  return (
    <div ref={root} className="preloader section--night" role="status" aria-label={t('preloader.loading')}>
      <p className="preloader__meta label">{t('preloader.meta')}</p>
      <p className="preloader__num display-xl">
        <span ref={num}>000</span>
      </p>
    </div>
  );
}
