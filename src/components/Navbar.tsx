import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Heart } from 'lucide-react';

const navLinks = [
  { label: 'Startseite', to: '/' },
  { label: 'Über Mich', to: '/ueber-mich' },
  { label: 'Leistungen', to: '/leistungen' },
  { label: 'Unsere Praxis', to: '/praxis' },
  { label: 'Bewertungen', to: '/bewertungen' },
  { label: 'Ratgeber', to: '/ratgeber' },
  { label: 'Kontakt', to: '/kontakt' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const textClass = !scrolled && isHome ? 'text-white/90' : 'text-gray-700';
  const activeClass = 'text-primary-600 font-semibold';
  const logoClass = !scrolled && isHome ? 'text-white' : 'text-primary-900';
  const iconClass = !scrolled && isHome ? 'text-white' : 'text-gray-700';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Animated Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center logo-glow logo-heartbeat">
              <Heart className="w-5 h-5 text-white logo-shimmer" fill="white" />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-xl font-semibold leading-tight transition-colors group-hover:text-primary-500 ${logoClass}`}>
                Dr. Müller
              </span>
              <span className={`text-[10px] tracking-wider uppercase leading-none ${!scrolled && isHome ? 'text-white/50' : 'text-gray-400'}`}>
                Innere Medizin
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-primary-500 ${
                  location.pathname === link.to ? activeClass : textClass
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+4930123456789"
              className={`flex items-center gap-2 text-sm font-medium ${
                !scrolled && isHome ? 'text-white' : 'text-primary-700'
              }`}
            >
              <Phone className="w-4 h-4" />
              030 1234 5678
            </a>
            <Link
              to="/kontakt"
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
            >
              Termin buchen
            </Link>
          </div>

          {/* Mobile */}
          <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className={`w-6 h-6 ${iconClass}`} /> : <Menu className={`w-6 h-6 ${iconClass}`} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block py-2.5 px-3 rounded-lg font-medium ${
                  location.pathname === link.to
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/kontakt"
              className="block mt-4 bg-primary-600 text-white text-center px-5 py-3 rounded-full font-medium"
            >
              Termin buchen
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
