import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/biography', label: 'Biography' },
  { path: '/public-record', label: 'Public Record' },
  { path: '/governance', label: 'Governance' },
  { path: '/policy-positions', label: 'Policy Documents' },
  { path: '/news', label: 'News & Media' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav aria-label="Main navigation" className="bg-[#171717] border-b border-[#F5C400]/20 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container-custom">
        <div className="flex justify-between items-center min-h-16 md:min-h-20 gap-4">
          <Link to="/" className="flex flex-col space-y-0.5 min-w-0" aria-label="Thomas Kipkoech Karamai public information home">
            <span className="text-sm sm:text-base md:text-lg font-serif font-bold text-[#FAF9F5] tracking-tight truncate">Thomas Kipkoech Karamai</span>
            <span className="text-[10px] md:text-xs text-[#F5C400] tracking-widest uppercase font-medium">Elgeyo Marakwet</span>
          </Link>

          <div className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`px-3 py-2 text-xs 2xl:text-sm font-medium tracking-wide transition-colors relative ${isActive(link.path) ? 'text-[#F5C400]' : 'text-[#FAF9F5] hover:text-[#F5C400]'}`}
              >
                {link.label}
                {isActive(link.path) && <motion.span layoutId="activeNav" className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#F5C400]" />}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="xl:hidden p-2 text-[#FAF9F5] hover:text-[#F5C400] transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden overflow-hidden"
            >
              <div className="py-3 border-t border-[#F5C400]/10 grid grid-cols-2 sm:grid-cols-3 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                    className={`px-3 py-3 text-sm font-medium transition-colors ${isActive(link.path) ? 'text-[#F5C400] bg-[#F5C400]/5' : 'text-[#FAF9F5] hover:text-[#F5C400] hover:bg-[#F5C400]/5'}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
