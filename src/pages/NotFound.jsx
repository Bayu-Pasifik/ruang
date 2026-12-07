import { useRef } from 'react';
import Seo from '@/components/Seo.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { gsap, useGSAP, reduced } from '@/effects/gsap.js';
import { useT } from '@/i18n/index.js';
import { onReady } from '@/effects/ready.js';

// Halaman 404: denah ruang kosong yang digambar garis demi garis.
export default function NotFound() {
  const t = useT();
  const plan = useRef(null);

  useGSAP(
    () => {
      if (reduced()) return undefined;
      const paths = gsap.utils.toArray('path, rect', plan.current);
      paths.forEach((p) => {
        const len = p.getTotalLength?.() ?? 400;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      let tween;
      const off = onReady(() => {
        tween = gsap.to(paths, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.18 });
      });
      return () => {
        off();
        tween?.kill();
      };
    },
    { scope: plan },
  );

  return (
    <main id="main" className="container grid nf">
      <Seo title={t('nf.title.seo')} path="" />
      <div className="nf__text col-1-6">
        <p className="label muted">{t('nf.kicker')}</p>
        <SplitLines key={t.lang} as="h1" className="display-xl">{t('nf.title.a')} <em>{t('nf.title.em')}</em></SplitLines>
        <p className="body muted measure">{t('nf.text')}</p>
        <TLink to="/karya" className="btn">{t('home.cta')}</TLink>
      </div>
      <svg ref={plan} className="nf__plan col-7-12" viewBox="0 0 400 300" role="img" aria-label={t('nf.plan')} fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="20" y="20" width="360" height="260" />
        <path d="M20 160 H150 M150 160 V280" />
        <path d="M230 20 V120 H380" />
        <path d="M150 280 A60 60 0 0 1 90 220" />
        <path d="M60 20 H140 M60 14 H140 M60 26 H140" />
      </svg>
    </main>
  );
}
