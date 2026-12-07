import WordHighlight from '@/effects/WordHighlight.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import Parallax from '@/effects/Parallax.jsx';
import Img from '@/components/Img.jsx';
import { TLink } from '@/effects/PageTransition.jsx';
import { heroPhoto } from '@/data/home.js';

export default function Home() {
  return (
    <main id="main">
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
    </main>
  );
}
