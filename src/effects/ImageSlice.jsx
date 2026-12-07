import { useRef, useState } from 'react';
import { useT } from '@/i18n/index.js';
import { gsap, useGSAP, reduced } from './gsap.js';

const SLICES = 6;

// image-slice-transition: foto baru masuk sebagai irisan vertikal yang terbuka berurutan.
// renderImage(photo) menghasilkan <img> yang mengisi bingkai.
export default function ImageSlice({ photos, renderImage, label = 'Galeri foto' }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [pending, setPending] = useState(null);
  const stage = useRef(null);
  const busy = useRef(false);
  const count = photos.length;

  const goTo = (next) => {
    if (busy.current || next === index) return;
    const target = (next + count) % count;
    if (reduced()) {
      setIndex(target);
      return;
    }
    busy.current = true;
    setPending(target);
  };

  useGSAP(
    () => {
      if (pending === null) return undefined;
      const slices = gsap.utils.toArray('.slice', stage.current);
      const tween = gsap.fromTo(
        slices,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.8,
          ease: 'power4.inOut',
          stagger: 0.07,
          onComplete: () => {
            setIndex(pending);
            setPending(null);
            busy.current = false;
          },
        },
      );
      return () => tween.kill();
    },
    { scope: stage, dependencies: [pending] },
  );

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
  };

  return (
    <div className="gallery" role="group" aria-roledescription="carousel" aria-label={label}>
      <div ref={stage} className="gallery__stage ph" tabIndex={0} onKeyDown={onKey} data-cursor={t('cursor.drag')}>
        <div className="gallery__base">{renderImage(photos[index])}</div>
        {pending !== null && (
          <div className="gallery__slices" aria-hidden="true">
            {Array.from({ length: SLICES }, (_, i) => (
              <div key={i} className="slice" style={{ left: `${(i * 100) / SLICES}%`, width: `${100 / SLICES + 0.2}%` }}>
                <div className="slice__inner" style={{ left: `${-i * 100}%`, width: `${SLICES * 100}%` }}>
                  {renderImage(photos[pending])}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="gallery__bar">
        <p className="label" aria-live="polite">
          <span className="accent">{String(index + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
        </p>
        <div className="gallery__btns">
          <button type="button" className="label link" onClick={() => goTo(index - 1)} aria-label={t('gal.prevAria')}>{t('gal.prev')}</button>
          <button type="button" className="label link" onClick={() => goTo(index + 1)} aria-label={t('gal.nextAria')}>{t('gal.next')}</button>
        </div>
      </div>
    </div>
  );
}
