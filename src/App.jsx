import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout.jsx';
import Home from '@/pages/Home.jsx';
import Work from '@/pages/Work.jsx';
import About from '@/pages/About.jsx';
import Contact from '@/pages/Contact.jsx';
import NotFound from '@/pages/NotFound.jsx';
import Styleguide from '@/pages/Styleguide.jsx';
import Project from '@/pages/Project.jsx';
import Preloader from '@/effects/Preloader.jsx';

export default function App() {
  return (
    <>
    <Preloader />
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
    </>
  );
}
