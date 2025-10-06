import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Commercial Cleaning', page: 'services' },
      { label: 'Residential Services', page: 'services' },
      { label: 'Deep Cleaning', page: 'services' },
      { label: 'Specialized Services', page: 'services' },
    ],
    company: [
      { label: 'About Us', page: 'about' },
      { label: 'Our Team', page: 'about' },
      { label: 'Careers', page: 'about' },
      { label: 'Contact', page: 'contact' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                <span className="text-[#1a365d] font-bold text-xl">HD</span>
              </div>
              <div>
                <div className="font-serif font-bold text-xl">Heavy Duty Cleaning</div>
                <div className="text-xs text-gray-400 tracking-wider">EXCELLENCE IN DETAIL</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Professional cleaning services delivered with excellence, integrity, and unwavering commitment to quality.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4af37] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-[#d4af37]">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-gray-300 hover:text-[#d4af37] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-[#d4af37]">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-gray-300 hover:text-[#d4af37] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-[#d4af37]">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 text-[#d4af37]" size={20} />
                <span className="text-gray-300">123 Professional Plaza<br />Suite 100<br />Your City, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="flex-shrink-0 text-[#d4af37]" size={20} />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="flex-shrink-0 text-[#d4af37]" size={20} />
                <span className="text-gray-300">info@heavydutycleaning.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              {currentYear} Heavy Duty Cleaning LTD. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-[#d4af37] transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-[#d4af37] transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
