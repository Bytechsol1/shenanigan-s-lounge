import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center text-white">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
             {/* Logo Icon */}
             <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center font-serif font-bold text-2xl">
               S
             </div>
             <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">{BUSINESS_INFO.name}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollTo('menu')} className="hover:text-emerald-400 transition-colors text-sm uppercase tracking-wider font-semibold">Menu</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-emerald-400 transition-colors text-sm uppercase tracking-wider font-semibold">Reviews</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-emerald-400 transition-colors text-sm uppercase tracking-wider font-semibold">Location</button>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-full text-sm font-bold transition-colors">
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 p-4 flex flex-col gap-4 shadow-xl">
            <button onClick={() => scrollTo('menu')} className="text-left text-white hover:text-emerald-400 py-2">Menu</button>
            <button onClick={() => scrollTo('reviews')} className="text-left text-white hover:text-emerald-400 py-2">Reviews</button>
            <button onClick={() => scrollTo('contact')} className="text-left text-white hover:text-emerald-400 py-2">Location</button>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="text-center px-4 py-3 bg-emerald-600 rounded-lg text-white font-bold">
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;