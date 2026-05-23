import React from 'react';
import { Mail, Phone, MapPin, Sparkles, ArrowUpRight } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="relative bg-navy-950 border-t border-gold-500/10 pt-20 pb-8 overflow-hidden">
      {/* Decorative gold vector flare */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none -mr-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleLinkClick('home')}
            >
              <div className="w-8 h-8 flex items-center justify-center rounded bg-gradient-to-br from-gold-400 to-gold-600">
                <span className="font-display font-bold text-navy-950 text-base">I</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg tracking-wider text-white group-hover:text-gold-400 transition-colors">
                  INTACTO YA
                </span>
                <span className="text-[8px] uppercase tracking-widest text-gold-300 font-mono -mt-1">
                  LLC
                </span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              INTACTO YA LLC drives physical and digital transformation. We curate luxury designs, build robust React systems, and deploy conversion architecture that secures search authority.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center space-x-2 text-xs font-mono text-gold-400 uppercase tracking-wider bg-gold-500/5 rounded-full px-3 py-1.5 border border-gold-500/15">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
                <span>Leader In Digital Scale</span>
              </span>
            </div>
          </div>

          {/* Core Services Links */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wider text-sm uppercase mb-6 border-b border-gold-500/10 pb-2">
              Core Services
            </h4>
            <ul className="space-y-3">
              {[
                { title: 'Website Development', page: 'services' as Page },
                { title: 'Digital Marketing', page: 'services' as Page },
                { title: 'SEO Optimization', page: 'services' as Page },
                { title: 'Branding & Identity', page: 'services' as Page },
                { title: 'Content Creation', page: 'services' as Page },
                { title: 'Growth Strategy', page: 'services' as Page }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.page)}
                    className="text-gray-400 hover:text-gold-300 text-sm transition-colors duration-200 flex items-center group text-left"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500/40 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-1 group-hover:translate-x-0" />
                    {link.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigations */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wider text-sm uppercase mb-6 border-b border-gold-500/10 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { title: 'Home Dashboard', page: 'home' as Page },
                { title: 'About Agency', page: 'about' as Page },
                { title: 'Service Matrix', page: 'services' as Page },
                { title: 'Case Portfolio', page: 'portfolio' as Page },
                { title: 'Strategic Blog', page: 'blog' as Page },
                { title: 'Consultation Form', page: 'contact' as Page }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.page)}
                    className="text-gray-400 hover:text-gold-300 text-sm transition-colors duration-200 flex items-center group text-left"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500/30 rounded-full mr-2" />
                    {link.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Coordinates & Registered Addresses */}
          <div className="space-y-6">
            <h4 className="font-display font-semibold text-white tracking-wider text-sm uppercase mb-6 border-b border-gold-500/10 pb-2">
              Montana Offices
            </h4>

            {/* Address 1 */}
            <div className="flex items-start space-x-3 text-xs leading-relaxed text-gray-400">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-300 uppercase tracking-wider text-[10px] font-semibold mb-0.5">Corporate HQ</strong>
                INTACTO YA LLC<br />
                1001 S MAIN ST, STE 600<br />
                KALISPELL, MT 59901-1498<br />
                USA
              </div>
            </div>

            {/* Address 2 */}
            <div className="flex items-start space-x-3 text-xs leading-relaxed text-gray-400">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-300 uppercase tracking-wider text-[10px] font-semibold mb-0.5">Missoula Office</strong>
                INTACTO YA LLC<br />
                127 N HIGGINS AVE<br />
                STE 307D #2493<br />
                MISSOULA, MT 59802<br />
                USA
              </div>
            </div>
          </div>
        </div>

        {/* Lower Metadata Border */}
        <div className="pt-8 mt-8 border-t border-gold-500/5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p>
              &copy; {currentYear} INTACTO YA LLC. All rights reserved. Strategic Business Entity registered in Montana, US.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => handleLinkClick('privacy')}
              className="hover:text-gold-300 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-gold-500/20">|</span>
            <button
              onClick={() => handleLinkClick('terms')}
              className="hover:text-gold-300 transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
