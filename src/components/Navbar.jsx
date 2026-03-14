import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location.pathname]);

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  const links = [
    { label: 'About', to: '/about' },
    { label: 'Our Work', to: '/programs' },
    { label: 'Impact', to: '/grants' },
    { label: 'Careers', to: '/careers' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        transparent ? 'nav-glass py-5' : 'nav-solid py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-sm flex-shrink-0"
            style={{ background: transparent ? 'rgba(255,255,255,0.25)' : '#0072CE' }}
          >
            U
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-black text-lg tracking-tight transition-colors ${
                transparent ? 'text-white' : 'text-[#0072CE]'
              }`}
            >
              UNGDF
            </span>
            <span
              className={`text-[10px] font-medium tracking-wide transition-colors ${
                transparent ? 'text-white/60' : 'text-gray-400'
              }`}
            >
              UN Global Development Fund
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-semibold transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                location.pathname === link.to
                  ? `after:w-full ${transparent ? 'text-white' : 'text-[#0072CE]'}`
                  : `after:w-0 hover:after:w-full ${
                      transparent
                        ? 'text-white/75 hover:text-white'
                        : 'text-gray-500 hover:text-[#0072CE]'
                    }`
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/contact"
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              transparent
                ? 'bg-white text-[#0072CE] hover:bg-blue-50 hover:scale-105'
                : 'bg-[#0072CE] text-white hover:bg-[#005A9F] hover:scale-105'
            }`}
          >
            Connect
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className={`md:hidden transition-colors ${transparent ? 'text-white' : 'text-gray-700'}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-6 py-5 space-y-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block text-base font-semibold transition-colors ${
                  location.pathname === link.to
                    ? 'text-[#0072CE]'
                    : 'text-gray-700 hover:text-[#0072CE]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block text-center px-5 py-3 bg-[#0072CE] text-white rounded-full font-bold text-sm hover:bg-[#005A9F] transition-colors"
            >
              Connect With Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
