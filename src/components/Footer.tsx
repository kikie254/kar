import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { path: '/', label: 'Home' },
    { path: '/biography', label: 'Biography' },
    { path: '/public-record', label: 'Public Record' },
    { path: '/policy-positions', label: 'Policy Positions' },
    { path: '/news', label: 'News' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#171717] text-[#FAF9F5] border-t border-[#F5C400]/20">
      <div className="container-custom py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <h3 className="text-xl font-serif font-bold mb-3 text-[#FAF9F5]">
              Thomas Kipkoech Karamai
            </h3>
            <p className="text-xs uppercase tracking-widest text-[#F5C400] mb-4 font-medium">
              Elgeyo Marakwet County
            </p>
            <p className="text-sm text-[#FAF9F5]/70 leading-relaxed max-w-md mb-6">
              Independent website concept demonstrating how a candidate's public profile, 
              professional background, and documented public record could be presented online.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#FAF9F5]/50">
              <span>Social media links pending verification</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#FAF9F5]/70 hover:text-[#F5C400] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start space-x-3">
                <Mail size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" />
                <span className="text-sm text-[#FAF9F5]/70">Awaiting confirmation</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" />
                <span className="text-sm text-[#FAF9F5]/70">Awaiting confirmation</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="mt-0.5 text-[#F5C400] flex-shrink-0" />
                <span className="text-sm text-[#FAF9F5]/70">Elgeyo Marakwet County, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="border-t border-[#FAF9F5]/10 pt-8">
          <div className="bg-[#F5C400]/5 border border-[#F5C400]/20 p-4 rounded-sm mb-8">
            <p className="text-xs text-[#FAF9F5]/80 leading-relaxed">
              <strong className="text-[#F5C400]">Important Notice:</strong> This is an independently 
              developed demonstration concept and is not officially authorised by Thomas Kipkoech Karamai 
              or any political party. All content is pending candidate verification and approval. 
              The color palette used is inspired by public political branding and does not constitute 
              an endorsement or official affiliation.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0 text-xs text-[#FAF9F5]/50">
            <p>© {currentYear} Thomas Kipkoech Karamai. Website concept demonstration.</p>
            <p>Not officially affiliated • Pending authorisation</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
