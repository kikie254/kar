import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const footerLinks = [
  { path: '/', label: 'Home' },
  { path: '/biography', label: 'Biography' },
  { path: '/public-record', label: 'Public Record' },
  { path: '/news', label: 'News & Media' },
  { path: '/governance', label: 'Governance Library' },
  { path: '/policy-positions', label: 'Policy Topics' },
  { path: '/contact', label: 'Contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#171717] text-[#FAF9F5] border-t border-[#F5C400]/20">
      <div className="container-custom py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-10">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-serif font-bold mb-3 text-[#FAF9F5]">Thomas Kipkoech Karamai</h3>
            <p className="text-xs uppercase tracking-widest text-[#F5C400] mb-4 font-medium">Elgeyo Marakwet County</p>
            <p className="text-sm text-[#FAF9F5]/70 leading-relaxed max-w-md">Biographical information, dated public references and published media material relating to Thomas Kipkoech Karamai.</p>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => <li key={link.path}><Link to={link.path} className="text-sm text-[#FAF9F5]/70 hover:text-[#F5C400] transition-colors">{link.label}</Link></li>)}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">Location</h4>
            <div className="flex items-start gap-3 text-sm text-[#FAF9F5]/70">
              <MapPin size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" />
              <span>Elgeyo Marakwet County, Kenya</span>
            </div>
            <Link to="/contact" className="inline-flex mt-5 text-sm font-semibold text-[#F5C400] hover:text-white transition-colors">Contact information <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </div>
        <div className="border-t border-[#FAF9F5]/10 pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-[#FAF9F5]/60">
          <p>© {currentYear} Thomas Kipkoech Karamai</p>
          <p className="font-bold text-[#FAF9F5]">This is an independently developed demonstration concept.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
