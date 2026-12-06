import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Biography from './pages/Biography';
import PublicRecord from './pages/PublicRecord';
import PolicyPositions from './pages/PolicyPositions';
import Governance from './pages/Governance';
import News from './pages/News';
import Contact from './pages/Contact';

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Thomas Kipkoech Karamai | Public Information', description: 'Public information, historical media references and documented professional background.' },
  '/biography': { title: 'Biography | Thomas Kipkoech Karamai', description: 'Historical and pending-verification information about education and professional background.' },
  '/public-record': { title: 'Public Record | Thomas Kipkoech Karamai', description: 'A source-conscious timeline of publicly documented historical information.' },
  '/policy-positions': { title: 'Policy Documents | Thomas Kipkoech Karamai', description: 'Policy content status and candidate-approved documents, where available.' },
  '/governance': { title: 'County Governance & Accountability | Elgeyo Marakwet', description: 'A historical reference summary of Elgeyo Marakwet County governance and OGP mechanisms.' },
  '/news': { title: 'News & Media | Thomas Kipkoech Karamai', description: 'Historical media coverage and supplied photographs, with verification notes.' },
  '/contact': { title: 'Contact | Thomas Kipkoech Karamai', description: 'Contact information for enquiries, pending confirmation.' },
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
      <Navbar />
      <main className="flex-1">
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
