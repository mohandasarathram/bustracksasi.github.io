import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Track from './pages/Track';
import BusDetails from './pages/BusDetails';
import About from './pages/About';

export default function App() {
  const basename = window.location.pathname.startsWith('/bustracksasi.github.io/')
    ? '/bustracksasi.github.io'
    : '/';

  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/track" element={<Track />} />
          <Route path="/bus/:busId" element={<BusDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <p className="text-sm font-semibold text-brand-700">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-navy-950">Page not found</h1>
      <p className="mt-3 text-navy-600">The page you’re looking for doesn’t exist.</p>
      <a href="/" className="mt-6 inline-flex rounded-xl bg-navy-900 px-5 py-3 text-sm font-medium text-white hover:bg-navy-800">
        Go home
      </a>
    </div>
  );
}
