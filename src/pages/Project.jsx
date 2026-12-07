import { useParams } from 'react-router-dom';
import Seo from '@/components/Seo.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import CircleReveal from '@/effects/CircleReveal.jsx';
import ImageSlice from '@/effects/ImageSlice.jsx';
import BeforeAfter from '@/effects/BeforeAfter.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import Img from '@/components/Img.jsx';
import NotFound from '@/pages/NotFound.jsx';
import { useT } from '@/i18n/index.js';
import projects from '@/data/projects.json';

export default function Project() {
  const t = useT();
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    [t('pj.location'), project.location],
    [t('pj.area'), `${project.area} m²`],
    [t('pj.year'), project.year],
    [t('pj.role'), t.field(project, 'role')],
  ];

  return (
    <main id="main" key={project.slug}>
      <Seo title={project.title} path={`karya/${project.slug}`} description={t.field(project, 'summary')} />
      <header className="container pj-head grid">
        <p className="label muted col-1-8">{project.number} · {t('cat.' + project.category)}</p>
        <SplitLines as="h1" className="display-xl pj-title col-1-8" delay={0.2}>{project.title}</SplitLines>
      </header>

      <CircleReveal className="pj-cover ph">
        <Img photo={project.cover} sizes="100vw" priority fill />
      </CircleReveal>

      <section className="container grid pj-info section--tight" aria-label={t('pj.facts')}>
        <dl className="pj-facts col-1-6">
          {facts.map(([k, v]) => (
            <div key={k} className="pj-fact">
              <dt className="label muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="col-7-12 stack">
          <p className="body-l">{t.field(project, 'summary')}</p>
          <p className="body muted measure">{t.field(project, 'text')}</p>
        </div>
      </section>

      <section className="container section--tight pj-gallery" aria-label={t('pj.gallery')}>
        <ImageSlice photos={project.photos} label={t('pj.galleryOf', { title: project.title })} renderImage={(photo) => <Img photo={photo} sizes="(min-width: 900px) 90vw, 100vw" fill />} />
      </section>

      {project.compare && (
        <section className="container section--tight pj-compare" aria-label={t('pj.compare')}>
          <h2 className="display-m">{t('pj.compare.a')} <em>{t('pj.compare.em')}</em></h2>
          <BeforeAfter
            before={<Img photo={project.compare.before} sizes="(min-width: 900px) 90vw, 100vw" fill />}
            after={<Img photo={project.compare.after} sizes="(min-width: 900px) 90vw, 100vw" fill />}
          />
        </section>
      )}

      <nav className="pj-next section container" aria-label={t('pj.next')}>
        <TLink to={'/karya/' + next.slug} className="pj-next__link" data-cursor={t('cursor.view')}>
          <span className="label muted">{t('pj.nextLabel', { n: next.number })}</span>
          <span className="display-xl">{next.title}</span>
        </TLink>
      </nav>
    </main>
  );
}
