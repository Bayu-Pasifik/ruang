import Seo from '@/components/Seo.jsx';
import { useRef, useState } from 'react';
import SplitLines from '@/effects/SplitLines.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { gsap, useGSAP, reduced } from '@/effects/gsap.js';
import HoverPreview from '@/effects/HoverPreview.jsx';
import Img from '@/components/Img.jsx';
import projects from '@/data/projects.json';

const filters = ['Semua', 'Rumah', 'Komersial', 'Interior'];

export default function Work() {
  const [filter, setFilter] = useState('Semua');
  const list = useRef(null);
  const shown = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter);

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo('.row', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power4.out', stagger: 0.05, clearProps: 'all' });
    },
    { scope: list, dependencies: [filter] },
  );

  return (
    <main id="main" className="container">
      <Seo title="Karya" path="karya" description="Delapan proyek Ruang: rumah, komersial, dan interior. Filter berdasarkan kategori dan lihat setiap proyek lebih dekat." />
      <header className="page-head">
        <SplitLines as="h1" className="display-l">Karya</SplitLines>
        <div className="filters" role="group" aria-label="Filter kategori">
          {filters.map((f) => (
            <button key={f} type="button" className="filters__btn label" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} proyek ditampilkan</p>
      </header>

      <ol ref={list} className="works" aria-label="Daftar karya">
        {shown.map((p) => (
          <li key={p.slug} className="row" data-preview={p.slug}>
            <TLink to={'/karya/' + p.slug} className="row__link" data-cursor="Lihat">
              <span className="row__num label muted">{p.number}</span>
              <span className="row__title display-l">{p.title}</span>
              <span className="row__meta label">{p.category}<br />{p.year}</span>
            </TLink>
          </li>
        ))}
      </ol>
      <ul className="cards" aria-label="Daftar karya">
        {shown.map((p) => (
          <li key={p.slug}>
            <TLink to={'/karya/' + p.slug} className="wcard">
              <div className="wcard__frame ph"><Img photo={p.cover} sizes="(min-width: 600px) 48vw, 92vw" fill /></div>
              <div className="wcard__meta">
                <span className="display-m">{p.title}</span>
                <span className="label muted">{p.category} · {p.year}</span>
              </div>
            </TLink>
          </li>
        ))}
      </ul>
      <HoverPreview containerRef={list} items={shown} renderImage={(p) => <Img photo={p.photos[1] ?? p.cover} sizes="320px" fill />} />
    </main>
  );
}
