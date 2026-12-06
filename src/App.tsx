import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const Biography = lazy(() => import('./pages/Biography'));
const PublicRecord = lazy(() => import('./pages/PublicRecord'));
const PolicyPositions = lazy(() => import('./pages/PolicyPositions'));
const Governance = lazy(() => import('./pages/Governance'));
const News = lazy(() => import('./pages/News'));
const Contact = lazy(() => import('./pages/Contact'));

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Thomas Kipkoech Karamai | Elgeyo Marakwet', description: 'Public profile, historical biographical references and county governance resources for Elgeyo Marakwet.' },
  '/biography': { title: 'Biography | Thomas Kipkoech Karamai', description: 'Education and professional background reported in historical public sources.' },
  '/public-record': { title: 'Public Record | Thomas Kipkoech Karamai', description: 'A dated timeline of biographical and public references.' },
  '/policy-positions': { title: 'Policy Areas | Thomas Kipkoech Karamai', description: 'Key county development and public service areas.' },
  '/governance': { title: 'County Governance & Accountability | Elgeyo Marakwet', description: 'Historical reference to Elgeyo Marakwet County governance and Open Government Partnership mechanisms.' },
  '/news': { title: 'News & Media | Thomas Kipkoech Karamai', description: 'Historical media coverage and selected photographs.' },
  '/contact': { title: 'Contact | Thomas Kipkoech Karamai', description: 'Contact information for enquiries.' },
};

function RouteMetadata() {
  const location = useLocation();
  useEffect(() => {
    const meta = routeMeta[location.pathname] ?? { title: 'Page Not Found | Thomas Kipkoech Karamai', description: 'The requested page could not be found.' };
    document.title = meta.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = meta.description;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return null;
}

function NotFound() {
  return (
    <section className="min-h-[60vh] bg-[#FAF9F5] flex items-center">
      <div className="container-custom py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9A7A00] mb-4">404 · Page not found</p>
        <h1 className="text-4xl md:text-5xl font-serif text-[#171717] mb-5">This page is unavailable.</h1>
        <a href="/" className="inline-flex px-6 py-3 bg-[#171717] text-white font-medium hover:bg-[#333]">Return to homepage</a>
      </div>
    </section>
  );
}

function AppContent() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <RouteMetadata />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#F5C400] focus:px-4 focus:py-3 focus:font-semibold focus:text-[#171717]">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center bg-[#FAF9F5] text-sm text-[#666]">Loading page…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/public-record" element={<PublicRecord />} />
            <Route path="/policy-positions" element={<PolicyPositions />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-12 h-12 bg-[#171717] text-white rounded-full shadow-lg hover:bg-[#333] transition-colors flex items-center justify-center z-40"
            aria-label="Back to top"
          >
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return <Router><AppContent /></Router>;
}

export default App;
