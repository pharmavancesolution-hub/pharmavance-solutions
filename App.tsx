import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServiceCataloguePage from './pages/ServiceCataloguePage';
import ResourceDetailPage from './pages/ResourceDetailPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white text-[#06172D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#06172D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollManager />
        <Navbar />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/service-catalogue" element={<ServiceCataloguePage />} />
            <Route path="/services/:categorySlug" element={<CategoryPage />} />
            <Route
              path="/services/:categorySlug/:serviceSlug"
              element={<ServiceDetailPage />}
            />
            <Route path="/resources/:slug" element={<ResourceDetailPage />} />

            {/* Preserved legacy .html URL redirects from existing Cloudflare Workers site */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route
              path="/service-catalogue.html"
              element={<Navigate to="/service-catalogue" replace />}
            />
            <Route
              path="/validation-qualification.html"
              element={<Navigate to="/services/validation-services" replace />}
            />
            <Route path="/csv.html" element={<Navigate to="/services/csv" replace />} />
            <Route
              path="/quality-assurance-qms.html"
              element={<Navigate to="/services/qa-qms" replace />}
            />
            <Route
              path="/regulatory-product-documentation.html"
              element={<Navigate to="/services/regulatory-affairs" replace />}
            />
            <Route
              path="/artwork-packaging.html"
              element={<Navigate to="/services/pharmaceutical-artwork" replace />}
            />
            <Route
              path="/copp-export-documentation.html"
              element={<Navigate to="/services/regulatory-affairs/copp" replace />}
            />
            <Route
              path="/technical-documentation.html"
              element={<Navigate to="/services/technical-documentation" replace />}
            />
            <Route
              path="/digital-excel-solutions.html"
              element={<Navigate to="/services/digital-excel-solutions" replace />}
            />
            <Route
              path="/blog-equipment-qualification.html"
              element={<Navigate to="/resources/equipment-qualification-lifecycle" replace />}
            />
            <Route
              path="/blog-deviation-capa.html"
              element={<Navigate to="/resources/deviation-and-capa" replace />}
            />
            <Route
              path="/blog-risk-based-csv.html"
              element={<Navigate to="/resources/risk-based-csv" replace />}
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
