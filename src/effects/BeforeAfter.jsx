import { useEffect, useRef } from 'react';
import { useT } from '@/i18n/index.js';

// before-after-slider: geser dengan jari, mouse, atau tombol panah. role="slider" nilai 0 sampai 100.
export default function BeforeAfter({ before, after }) {
  const t = useT();
  const label = t('ba.label');
  const root = useRef(null);
  const handle = useRef(null);
  const knob = useRef(null);
  const value = useRef(50);
  const dragging = useRef(false);

  const set = (v) => {
    const n = Math.min(100, Math.max(0, v));
    value.current = n;
    root.current.style.setProperty('--v', n);
    knob.current.setAttribute('aria-valuenow', String(Math.round(n)));
    knob.current.setAttribute('aria-valuetext', t('ba.value', { n: Math.round(n) }));
  };

  useEffect(() => set(50), []);

  const fromPointer = (e) => {
    const r = root.current.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') set(value.current + step);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') set(value.current - step);
    else if (e.key === 'Home') set(0);
    else if (e.key === 'End') set(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={root}
      className="ba ph"
      style={{ '--v': 50 }}
      data-cursor={t('cursor.drag')}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="ba__layer">{after}</div>
      <div className="ba__layer ba__before">{before}</div>
      <span className="ba__tag ba__tag--l label">{t('ba.before')}</span>
      <span className="ba__tag ba__tag--r label">{t('ba.after')}</span>
      <div ref={handle} className="ba__handle" aria-hidden="false">
        <span className="ba__line" />
        <span
          ref={knob}
          className="ba__knob"
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
          onKeyDown={onKey}
        >
          <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true">
            <path d="M5 1 1 6l4 5M15 1l4 5-4 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      </div>
    </div>
  );
}
