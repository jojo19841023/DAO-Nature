import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ENERGY OBJECTS', path: '/objects' },
    { name: 'DAILY DAO', path: '/daily' },
    { name: 'MOTHER & DAUGHTER', path: '/mother-daughter' },
    { name: 'DAO JOURNAL', path: '/journal' },
    { name: 'ABOUT', path: '/about' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-700 ease-in-out ${
        isScrolled ? 'bg-brand-pearl/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-brand-wood text-sm"
          onClick={() => setMobileMenuOpen(true)}
        >
          MENU
        </button>

        {/* Navigation Links - Desktop */}
        <div className="hidden lg:flex space-x-10 items-center">
          {navLinks.slice(0, 3).map((link) => (
            <Link key={link.name} to={link.path} className="nav-link">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link to="/" className="text-3xl font-serif tracking-[0.2em] text-brand-wood text-center lg:mx-10">
          DAO
        </Link>

        {/* Navigation Links - Desktop Right + Icons */}
        <div className="flex items-center space-x-8">
          <div className="hidden lg:flex space-x-10 items-center">
            {navLinks.slice(3).map((link) => (
              <Link key={link.name} to={link.path} className="nav-link">
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-5 text-brand-wood">
            <button className="hover:text-brand-sage transition-colors text-xs tracking-widest">SEARCH</button>
            <button className="hover:text-brand-sage transition-colors relative">
              <span className="text-xs tracking-widest">BAG</span>
              <span className="absolute -top-1 -right-1 bg-brand-sage text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-brand-pearl z-[60] transition-transform duration-500 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-16">
            <span className="text-2xl font-serif tracking-widest">DAO</span>
            <button className="text-sm" onClick={() => setMobileMenuOpen(false)}>CLOSE</button>
          </div>
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-2xl font-light tracking-widest text-brand-wood"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto border-t border-brand-sand pt-8">
            <p className="text-sm tracking-widest text-brand-wood/60 mb-4">THE WAY OF SOFT POWER</p>
            <p className="text-xs text-brand-wood/40">© 2026 DAO · 她的自然之道</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
