import Seo from '@/components/Seo.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import LayeredParallax from '@/effects/LayeredParallax.jsx';
import Parallax from '@/effects/Parallax.jsx';
import TiltCard from '@/effects/TiltCard.jsx';
import Img from '@/components/Img.jsx';
import { useT } from '@/i18n/index.js';
import awards from '@/data/awards.json';
import team from '@/data/team.json';

const photo = (name, w, h, key) => ({ src: `img/about/${name}`, w, h, key });

const studio = photo('studio', 1920, 2400, 'about.alt.studio');
const maket = photo('maket', 1920, 2400, 'about.alt.maket');
const lapangan = photo('lapangan', 1920, 1080, 'about.alt.lapangan');

export default function About() {
  const t = useT();
  // alt dari kamus agar ikut bahasa
  const withAlt = (p) => ({ ...p, alt: t(p.key) });

  return (
    <main id="main">
      <Seo title={t('about.kicker')} path="tentang" description={t('seo.about')} />
      <header className="container page-head grid">
        <p className="label muted col-1-8">{t('about.kicker')}</p>
        <SplitLines key={t.lang} as="h1" className="display-l col-1-8">{t('about.title.a')} <em>{t('about.title.em')}</em> {t('about.title.b')}</SplitLines>
      </header>

      <LayeredParallax className="container about-story grid">
        <div className="about-text about-text--a col-1-5" data-speed="0.3">
          <p className="body-l">{t('about.p1')}</p>
        </div>
        <figure className="about-photo about-photo--a" data-speed="-0.15">
          <Parallax className="about-frame about-frame--a ph" amount={8}>
            <Img photo={withAlt(studio)} sizes="(min-width: 900px) 32vw, 90vw" fill />
          </Parallax>
          <figcaption className="label muted">{t('about.cap1')}</figcaption>
        </figure>
        <figure className="about-photo about-photo--b" data-speed="0.45">
          <Parallax className="about-frame about-frame--b ph" amount={8}>
            <Img photo={withAlt(maket)} sizes="(min-width: 900px) 28vw, 80vw" fill />
          </Parallax>
          <figcaption className="label muted">{t('about.cap2')}</figcaption>
        </figure>
        <div className="about-text about-text--b col-7-12" data-speed="-0.1">
          <p className="body muted measure">{t('about.p2')}</p>
        </div>
      </LayeredParallax>

      <section className="about-wide" aria-label={t('about.wide')}>
        <Parallax className="about-wide__frame ph" amount={10}>
          <Img photo={withAlt(lapangan)} sizes="100vw" fill />
        </Parallax>
      </section>

      <section className="container section" aria-labelledby="team-title">
        <h2 id="team-title" className="display-m about-h">{t('about.team')}</h2>
        <ul className="team">
          {team.map((m) => (
            <li key={m.name}>
              <TiltCard className="member">
                <div className="member__frame ph"><Img photo={m.photo} sizes="(min-width: 900px) 22vw, 45vw" fill /></div>
                <p className="body member__name">{m.name}</p>
                <p className="label muted">{t.field(m, 'role')}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section--tight" aria-labelledby="awards-title">
        <h2 id="awards-title" className="display-m about-h">{t('about.awards')}</h2>
        <ul className="awards">
          {awards.map((a) => (
            <li key={a.title} className="award">
              <span className="label muted">{a.year}</span>
              <span className="body">{t.field(a, 'title')}</span>
              <span className="label muted">{t.field(a, 'kind')} · {t.field(a, 'note')}</span>
            </li>
          ))}
        </ul>
        <p className="label muted about-credit" id="atribusi">{t('about.credit')}</p>
      </section>
    </main>
  );
}
