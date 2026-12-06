import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/biography', label: 'Biography' },
    { path: '/public-record', label: 'Public Record' },
    { path: '/policy-positions', label: 'Policy Positions' },
    { path: '/news', label: 'News' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#171717] border-b border-[#F5C400]/20 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Refined Logo */}
          <Link to="/" className="flex flex-col space-y-0.5">
            <span className="text-base md:text-lg font-serif font-bold text-[#FAF9F5] tracking-tight">
              Thomas Kipkoech Karamai
            </span>
            <span className="text-[10px] md:text-xs text-[#F5C400] tracking-widest uppercase font-medium">
              Elgeyo Marakwet
            </span>
          </Link>

          {/* Desktop Navigation - Refined */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 relative group ${
                  isActive(link.path)
                    ? 'text-[#F5C400]'
                    : 'text-[#FAF9F5] hover:text-[#F5C400]'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F5C400]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#FAF9F5] hover:text-[#F5C400] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation - Refined */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1 border-t border-[#F5C400]/10">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium tracking-wide transition-colors ${
                      isActive(link.path)
                        ? 'text-[#F5C400] bg-[#F5C400]/5'
                        : 'text-[#FAF9F5] hover:text-[#F5C400] hover:bg-[#F5C400]/5'
                    }`}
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
