import '@/styles/index.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PageTransition } from '@/effects/PageTransition.jsx';
import { preloadRoute } from '@/pages/lazy.js';
import { initLang } from '@/i18n/index.js';
import App from '@/App.jsx';

initLang();

// Mulai memuat potongan halaman saat ini sedini mungkin.
preloadRoute(location.pathname.slice(import.meta.env.BASE_URL.length - 1) || '/');

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <PageTransition>
      <App />
    </PageTransition>
  </BrowserRouter>,
);
