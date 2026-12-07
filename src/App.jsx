import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout.jsx';
import Preloader from '@/effects/Preloader.jsx';
import { pages } from '@/pages/lazy.js';

const { home: Home, work: Work, project: Project, about: About, contact: Contact, notFound: NotFound, styleguide: Styleguide } = pages;

export default function App() {
  return (
    <>
      <Preloader />
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="karya" element={<Work />} />
            <Route path="karya/:slug" element={<Project />} />
            <Route path="tentang" element={<About />} />
            <Route path="kontak" element={<Contact />} />
            <Route path="gaya" element={<Styleguide />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
