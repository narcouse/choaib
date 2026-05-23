import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Portfolio', value: 'portfolio' },
    { label: 'Blog', value: 'blog' },
    { label: 'Contact', value: 'contact' }
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-navy-950/80 backdrop-blur-xl border-b border-gold-500/10 py-4 shadow-lg shadow-gold-500/5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 shadow-lg shadow-gold-500/20">
              <span className="font-display font-bold text-navy-950 text-xl tracking-tighter">I</span>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-xl tracking-wider text-white group-hover:text-gold-400 transition-colors duration-300">
                INTACTO YA
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gold-300 font-mono -mt-1">
                LLC
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div id="desktop-nav-links" className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`relative font-display text-sm tracking-wide transition-all duration-300 py-1.5 focus:outline-none ${
                  activePage === item.value
                    ? 'text-gold-400 font-medium'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
                {activePage === item.value && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold-300 to-gold-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* CTA Action */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="relative overflow-hidden group px-5 py-2.5 rounded-lg font-display text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 transition-all duration-300 shadow-md shadow-gold-500/10 hover:shadow-gold-500/30 font-medium transform active:scale-95"
            >
              <span className="relative z-10 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 mr-1 animate-spin-slow" />
                Start Your Project
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-gold-400 focus:outline-none rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-drawer"
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-navy-950/95 backdrop-blur-2xl transition-all duration-500 ease-in-out z-40 transform ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ top: '72px' }}
      >
        <div className="px-6 py-8 flex flex-col space-y-6 h-full border-t border-gold-500/10">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavClick(item.value)}
              className={`text-left font-display text-xl tracking-widest uppercase transition-all duration-300 py-2 ${
                activePage === item.value
                  ? 'text-gold-400 font-semibold border-l-2 border-gold-400 pl-4'
                  : 'text-gray-300 hover:text-white pl-2'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-6 border-t border-gold-500/10">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center py-4 rounded-lg font-display text-center uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 font-bold hover:shadow-lg transition-all"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
