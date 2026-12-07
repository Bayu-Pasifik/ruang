import Seo from '@/components/Seo.jsx';
import WordHighlight from '@/effects/WordHighlight.jsx';
import HorizontalScroll from '@/effects/HorizontalScroll.jsx';
import projects from '@/data/projects.json';
import Counter from '@/effects/Counter.jsx';
import Magnetic from '@/effects/Magnetic.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import Parallax from '@/effects/Parallax.jsx';
import Img from '@/components/Img.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { heroPhoto } from '@/data/home.js';

const featured = projects.filter((p) => p.featured >= 0).sort((a, b) => a.featured - b.featured);

const stats = [
  { label: 'Proyek selesai', value: 64, suffix: '' },
  { label: 'Berdiri sejak', value: 2014, suffix: '' },
  { label: 'Penghargaan', value: 3, suffix: '' },
];

export default function Home() {
  return (
    <main id="main">
      <Seo path="" />
      <section className="hero container grid" aria-labelledby="hero-title">
        <div className="hero__text">
          <p className="label muted hero__kicker">Studio arsitektur dan interior · Jakarta</p>
          <SplitLines as="h1" id="hero-title" className="display-xl hero__title" delay={0.1}>
            Ruang yang <em>tenang</em> untuk hidup yang ramai.
          </SplitLines>
          <TLink to="/karya" className="btn hero__cta">Lihat karya</TLink>
        </div>
        <figure className="hero__figure" data-cursor="Lihat">
          <Parallax className="hero__frame ph" amount={9}>
            <Img photo={heroPhoto} sizes="(min-width: 900px) 40vw, 90vw" priority fill />
          </Parallax>
          <figcaption className="label muted hero__caption">Rumah Teduh, Bandung · 2025</figcaption>
        </figure>
      </section>

      <section className="section statement container grid" aria-label="Pernyataan studio">
        <p className="label muted col-10-12 statement__label">Cara kerja kami</p>
        <WordHighlight className="body-l statement__text col-1-8">
          Kami percaya rumah yang baik tidak berteriak. Ia memberi tempat bagi cahaya, udara, dan orang-orang di dalamnya. Setiap proyek dimulai dari tanah dan iklimnya, lalu bahan yang jujur, lalu ruang yang cukup untuk bernapas. Sisanya adalah ketekunan dalam detail.
        </WordHighlight>
      </section>

      <section className="selected section--night" aria-labelledby="selected-title">
        <HorizontalScroll>
          <div className="selected__intro">
            <p className="label">Karya pilihan · {featured.length}</p>
            <h2 id="selected-title" className="display-l">Lima ruang yang <em>kami banggakan</em></h2>
            <p className="label selected__hint">Gulir untuk melihat</p>
          </div>
          {featured.map((p) => (
            <TLink key={p.slug} to={"/karya/" + p.slug} className="card" data-cursor="Geser">
              <div className="card__frame ph">
                <Img photo={p.photos[1] ?? p.cover} sizes="(min-width: 900px) 32vw, 90vw" fill />
              </div>
              <div className="card__meta">
                <span className="card__title body">{p.title}</span>
                <span className="label card__cat">{p.category} · {p.year}</span>
              </div>
            </TLink>
          ))}
        </HorizontalScroll>
      </section>

      <section className="section stats container" aria-label="Angka studio">
        <dl className="stats__row grid">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt className="label muted">{s.label}</dt>
              <dd className="display-xl"><Counter value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cta section container grid" aria-labelledby="cta-title">
        <h2 id="cta-title" className="display-l col-1-8">Punya lahan, atau ruang yang ingin <em>ditata ulang?</em></h2>
        <div className="cta__side col-10-12">
          <p className="body muted">Ceritakan kebutuhan dan anggaran Anda. Kami balas dalam dua hari kerja.</p>
          <Magnetic>
            <TLink to="/kontak" className="btn" data-cursor="Tulis">Hubungi kami</TLink>
          </Magnetic>
        </div>
      </section>
    </main>
  );
}
