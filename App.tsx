
import React from 'react';
import { HashRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';

// Import Components
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

// Import Pages
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SevenDayTourPage from './pages/SevenDayTourPage';
import FiveDayTourPage from './pages/FiveDayTourPage';
import ThirteenDayTourPage from './pages/ThirteenDayTourPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Layout: React.FC = () => {
  return (
    <div className="bg-brand-sand min-h-screen flex flex-col font-body text-brand-dark">
      <Header />
      <div className="container mx-auto flex-grow w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8">
          <main className="lg:col-span-9 bg-white p-6 rounded-lg shadow-md">
            <Outlet />
          </main>
          <aside className="lg:col-span-3 mt-8 lg:mt-0">
            <Sidebar />
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tours" element={<ToursPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/7-day-tour" element={<SevenDayTourPage />} />
            <Route path="/5-day-tour" element={<FiveDayTourPage />} />
            <Route path="/13-day-tour" element={<ThirteenDayTourPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </HelmetProvider>
  );
};

export default App;
