import { Link, NavLink } from 'react-router-dom';
import { nav, site } from '@/data/site.js';

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" aria-label={`${site.name}, beranda`}>
          <em>{site.name}</em>
        </Link>
        <nav className="header__nav" aria-label="Utama">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="header__link label">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
