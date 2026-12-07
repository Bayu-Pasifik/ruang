import Seo from '@/components/Seo.jsx';
import WordHighlight from '@/effects/WordHighlight.jsx';
import HorizontalScroll from '@/effects/HorizontalScroll.jsx';
import Counter from '@/effects/Counter.jsx';
import Magnetic from '@/effects/Magnetic.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import Parallax from '@/effects/Parallax.jsx';
import Img from '@/components/Img.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { useT } from '@/i18n/index.js';
import projects from '@/data/projects.json';
import { heroPhoto } from '@/data/home.js';

const featured = projects.filter((p) => p.featured >= 0).sort((a, b) => a.featured - b.featured);

const stats = [
  { key: 'home.stats.projects', value: 64 },
  { key: 'home.stats.since', value: 2014 },
  { key: 'home.stats.awards', value: 3 },
];

export default function Home() {
  const t = useT();
  return (
    <main id="main">
      <Seo path="" />
      <section className="hero container grid" aria-labelledby="hero-title">
        <div className="hero__text">
          <p className="label muted hero__kicker">{t('home.kicker')}</p>
          <SplitLines key={t.lang} as="h1" id="hero-title" className="display-xl hero__title" delay={0.1}>
            {t('home.title.a')} <em>{t('home.title.em')}</em> {t('home.title.b')}
          </SplitLines>
          <TLink to="/karya" className="btn hero__cta">{t('home.cta')}</TLink>
        </div>
        <figure className="hero__figure" data-cursor={t('cursor.view')}>
          <Parallax className="hero__frame ph" amount={9}>
            <Img photo={heroPhoto} sizes="(min-width: 900px) 40vw, 90vw" priority fill />
          </Parallax>
          <figcaption className="label muted hero__caption">{t('home.caption')}</figcaption>
        </figure>
      </section>

      <section className="section statement container grid" aria-label={t('home.stmt.aria')}>
        <p className="label muted col-10-12 statement__label">{t('home.stmt.label')}</p>
        <WordHighlight key={t.lang} className="body-l statement__text col-1-8">
          {t('home.stmt.text')}
        </WordHighlight>
      </section>

      <section className="selected section--night" aria-labelledby="selected-title">
        <HorizontalScroll>
          <div className="selected__intro">
            <p className="label">{t('home.sel.label', { n: featured.length })}</p>
            <h2 id="selected-title" className="display-l">{t('home.sel.title.a')} <em>{t('home.sel.title.em')}</em></h2>
            <p className="label selected__hint">{t('home.sel.hint')}</p>
          </div>
          {featured.map((p) => (
            <TLink key={p.slug} to={'/karya/' + p.slug} className="card" data-cursor={t('cursor.drag')}>
              <div className="card__frame ph">
                <Img photo={p.photos[1] ?? p.cover} sizes="(min-width: 900px) 32vw, 90vw" fill />
              </div>
              <div className="card__meta">
                <span className="card__title body">{p.title}</span>
                <span className="label card__cat">{t('cat.' + p.category)} · {p.year}</span>
              </div>
            </TLink>
          ))}
        </HorizontalScroll>
      </section>

      <section className="section stats container" aria-label={t('home.stats.aria')}>
        <dl className="stats__row grid">
          {stats.map((s) => (
            <div key={s.key} className="stats__item">
              <dt className="label muted">{t(s.key)}</dt>
              <dd className="display-xl"><Counter value={s.value} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cta section container grid" aria-labelledby="cta-title">
        <h2 id="cta-title" className="display-l col-1-8">{t('home.cta.title.a')} <em>{t('home.cta.title.em')}</em></h2>
        <div className="cta__side col-10-12">
          <p className="body muted">{t('home.cta.text')}</p>
          <Magnetic>
            <TLink to="/kontak" className="btn" data-cursor={t('cursor.write')}>{t('home.cta.btn')}</TLink>
          </Magnetic>
        </div>
      </section>
    </main>
  );
}
