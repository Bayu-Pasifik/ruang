import Seo from '@/components/Seo.jsx';
import SplitLines from '@/effects/SplitLines.jsx';
import LayeredParallax from '@/effects/LayeredParallax.jsx';
import Parallax from '@/effects/Parallax.jsx';
import TiltCard from '@/effects/TiltCard.jsx';
import awards from '@/data/awards.json';
import team from '@/data/team.json';
import Img from '@/components/Img.jsx';

const photo = (name, w, h, alt) => ({ src: `img/about/${name}`, w, h, alt });
const studio = photo('studio', 1920, 2400, 'Ruang studio dengan jendela tinggi, lantai kayu, dan meja panjang');
const maket = photo('maket', 1920, 2400, 'Dinding studio dengan bayangan diagonal dan panel kayu untuk contoh bahan');
const lapangan = photo('lapangan', 1920, 1080, 'Halaman tengah dengan satu pohon di antara dua massa bangunan');

export default function About() {
  return (
    <main id="main">
      <Seo title="Tentang" path="tentang" description="Studio kecil beranggotakan empat orang di Jakarta. Cerita, tim, dan penghargaan contoh Ruang." />
      <header className="container page-head grid">
        <p className="label muted col-1-8">Tentang</p>
        <SplitLines as="h1" className="display-l col-1-8">Studio kecil, <em>ruang</em> yang dipikirkan lama.</SplitLines>
      </header>

      <LayeredParallax className="container about-story grid">
        <div className="about-text about-text--a col-1-5" data-speed="0.3">
          <p className="body-l">Ruang berdiri di Jakarta pada 2014. Kami berempat, dan sengaja tetap kecil, supaya setiap proyek dikerjakan oleh orang yang sama dari sketsa pertama sampai serah terima.</p>
        </div>
        <figure className="about-photo about-photo--a" data-speed="-0.15">
          <Parallax className="about-frame about-frame--a ph" amount={8}>
            <Img photo={studio} sizes="(min-width: 900px) 32vw, 90vw" fill />
          </Parallax>
          <figcaption className="label muted">Meja kerja studio</figcaption>
        </figure>
        <figure className="about-photo about-photo--b" data-speed="0.45">
          <Parallax className="about-frame about-frame--b ph" amount={8}>
            <Img photo={maket} sizes="(min-width: 900px) 28vw, 80vw" fill />
          </Parallax>
          <figcaption className="label muted">Contoh bahan</figcaption>
        </figure>
        <div className="about-text about-text--b col-7-12" data-speed="-0.1">
          <p className="body muted measure">Kami mulai dari tanah, arah matahari, dan arah angin. Gambar baru datang setelah itu. Hasilnya bukan gaya yang seragam, tetapi cara bekerja yang sama: bahan jujur, ruang yang cukup, dan detail yang diselesaikan di lapangan.</p>
        </div>
      </LayeredParallax>

      <section className="about-wide" aria-label="Foto lapangan">
        <Parallax className="about-wide__frame ph" amount={10}>
          <Img photo={lapangan} sizes="100vw" fill />
        </Parallax>
      </section>

      <section className="container section" aria-labelledby="team-title">
        <h2 id="team-title" className="display-m about-h">Tim</h2>
        <ul className="team">
          {team.map((m) => (
            <li key={m.name}>
              <TiltCard className="member">
                <div className="member__frame ph"><Img photo={m.photo} sizes="(min-width: 900px) 22vw, 45vw" fill /></div>
                <p className="body member__name">{m.name}</p>
                <p className="label muted">{m.role}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section--tight" aria-labelledby="awards-title">
        <h2 id="awards-title" className="display-m about-h">Penghargaan dan publikasi</h2>
        <ul className="awards">
          {awards.map((a) => (
            <li key={a.title} className="award">
              <span className="label muted">{a.year}</span>
              <span className="body">{a.title}</span>
              <span className="label muted">{a.kind} · {a.note}</span>
            </li>
          ))}
        </ul>
        <p className="label muted about-credit" id="atribusi">
          Semua gambar adalah ilustrasi buatan studio, dihasilkan dengan skrip di repositori ini. Tidak ada foto pihak ketiga. Studio, tim, dan penghargaan adalah fiktif dan hanya contoh.
        </p>
      </section>
    </main>
  );
}
