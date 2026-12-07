import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { startSmoothScroll, stopSmoothScroll } from '@/effects/smoothScroll.js';
import ScrollProgress from '@/effects/ScrollProgress.jsx';
import Cursor from '@/effects/Cursor.jsx';
import { useT } from '@/i18n/index.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  const t = useT();
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  return (
    <>
      <a className="skip-link label" href="#main">{t('skip')}</a>
      <ScrollProgress />
      <Cursor />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
