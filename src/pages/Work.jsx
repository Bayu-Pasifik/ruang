import { useRef, useState } from 'react';
import Seo from '@/components/Seo.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { gsap, useGSAP, reduced } from '@/effects/gsap.js';
import HoverPreview from '@/effects/HoverPreview.jsx';
import Img from '@/components/Img.jsx';
import { useT } from '@/i18n/index.js';
import projects from '@/data/projects.json';

const filters = ['Semua', 'Rumah', 'Komersial', 'Interior'];

export default function Work() {
  const t = useT();
  const [filter, setFilter] = useState('Semua');
  const list = useRef(null);
  const shown = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter);
  const filterLabel = (f) => (f === 'Semua' ? t('work.all') : t('cat.' + f));

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo('.row', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power4.out', stagger: 0.05, clearProps: 'all' });
    },
    { scope: list, dependencies: [filter] },
  );

  return (
    <main id="main" className="container">
      <Seo title={t('work.title')} path="karya" description={t('seo.work')} />
      <header className="page-head">
        <SplitLines key={t.lang} as="h1" className="display-l">{t('work.title')}</SplitLines>
        <div className="filters" role="group" aria-label={t('work.filter')}>
          {filters.map((f) => (
            <button key={f} type="button" className="filters__btn label" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {filterLabel(f)}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{t('work.shown', { n: shown.length })}</p>
      </header>

      <ol ref={list} className="works" aria-label={t('work.list')}>
        {shown.map((p) => (
          <li key={p.slug} className="row" data-preview={p.slug}>
            <TLink to={'/karya/' + p.slug} className="row__link" data-cursor={t('cursor.view')}>
              <span className="row__num label muted">{p.number}</span>
              <span className="row__title display-l">{p.title}</span>
              <span className="row__meta label">{t('cat.' + p.category)}<br />{p.year}</span>
            </TLink>
          </li>
        ))}
      </ol>
      <ul className="cards" aria-label={t('work.list')}>
        {shown.map((p) => (
          <li key={p.slug}>
            <TLink to={'/karya/' + p.slug} className="wcard">
              <div className="wcard__frame ph"><Img photo={p.cover} sizes="(min-width: 600px) 48vw, 92vw" fill /></div>
              <div className="wcard__meta">
                <span className="display-m">{p.title}</span>
                <span className="label muted">{t('cat.' + p.category)} · {p.year}</span>
              </div>
            </TLink>
          </li>
        ))}
      </ul>
      <HoverPreview containerRef={list} items={shown} renderImage={(p) => <Img photo={p.photos[1] ?? p.cover} sizes="320px" fill />} />
    </main>
  );
}
