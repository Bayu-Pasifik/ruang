import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { startSmoothScroll, stopSmoothScroll } from '@/effects/smoothScroll.js';
import ScrollProgress from '@/effects/ScrollProgress.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  return (
    <>
      <a className="skip-link label" href="#main">Lewati ke konten</a>
      <ScrollProgress />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
