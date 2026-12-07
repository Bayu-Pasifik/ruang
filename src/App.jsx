import { Route, Routes } from 'react-router-dom';
import Styleguide from '@/pages/Styleguide.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<Styleguide />} />
    </Routes>
  );
}
