import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  return (
    <>
      <a className="skip-link label" href="#main">Lewati ke konten</a>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
