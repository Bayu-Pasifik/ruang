import Seo from '@/components/Seo.jsx';
import { useParams } from 'react-router-dom';
import SplitLines from '@/effects/SplitLines.jsx';
import CircleReveal from '@/effects/CircleReveal.jsx';
import ImageSlice from '@/effects/ImageSlice.jsx';
import BeforeAfter from '@/effects/BeforeAfter.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import Img from '@/components/Img.jsx';
import NotFound from '@/pages/NotFound.jsx';
import projects from '@/data/projects.json';

export default function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const facts = [
    ['Lokasi', project.location],
    ['Luas', `${project.area} m²`],
    ['Tahun', project.year],
    ['Peran', project.role],
  ];

  return (
    <main id="main" key={project.slug}>
      <Seo title={project.title} path={`karya/${project.slug}`} description={project.summary} />
      <header className="container pj-head grid">
        <p className="label muted col-1-8">{project.number} · {project.category}</p>
        <SplitLines as="h1" className="display-xl pj-title col-1-8" delay={0.2}>{project.title}</SplitLines>
      </header>

      <CircleReveal className="pj-cover ph">
        <Img photo={project.cover} sizes="100vw" priority fill />
      </CircleReveal>

      <section className="container grid pj-info section--tight" aria-label="Data proyek">
        <dl className="pj-facts col-1-6">
          {facts.map(([k, v]) => (
            <div key={k} className="pj-fact">
              <dt className="label muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="col-7-12 stack">
          <p className="body-l">{project.summary}</p>
          <p className="body muted measure">{project.text}</p>
        </div>
      </section>

      <section className="container section--tight pj-gallery" aria-label="Galeri">
        <ImageSlice photos={project.photos} label={'Galeri ' + project.title} renderImage={(photo) => <Img photo={photo} sizes="(min-width: 900px) 90vw, 100vw" fill />} />
      </section>

      {project.compare && (
        <section className="container section--tight pj-compare" aria-label="Sebelum dan sesudah">
          <h2 className="display-m">Sebelum dan <em>sesudah</em></h2>
          <BeforeAfter
            before={<Img photo={project.compare.before} sizes="(min-width: 900px) 90vw, 100vw" fill />}
            after={<Img photo={project.compare.after} sizes="(min-width: 900px) 90vw, 100vw" fill />}
          />
        </section>
      )}

      <nav className="pj-next section container" aria-label="Karya berikutnya">
        <TLink to={'/karya/' + next.slug} className="pj-next__link" data-cursor="Lihat">
          <span className="label muted">Karya berikutnya · {next.number}</span>
          <span className="display-xl">{next.title}</span>
        </TLink>
      </nav>
    </main>
  );
}
