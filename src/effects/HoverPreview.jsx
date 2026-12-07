import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// hover-preview-list: pratinjau foto 320x420 mengikuti kursor dengan jeda halus.
// Baris dikenali lewat atribut data-preview="<slug>". Mati di layar tanpa hover.
export default function HoverPreview({ containerRef, items, renderImage }) {
  const box = useRef(null);

  useGSAP(
    () => {
      const list = containerRef.current;
      if (!list) return undefined;
      const mm = gsap.matchMedia();
      mm.add('(hover: hover) and (pointer: fine)', () => {
        const el = box.current;
        const dur = reduced() ? 0 : 0.55;
        const x = gsap.quickTo(el, 'x', { duration: dur, ease: 'power3.out' });
        const y = gsap.quickTo(el, 'y', { duration: dur, ease: 'power3.out' });
        let shown = false;

        const show = (slug) => {
          el.querySelectorAll('[data-slug]').forEach((n) => (n.style.opacity = n.dataset.slug === slug ? 1 : 0));
          if (!shown) {
            shown = true;
            gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: reduced() ? 0.01 : 0.5, ease: 'power4.out', overwrite: 'auto' });
          }
          list.classList.add('is-hovering');
        };
        const hide = () => {
          shown = false;
          gsap.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: reduced() ? 0.01 : 0.4, ease: 'power4.inOut', overwrite: 'auto' });
          list.classList.remove('is-hovering');
        };
        const move = (e) => {
          x(e.clientX + 24);
          y(e.clientY - 210);
        };
        const over = (e) => {
          const row = e.target.closest('[data-preview]');
          if (row) show(row.dataset.preview);
        };
        const out = (e) => {
          if (!e.relatedTarget || !e.relatedTarget.closest?.('[data-preview]')) hide();
        };
        gsap.set(el, { clipPath: 'inset(0% 0% 100% 0%)' });
        list.addEventListener('pointermove', move);
        list.addEventListener('pointerover', over);
        list.addEventListener('pointerout', out);
        return () => {
          list.removeEventListener('pointermove', move);
          list.removeEventListener('pointerover', over);
          list.removeEventListener('pointerout', out);
          list.classList.remove('is-hovering');
        };
      });
      return () => mm.revert();
    },
    { scope: box, dependencies: [items.length] },
  );

  return (
    <div ref={box} className="preview" aria-hidden="true">
      {items.map((p) => (
        <div key={p.slug} data-slug={p.slug} className="preview__img">
          {renderImage(p)}
        </div>
      ))}
    </div>
  );
}
