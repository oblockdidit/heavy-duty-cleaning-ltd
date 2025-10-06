import { Phone, Clock } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="bg-[#1a365d] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Available 24/7 for Your Convenience</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span className="font-semibold">+1 (555) 123-4567</span>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-lg flex items-center justify-center">
              <span className="text-[#d4af37] font-bold text-xl">HD</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-serif font-bold text-[#1a365d]">Heavy Duty Cleaning</div>
              <div className="text-xs text-[#2d3748] tracking-wider">EXCELLENCE IN EVERY DETAIL</div>
            </div>
          </button>

          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-base font-medium transition-all duration-300 pb-1 ${
                  currentPage === item.id
                    ? 'text-[#1a365d] border-b-2 border-[#d4af37]'
                    : 'text-[#2d3748] hover:text-[#1a365d]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#d4af37] text-[#1a365d] px-6 py-2.5 rounded-lg font-semibold hover:bg-[#c19a2e] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get Quote
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
