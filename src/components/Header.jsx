import { Link } from 'react-router-dom';
import SlidingNav from '@/effects/SlidingNav.jsx';
import { nav, site } from '@/data/site.js';

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" aria-label={`${site.name}, beranda`}>
          <em>{site.name}</em>
        </Link>
        <SlidingNav items={nav} className="header__nav" linkClass="header__link label" />
      </div>
    </header>
  );
}
