import '@/styles/index.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PageTransition } from '@/effects/PageTransition.jsx';
import App from '@/App.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <PageTransition>
      <App />
    </PageTransition>
  </BrowserRouter>,
);
