import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
        <nav 
          className={`w-full max-w-6xl transition-all duration-500 rounded-full ${
            scrolled || isOpen 
              ? 'bg-white/70 backdrop-blur-xl shadow-lg border border-white/40 py-3' 
              : 'bg-transparent py-4'
          }`}
        >
          <div className="px-8 flex justify-between items-center">
            {/* Brand Text Only - No Icon */}
            <Link to="/" className="group relative z-50">
              <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight font-display">
                Harshini<span className="text-brand-600">.P</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1 bg-white/40 p-1 rounded-full border border-white/50 backdrop-blur-sm shadow-sm">
              <Link 
                  to="/" 
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    location.pathname === '/' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                  }`}
              >
                  Home
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center">
                <Link to="/contact" className="group relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-semibold text-white transition-all duration-300 bg-slate-900 rounded-full hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/20 hover:-translate-y-0.5">
                  <span className="mr-2 text-sm">Contact Me</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center z-50">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-900 focus:outline-none p-2 rounded-full hover:bg-slate-100/50 transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 mt-4 mx-4 bg-white/90 backdrop-blur-2xl rounded-3xl border border-white/50 shadow-2xl p-6 animate-fade-in-up origin-top">
              <div className="space-y-2">
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className={`block px-5 py-4 rounded-2xl text-base font-semibold transition-colors ${
                    location.pathname === '/' ? 'bg-slate-50 text-slate-900' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  Home
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-5 py-4 rounded-2xl text-base font-semibold transition-colors ${
                      isActive(link.path)
                        ? 'bg-slate-50 text-slate-900'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-6 mt-4 border-t border-slate-100">
                  <Link 
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex justify-center items-center bg-slate-900 text-white px-5 py-4 rounded-2xl text-base font-semibold hover:bg-brand-600 transition-colors shadow-lg"
                  >
                    Contact Me
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;