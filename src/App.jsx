import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ServicePage from './components/ServicePage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AllProductsPage from './pages/AllProductsPage';
import ClientsPage from './pages/ClientsPage';
import ContactPage from './pages/ContactPage';
import { servicesData } from './data/servicesData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <TopBar />
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/all-products" element={<AllProductsPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {Object.values(servicesData).map((service) => (
              <Route
                key={service.route}
                path={service.route}
                element={<ServicePage data={service} />}
              />
            ))}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <FloatingActions />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
