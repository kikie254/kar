import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  { path: '/', label: 'Home' },
  { path: '/biography', label: 'Biography' },
  { path: '/public-record', label: 'Public Record' },
  { path: '/governance', label: 'Governance' },
  { path: '/policy-positions', label: 'Policy Documents' },
  { path: '/news', label: 'News & Media' },
  { path: '/contact', label: 'Contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#171717] text-[#FAF9F5] border-t border-[#F5C400]/20">
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-10">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-serif font-bold mb-3 text-[#FAF9F5]">Thomas Kipkoech Karamai</h3>
            <p className="text-xs uppercase tracking-widest text-[#F5C400] mb-4 font-medium">Elgeyo Marakwet County</p>
            <p className="text-sm text-[#FAF9F5]/70 leading-relaxed max-w-md mb-5">An independent public-information website concept containing historical references and county governance material.</p>
            <p className="text-xs text-[#FAF9F5]/50">Official authorisation and candidate approval have not been confirmed.</p>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => <li key={link.path}><Link to={link.path} className="text-sm text-[#FAF9F5]/70 hover:text-[#F5C400] transition-colors">{link.label}</Link></li>)}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">Contact information</h4>
            <ul className="space-y-3.5 text-sm text-[#FAF9F5]/70">
              <li className="flex items-start gap-3"><Mail size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" /><span>Awaiting confirmation</span></li>
              <li className="flex items-start gap-3"><Phone size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" /><span>Awaiting confirmation</span></li>
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" /><span>Elgeyo Marakwet County, Kenya</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#FAF9F5]/10 pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-[#FAF9F5]/50">
          <p>© {currentYear} • Independent website concept</p>
          <p>Not officially affiliated • Pending authorisation</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
